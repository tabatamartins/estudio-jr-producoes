import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG, gerarLinkWhatsApp } from '@/data/site';
import { LISTA_VALORES, SUBTITULO_VALORES } from '@/data/valores';

export const metadata: Metadata = {
  title: 'Estúdio JR Produções | Valores | Sumaré - SP | Brasil',
  description: SITE_CONFIG.seo.descricaoPadrao,
  alternates: {
    canonical: `${SITE_CONFIG.urlCanonica}/rates`,
  },
};

export default function RatesPage() {
  return (
    <>
      <section
        className="cinema-strip py-16 sm:py-20"
        style={{ backgroundImage: "url('/images/bg-rates-hero.jpg')" }}
      >
        <div className="jr-container text-center space-y-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-branco.png"
            alt="Estúdio JR Produções"
            width={112}
            height={108}
            className="h-24 sm:h-28 w-auto mx-auto"
          />
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-jr-red">
            Investimento Transparente
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-black uppercase text-white">
            VALO<span className="text-jr-red">R</span>ES
          </h1>
          <p className="text-sm sm:text-base text-zinc-200 max-w-2xl mx-auto">
            {SUBTITULO_VALORES}
          </p>
          <div className="pt-3">
            <Link
              href="/?assunto=Solicita%C3%A7%C3%A3o%20de%20Or%C3%A7amento#anchor4"
              className="inline-block px-8 py-3.5 rounded-xl jr-btn-red text-white font-bold text-xs uppercase tracking-[0.14em]"
            >
              Solicite um Orçamento
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-jr-bg py-16">
        <div className="jr-container space-y-5">
          {LISTA_VALORES.map((item) => (
            <article
              key={item.titulo}
              className="studio-card rounded-2xl p-5 sm:p-6 flex flex-col md:flex-row gap-6 items-start md:items-center"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.imagem}
                alt={item.titulo}
                loading="lazy"
                className="w-full md:w-36 h-44 md:h-28 rounded-xl object-cover border border-white/10 shrink-0"
              />

              <div className="flex-1 space-y-2">
                <h2 className="font-display text-lg font-extrabold uppercase tracking-wide text-jr-red">
                  {item.titulo}
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {item.descricao}
                </p>
              </div>

              <div className="w-full md:w-56 shrink-0 md:text-right border-t md:border-t-0 md:border-l border-white/10 pt-4 md:pt-0 md:pl-6 space-y-3">
                <div>
                  <div className="font-display text-2xl font-black text-white tabular-nums">
                    {item.preco}
                  </div>
                  <div className="text-xs text-zinc-400">{item.unidade}</div>
                </div>

                <div className="flex md:flex-col gap-2">
                  <Link
                    href={`/?assunto=${encodeURIComponent(
                      `Orçamento: ${item.titulo}`
                    )}#anchor4`}
                    className="flex-1 px-4 py-2.5 rounded-xl jr-btn-red text-white text-xs font-bold uppercase tracking-wider text-center"
                  >
                    Orçamento
                  </Link>
                  <a
                    href={gerarLinkWhatsApp(
                      `Olá! Gostaria de saber mais sobre ${item.titulo} no Estúdio JR Produções.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-bold text-center transition"
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
