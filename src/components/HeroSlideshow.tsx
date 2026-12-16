'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { SLIDES_HERO } from '@/data/servicos';
import { SITE_CONFIG } from '@/data/site';

export function HeroSlideshow() {
  const [indice, setIndice] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndice((atual) => (atual + 1) % SLIDES_HERO.length);
    }, 6500);
    return () => clearInterval(timer);
  }, []);

  const slideAtual = SLIDES_HERO[indice];

  const mudarSlide = (delta: number) => {
    setIndice((atual) => (atual + delta + SLIDES_HERO.length) % SLIDES_HERO.length);
  };

  return (
    <section className="relative min-h-[580px] sm:min-h-[650px] flex flex-col justify-between overflow-hidden bg-black">
      {/* Slideshow full-bleed com fotos reais do estúdio */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        key={slideAtual.imagem}
        src={slideAtual.imagem}
        alt={slideAtual.alt}
        className="hero-img-anim absolute inset-0 w-full h-full object-cover opacity-55 transition-opacity duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#09090c] via-[#09090c]/75 to-[#09090c]/30" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#09090c] via-transparent to-[#09090c]/60" />

      <div className="jr-container relative z-10 pt-12 pb-10 sm:pt-20 sm:pb-14 flex-1 flex flex-col justify-center">
        <div className="max-w-3xl space-y-6 text-center sm:text-left mx-auto sm:mx-0">
          <div className="flex flex-col items-center sm:flex-row sm:items-center gap-4 sm:gap-5">
            {/* Logo branca oficial (feita para fundo escuro) com proporção travada no celular */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-branco.png"
              alt="Logo Estúdio JR Produções"
              width={132}
              height={120}
              className="h-24 sm:h-32 w-auto object-contain shrink-0 drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
            />
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-600/15 border border-red-500/30 text-[11px] font-bold uppercase tracking-[0.2em] text-red-400 mb-2">
                <span className="w-1.5 h-1.5 rounded-full bg-jr-red animate-pulse" />
                Desde {SITE_CONFIG.anoFundacao} • {SITE_CONFIG.cidade}
              </div>
              <h1 className="font-display text-3xl sm:text-6xl font-black tracking-tight text-white leading-[1.05]">
                ESTÚDIO J<span className="text-jr-red">R</span>
                <br className="sm:hidden" /> PRODUÇÕES
              </h1>
            </div>
          </div>

          <p className="text-sm sm:text-lg text-zinc-300 leading-relaxed max-w-2xl mx-auto sm:mx-0">
            Gravação, produção musical e audiovisual com isolamento acústico de
            padrão internacional e equipamentos consagrados.{' '}
            <span className="text-white font-semibold">
              “{SITE_CONFIG.slogan}.”
            </span>
          </p>

          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-3 pt-1">
            <a
              href="#anchor4"
              className="px-7 sm:px-8 py-3.5 sm:py-4 rounded-xl jr-btn-red text-white font-bold text-xs sm:text-sm uppercase tracking-[0.14em]"
            >
              Agende uma Visita
            </a>
            <Link
              href={SITE_CONFIG.rotas.rates}
              className="px-6 py-3.5 sm:py-4 rounded-xl glass-panel hover:bg-white/10 text-white font-semibold text-xs sm:text-sm uppercase tracking-wider transition"
            >
              Consultar Valores
            </Link>
          </div>
        </div>
      </div>

      {/* Controles discretos do slideshow */}
      <div className="jr-container relative z-10 pb-7 flex flex-wrap items-center justify-between gap-4">
        <div className="text-xs text-zinc-300 flex items-center gap-2">
          <span className="w-6 h-[2px] bg-jr-red" />
          <span>{slideAtual.legenda}</span>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => mudarSlide(-1)}
            aria-label="Foto anterior"
            className="w-9 h-9 rounded-full glass-panel hover:border-jr-red text-white flex items-center justify-center transition"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <div className="flex items-center gap-1.5">
            {SLIDES_HERO.map((slide, i) => (
              <button
                key={slide.imagem}
                type="button"
                onClick={() => setIndice(i)}
                aria-label={`Ver slide ${i + 1}`}
                className={`h-1.5 rounded-full transition-all ${
                  i === indice
                    ? 'w-7 bg-jr-red'
                    : 'w-2 bg-white/35 hover:bg-white/70'
                }`}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => mudarSlide(1)}
            aria-label="Próxima foto"
            className="w-9 h-9 rounded-full glass-panel hover:border-jr-red text-white flex items-center justify-center transition"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
