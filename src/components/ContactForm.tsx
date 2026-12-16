'use client';

import { useEffect, useState, FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { ShieldCheck } from 'lucide-react';

export function ContactForm() {
  const searchParams = useSearchParams();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');
  const [assunto, setAssunto] = useState('');
  const [mensagem, setMensagem] = useState('');
  // Campo honeypot oculto contra bots
  const [website, setWebsite] = useState('');

  const [enviando, setEnviando] = useState(false);
  const [feedback, setFeedback] = useState<{
    tipo: 'sucesso' | 'erro';
    texto: string;
  } | null>(null);

  useEffect(() => {
    const assuntoParam = searchParams.get('assunto');
    if (assuntoParam) {
      setAssunto(assuntoParam);
    }
  }, [searchParams]);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setEnviando(true);
    setFeedback(null);

    try {
      const resp = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome,
          email,
          telefone,
          assunto,
          mensagem,
          website,
        }),
      });

      const data = (await resp.json()) as {
        ok?: boolean;
        mensagem?: string;
        erro?: string;
      };

      if (!resp.ok) {
        setFeedback({
          tipo: 'erro',
          texto:
            data.erro ||
            'Não foi possível enviar sua mensagem agora. Fale conosco pelo WhatsApp.',
        });
        return;
      }

      setFeedback({
        tipo: 'sucesso',
        texto:
          data.mensagem ||
          'Mensagem enviada com sucesso! Retornaremos em breve.',
      });
      setNome('');
      setEmail('');
      setTelefone('');
      setAssunto('');
      setMensagem('');
    } catch {
      setFeedback({
        tipo: 'erro',
        texto:
          'Erro de conexão ao enviar o formulário. Tente novamente ou chame no WhatsApp.',
      });
    } finally {
      setEnviando(false);
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="lg:col-span-7 bg-[#0d0d12]/80 border border-white/10 rounded-2xl p-6 sm:p-7 space-y-4"
      noValidate
    >
      {/* Campo honeypot invisível para barrar robôs de spam */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={(e) => setWebsite(e.target.value)}
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contato-nome"
            className="block text-xs font-medium text-zinc-400 mb-1.5"
          >
            Nome *
          </label>
          <input
            id="contato-nome"
            type="text"
            required
            maxLength={120}
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Seu nome completo"
            className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-jr-red transition"
          />
        </div>
        <div>
          <label
            htmlFor="contato-email"
            className="block text-xs font-medium text-zinc-400 mb-1.5"
          >
            E-mail *
          </label>
          <input
            id="contato-email"
            type="email"
            required
            maxLength={160}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="seu@email.com"
            className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-jr-red transition"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label
            htmlFor="contato-telefone"
            className="block text-xs font-medium text-zinc-400 mb-1.5"
          >
            Telefone / WhatsApp
          </label>
          <input
            id="contato-telefone"
            type="tel"
            maxLength={40}
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(19) 99999-9999"
            className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-jr-red transition"
          />
        </div>
        <div>
          <label
            htmlFor="contato-assunto"
            className="block text-xs font-medium text-zinc-400 mb-1.5"
          >
            Assunto
          </label>
          <input
            id="contato-assunto"
            type="text"
            maxLength={150}
            value={assunto}
            onChange={(e) => setAssunto(e.target.value)}
            placeholder="Ex.: Gravação de EP, Mixagem, Jingle"
            className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-jr-red transition"
          />
        </div>
      </div>

      <div>
        <label
          htmlFor="contato-mensagem"
          className="block text-xs font-medium text-zinc-400 mb-1.5"
        >
          Mensagem *
        </label>
        <textarea
          id="contato-mensagem"
          rows={4}
          required
          maxLength={3000}
          value={mensagem}
          onChange={(e) => setMensagem(e.target.value)}
          placeholder="Conte um pouco sobre seu projeto ou data desejada..."
          className="w-full px-4 py-3 rounded-xl bg-white/[0.05] border border-white/10 text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-jr-red transition"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <span className="inline-flex items-center gap-1.5 text-[11px] text-zinc-400">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Envio protegido com validação e anti-spam no servidor
        </span>
        <button
          type="submit"
          disabled={enviando}
          className="px-8 py-3.5 rounded-xl jr-btn-red text-white font-bold text-xs uppercase tracking-[0.14em] disabled:opacity-60"
        >
          {enviando ? 'Enviando...' : 'Enviar Mensagem'}
        </button>
      </div>

      {feedback && (
        <div
          role="status"
          className={`p-3.5 rounded-xl text-xs border ${
            feedback.tipo === 'sucesso'
              ? 'bg-emerald-500/15 border-emerald-500/35 text-emerald-300'
              : 'bg-red-500/15 border-red-500/35 text-red-300'
          }`}
        >
          {feedback.texto}
        </div>
      )}
    </form>
  );
}
