import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { z } from 'zod';

// Esquema de validação estrita dos campos do formulário
const contatoSchema = z.object({
  nome: z
    .string()
    .trim()
    .min(2, 'Informe seu nome completo.')
    .max(120, 'Nome muito longo.'),
  email: z
    .string()
    .trim()
    .email('Informe um e-mail válido.')
    .max(160, 'E-mail muito longo.'),
  telefone: z
    .string()
    .trim()
    .max(40, 'Telefone muito longo.')
    .optional()
    .default(''),
  assunto: z
    .string()
    .trim()
    .max(150, 'Assunto muito longo.')
    .optional()
    .default('Contato pelo site'),
  mensagem: z
    .string()
    .trim()
    .min(5, 'Escreva uma mensagem com pelo menos 5 caracteres.')
    .max(3000, 'Mensagem muito longa (máximo 3.000 caracteres).'),
  // Campo honeypot invisível para barrar bots
  website: z.string().optional().default(''),
  // Token opcional do Cloudflare Turnstile
  turnstileToken: z.string().optional().default(''),
});

// Rate limiter simples em memória por instância (máx. 5 solicitações por IP a cada 10 minutos)
const JANELA_MS = 10 * 60 * 1000;
const LIMITE_POR_JANELA = 5;
const acessosPorIp = new Map<string, number[]>();

function verificarRateLimit(ip: string): boolean {
  const agora = Date.now();
  const registros = (acessosPorIp.get(ip) || []).filter(
    (ts) => agora - ts < JANELA_MS
  );

  if (registros.length >= LIMITE_POR_JANELA) {
    acessosPorIp.set(ip, registros);
    return false;
  }

  registros.push(agora);
  acessosPorIp.set(ip, registros);
  return true;
}

// Sanitização contra XSS no corpo HTML do e-mail
function escaparHtml(valor: string): string {
  return valor
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

// Remove quebras de linha para evitar injeção de cabeçalho no assunto
function limparCabecalho(valor: string): string {
  return valor.replace(/[\r\n]+/g, ' ').trim();
}

async function validarTurnstile(token: string, ip: string): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true; // Não habilitado ainda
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
        cache: 'no-store',
      }
    );
    const data = (await resp.json()) as { success?: boolean };
    return Boolean(data.success);
  } catch {
    return false;
  }
}

export async function POST(req: NextRequest) {
  const headers = { 'Cache-Control': 'no-store' };

  try {
    const ip =
      req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      req.headers.get('x-real-ip') ||
      'desconhecido';

    if (!verificarRateLimit(ip)) {
      return NextResponse.json(
        {
          erro: 'Muitas tentativas em poucos minutos. Aguarde alguns instantes ou fale direto pelo WhatsApp.',
        },
        { status: 429, headers }
      );
    }

    // Limita tamanho bruto do payload para evitar abuso
    const contentLength = Number(req.headers.get('content-length') || '0');
    if (contentLength > 16_000) {
      return NextResponse.json(
        { erro: 'Requisição muito grande.' },
        { status: 413, headers }
      );
    }

    const corpo = await req.json();
    const resultado = contatoSchema.safeParse(corpo);

    if (!resultado.success) {
      const primeiroErro =
        resultado.error.issues[0]?.message || 'Verifique os campos preenchidos.';
      return NextResponse.json({ erro: primeiroErro }, { status: 400, headers });
    }

    const dados = resultado.data;

    // Se o honeypot vier preenchido, responde OK silenciosamente sem enviar e-mail
    if (dados.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, mensagem: 'Mensagem recebida com sucesso.' },
        { status: 200, headers }
      );
    }

    // Valida Cloudflare Turnstile caso esteja configurado nas variáveis da Vercel
    const turnstileValido = await validarTurnstile(dados.turnstileToken, ip);
    if (!turnstileValido) {
      return NextResponse.json(
        { erro: 'Falha na verificação anti-spam. Tente novamente.' },
        { status: 400, headers }
      );
    }

    const apiKey = process.env.RESEND_API_KEY;
    const destinatario =
      process.env.CONTACT_TO_EMAIL || 'contato@estudiojrproducoes.com.br';
    const remetente =
      process.env.CONTACT_FROM_EMAIL ||
      'Estúdio JR Site <onboarding@resend.dev>';

    if (!apiKey) {
      return NextResponse.json(
        {
          erro: 'O envio de e-mail ainda não foi ativado neste ambiente. Por favor, clique no botão do WhatsApp para atendimento imediato.',
        },
        { status: 503, headers }
      );
    }

    const resend = new Resend(apiKey);
    const assuntoSeguro = limparCabecalho(
      dados.assunto || 'Novo contato pelo site'
    );

    const html = `
      <div style="font-family: Arial, sans-serif; color: #18181b; line-height: 1.6;">
        <h2 style="color: #ed1c24; margin-bottom: 12px;">Novo contato — Estúdio JR Produções</h2>
        <p><strong>Nome:</strong> ${escaparHtml(dados.nome)}</p>
        <p><strong>E-mail:</strong> ${escaparHtml(dados.email)}</p>
        <p><strong>Telefone / WhatsApp:</strong> ${escaparHtml(dados.telefone || 'Não informado')}</p>
        <p><strong>Assunto:</strong> ${escaparHtml(assuntoSeguro)}</p>
        <hr style="border: 0; border-top: 1px solid #e4e4e7; margin: 16px 0;" />
        <p style="white-space: pre-wrap;">${escaparHtml(dados.mensagem)}</p>
      </div>
    `;

    const { error } = await resend.emails.send({
      from: remetente,
      to: [destinatario],
      replyTo: dados.email,
      subject: `[Site Estúdio JR] ${assuntoSeguro}`,
      html,
    });

    if (error) {
      return NextResponse.json(
        {
          erro: 'Não foi possível entregar o e-mail agora. Tente novamente ou fale pelo WhatsApp.',
        },
        { status: 502, headers }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        mensagem:
          'Mensagem enviada com sucesso! Entraremos em contato em breve.',
      },
      { status: 200, headers }
    );
  } catch {
    return NextResponse.json(
      { erro: 'Erro ao processar o formulário. Tente novamente.' },
      { status: 400, headers }
    );
  }
}
