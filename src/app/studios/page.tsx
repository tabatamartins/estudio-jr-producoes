import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { DESTAQUE_PREAMPS, TEXTO_ESTUDIO_JR } from '@/data/equipamentos';
import { StudiosEquipamentos } from '@/components/StudiosEquipamentos';

export const metadata: Metadata = {
  title: 'Estúdio JR Produções | Estúdio JR | Sumaré - SP | Brasil',
  description: SITE_CONFIG.seo.descricaoPadrao,
  alternates: {
    canonical: `${SITE_CONFIG.urlCanonica}/studios`,
  },
};

export default function StudiosPage() {
  return (
    <>
      <section
        className="cinema-strip py-16 sm:py-20"
        style={{ backgroundImage: "url('/images/bg-studios-hero.jpg')" }}
      >
        <div className="jr-container space-y-6">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-sem-estudio.png"
              alt="Estúdio JR Produções"
              width={130}
              height={125}
              className="h-28 sm:h-32 w-auto drop-shadow-2xl"
            />
            <div className="text-center sm:text-left">
              <div className="text-xs font-bold uppercase tracking-[0.22em] text-jr-red">
                Desde {SITE_CONFIG.anoFundacao} • {SITE_CONFIG.cidade}
              </div>
              <h1 className="font-display text-4xl sm:text-5xl font-black text-white mt-1">
                O ESTÚDIO <span className="text-jr-red">JR</span>
              </h1>
              <div className="mt-2 inline-block px-3.5 py-1 rounded-full bg-red-600/15 border border-red-500/35 text-xs font-bold text-red-300">
                Nosso Lema: “{SITE_CONFIG.lema}”
              </div>
            </div>
          </div>

          <p className="glass-panel rounded-2xl p-6 text-sm sm:text-base text-zinc-200 leading-relaxed">
            {TEXTO_ESTUDIO_JR}
          </p>
        </div>
      </section>

      <section className="bg-jr-bg py-16">
        <div className="jr-container space-y-12">
          <StudiosEquipamentos />

          {/* Destaque full-width: Pré-Amps Focusrite ISA 220 e 428 */}
          <div className="studio-card rounded-3xl overflow-hidden">
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={DESTAQUE_PREAMPS.imagem}
                alt={DESTAQUE_PREAMPS.titulo}
                loading="lazy"
                className="w-full max-h-[540px] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/75 to-transparent p-6 sm:p-8 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <div className="text-xs font-bold uppercase tracking-[0.2em] text-jr-red">
                    Cadeia Analógica
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-white mt-1">
                    {DESTAQUE_PREAMPS.titulo}
                  </h2>
                  <p className="text-xs text-zinc-300 mt-1">
                    {DESTAQUE_PREAMPS.subtitulo}
                  </p>
                </div>
                <Link
                  href="/?assunto=Agendar%20visita%20ao%20Est%C3%BAdio#anchor4"
                  className="px-5 py-2.5 rounded-xl jr-btn-red text-white text-xs font-bold uppercase tracking-wider"
                >
                  Agendar Visita
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
