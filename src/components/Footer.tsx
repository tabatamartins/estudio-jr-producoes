import Link from 'next/link';
import { SITE_CONFIG, gerarLinkWhatsApp } from '@/data/site';

export function Footer() {
  const anoAtual = new Date().getFullYear();

  return (
    <footer className="bg-[#060608] border-t border-white/10 pt-12 pb-24 sm:pb-8 text-zinc-400 text-xs">
      <div className="jr-container">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/10 items-center">
          <div className="md:col-span-5 flex items-center gap-4">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-branco.png"
              alt={SITE_CONFIG.nome}
              width={64}
              height={60}
              className="h-16 w-auto opacity-95"
            />
            <div>
              <div className="font-display text-base font-extrabold tracking-wider text-white">
                ESTÚDIO <span className="text-jr-red">JR</span> PRODUÇÕES
              </div>
              <p className="text-zinc-400 mt-1 leading-relaxed">
                Gravação, Produção Musical e Audiovisual em {SITE_CONFIG.cidade}{' '}
                desde {SITE_CONFIG.anoFundacao}.
              </p>
            </div>
          </div>

          <div className="md:col-span-4 space-y-1.5">
            <div className="text-white font-semibold uppercase tracking-widest text-[11px] mb-2">
              Contato Direto
            </div>
            <div>
              <a
                href={`mailto:${SITE_CONFIG.contato.email}?subject=Or%C3%A7amento%20/%20Agendamento`}
                className="hover:text-white transition"
              >
                {SITE_CONFIG.contato.email}
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={SITE_CONFIG.contato.telefoneFixoHref}
                className="text-zinc-200 hover:text-white transition"
              >
                {SITE_CONFIG.contato.telefoneFixoExibicao}
              </a>
              <span className="text-zinc-600">•</span>
              <a
                href={gerarLinkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-emerald-400 hover:text-emerald-300 font-semibold transition"
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src="/images/whatsapp-icon.png"
                  alt="WhatsApp Estúdio JR Produções"
                  width={20}
                  height={16}
                  className="h-4 w-auto"
                />
                {SITE_CONFIG.contato.whatsappExibicao}
              </a>
            </div>
            <div className="text-zinc-500">
              Seg–Sex: 08h00 às 22h00 • Sáb: 08h00 às 12h00
            </div>
          </div>

          <div className="md:col-span-3 flex md:justify-end flex-wrap gap-2">
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                SITE_CONFIG.urlCanonica
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-[#1877f2]/90 hover:bg-[#1877f2] text-white font-semibold transition"
            >
              Compartilhe
            </a>
            <a
              href="https://twitter.com/estudio_jr"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/15 text-white font-semibold transition"
            >
              Follow @estudio_jr
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-wrap items-center justify-between gap-3 text-zinc-500">
          <span>
            © {anoAtual} Todos os direitos reservados — {SITE_CONFIG.nome}
          </span>
          <div className="flex flex-wrap gap-4">
            <Link href={SITE_CONFIG.rotas.studios} className="hover:text-zinc-300">
              Estúdio JR
            </Link>
            <Link href={SITE_CONFIG.rotas.rates} className="hover:text-zinc-300">
              Valores
            </Link>
            <Link href={SITE_CONFIG.rotas.produtor} className="hover:text-zinc-300">
              Produtor
            </Link>
            <Link href={SITE_CONFIG.rotas.clients} className="hover:text-zinc-300">
              Clientes
            </Link>
            <Link href={SITE_CONFIG.rotas.tvWeb} className="hover:text-zinc-300">
              TV Web JR
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
