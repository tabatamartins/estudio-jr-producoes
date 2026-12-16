// ============================================================================
// Cloudflare Pages Function — POST /api/contato
// Roda na rede Edge da Cloudflare (plano gratuito: até 100.000 req/dia)
// Envia e-mails via Resend API sem expor nenhuma chave no navegador.
// ============================================================================

interface Env {
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  TURNSTILE_SECRET_KEY?: string;
}

interface PagesContext {
  request: Request;
  env: Env;
}

interface PayloadContato {
  nome?: unknown;
  email?: unknown;
  telefone?: unknown;
  assunto?: unknown;
  mensagem?: unknown;
  website?: unknown;
  turnstileToken?: unknown;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Rate limiter em memória por instância Edge (máx. 5 envios por IP a cada 10 min)
const JANELA_MS = 10 * 60 * 1000;
const LIMITE_POR_JANELA = 5;
const acessosPorIp = new Map<string, number[]>();

function verificarRateLimit(ip: string): boolean {
  const agora = Date.now();
  const historico = (acessosPorIp.get(ip) || []).filter(
    (ts) => agora - ts < JANELA_MS
  );
  if (historico.length >= LIMITE_POR_JANELA) {
    acessosPorIp.set(ip, historico);
    return false;
  }
  historico.push(agora);
  acessosPorIp.set(ip, historico);
  return true;
}

function escaparHtml(valor: string): string {
  return valor
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function limparCabecalho(valor: string): string {
  return valor.replace(/[\r\n]+/g, ' ').trim();
}

function responderJson(corpo: Record<string, unknown>, status: number): Response {
  return new Response(JSON.stringify(corpo), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });
}

async function validarTurnstile(
  token: string,
  ip: string,
  secret?: string
): Promise<boolean> {
  if (!secret) return true;
  if (!token) return false;

  try {
    const formData = new URLSearchParams();
    formData.append('secret', secret);
    formData.append('response', token);
    if (ip && ip !== 'desconhecido') {
      formData.append('remoteip', ip);
    }
    const resp = await fetch(
      'https://challenges.cloudflare.com/turnstile/v0/siteverify',
      {
        method: 'POST',
        body: formData,
      }
    );
    const data = (await resp.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function onRequestPost(context: PagesContext): Promise<Response> {
  const { request, env } = context;

  try {
    const ip =
      request.headers.get('cf-connecting-ip') ||
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'desconhecido';

    if (!verificarRateLimit(ip)) {
      return responderJson(
        {
          erro: 'Muitas tentativas em poucos minutos. Aguarde alguns instantes ou fale direto pelo WhatsApp.',
        },
        429
      );
    }

    const contentLength = Number(request.headers.get('content-length') || '0');
    if (contentLength > 16_000) {
      return responderJson({ erro: 'Requisição muito grande.' }, 413);
    }

    const body = (await request.json()) as PayloadContato;
    const nome = typeof body.nome === 'string' ? body.nome.trim() : '';
    const email = typeof body.email === 'string' ? body.email.trim() : '';
    const telefone =
      typeof body.telefone === 'string' ? body.telefone.trim() : '';
    const assunto =
      typeof body.assunto === 'string' && body.assunto.trim()
        ? body.assunto.trim()
        : 'Contato pelo site';
    const mensagem =
      typeof body.mensagem === 'string' ? body.mensagem.trim() : '';
    const website = typeof body.website === 'string' ? body.website.trim() : '';
    const turnstileToken =
      typeof body.turnstileToken === 'string' ? body.turnstileToken.trim() : '';

    // Honeypot anti-bot: responde sucesso silencioso sem enviar e-mail
    if (website.length > 0) {
      return responderJson(
        { ok: true, mensagem: 'Mensagem recebida com sucesso.' },
        200
      );
    }

    // Validação rigorosa de entrada
    if (nome.length < 2 || nome.length > 120) {
      return responderJson({ erro: 'Informe seu nome completo.' }, 400);
    }
    if (!EMAIL_REGEX.test(email) || email.length > 160) {
      return responderJson({ erro: 'Informe um e-mail válido.' }, 400);
    }
    if (telefone.length > 40) {
      return responderJson({ erro: 'Telefone inválido.' }, 400);
    }
    if (assunto.length > 150) {
      return responderJson({ erro: 'Assunto muito longo.' }, 400);
    }
    if (mensagem.length < 5 || mensagem.length > 3000) {
      return responderJson(
        { erro: 'Escreva uma mensagem entre 5 e 3.000 caracteres.' },
        400
      );
    }

    const turnstileValido = await validarTurnstile(
      turnstileToken,
      ip,
      env.TURNSTILE_SECRET_KEY
    );
    if (!turnstileValido) {
      return responderJson(
        { erro: 'Falha na verificação anti-spam. Tente novamente.' },
        400
      );
    }

    const apiKey = env.RESEND_API_KEY;
    if (!apiKey) {
      return responderJson(
        {
          erro: 'O envio de e-mail ainda não foi ativado neste ambiente. Clique no botão do WhatsApp para atendimento imediato.',
        },
        503
      );
    }

    const destinatario =
      env.CONTACT_TO_EMAIL || 'contato@estudiojrproducoes.com.br';
    const remetente =
      env.CONTACT_FROM_EMAIL || 'Estúdio JR Site <onboarding@resend.dev>';
    const assuntoSeguro = limparCabecalho(assunto);

    const html = `
      <div style="font-family: Arial, sans-serif; color: #18181b; line-height: 1.6;">
        <h2 style="color: #ed1c24; margin-bottom: 12px;">Novo contato — Estúdio JR Produções</h2>
        <p><strong>Nome:</strong> ${escaparHtml(nome)}</p>
        <p><strong>E-mail:</strong> ${escaparHtml(email)}</p>
        <p><strong>Telefone / WhatsApp:</strong> ${escaparHtml(telefone || 'Não informado')}</p>
        <p><strong>Assunto:</strong> ${escaparHtml(assuntoSeguro)}</p>
        <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escaparHtml(mensagem)}</p>
      </div>
    `;

    const respResend = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: remetente,
        to: [destinatario],
        reply_to: email,
        subject: `[Site Estúdio JR] ${assuntoSeguro}`,
        html,
      }),
    });

    if (!respResend.ok) {
      return responderJson(
        {
          erro: 'Não foi possível entregar o e-mail agora. Tente novamente ou fale pelo WhatsApp.',
        },
        502
      );
    }

    return responderJson(
      {
        ok: true,
        mensagem:
          'Mensagem enviada com sucesso! Entraremos em contato em breve.',
      },
      200
    );
  } catch {
    return responderJson(
      { erro: 'Erro ao processar o formulário. Tente novamente.' },
      400
    );
  }
}
