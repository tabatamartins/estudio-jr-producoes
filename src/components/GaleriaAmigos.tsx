'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { FotoAmigo } from '@/data/produtor';

interface GaleriaAmigosProps {
  fotos: FotoAmigo[];
}

export function GaleriaAmigos({ fotos }: GaleriaAmigosProps) {
  const [indiceAberto, setIndiceAberto] = useState<number | null>(null);

  const fotoAtual = indiceAberto !== null ? fotos[indiceAberto] : null;

  const navegar = (delta: number) => {
    if (indiceAberto === null) return;
    setIndiceAberto((indiceAberto + delta + fotos.length) % fotos.length);
  };

  return (
    <>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
        {fotos.map((foto, i) => (
          <button
            key={foto.imagem}
            type="button"
            onClick={() => setIndiceAberto(i)}
            className="studio-card rounded-2xl overflow-hidden text-left group flex flex-col"
          >
            <div className="aspect-square overflow-hidden bg-zinc-900">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={foto.imagem}
                alt={foto.legenda}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
            <div className="px-3 py-2.5 text-xs text-zinc-300 group-hover:text-white truncate">
              {foto.legenda}
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox moderno para ampliar as fotos */}
      {fotoAtual && indiceAberto !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={fotoAtual.legenda}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setIndiceAberto(null)}
        >
          <div
            className="relative max-w-4xl w-full flex flex-col items-center gap-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setIndiceAberto(null)}
              aria-label="Fechar foto"
              className="self-end p-2 rounded-full bg-white/10 hover:bg-jr-red text-white transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full flex items-center justify-center">
              <button
                type="button"
                onClick={() => navegar(-1)}
                aria-label="Foto anterior"
                className="absolute left-2 sm:-left-12 p-2.5 rounded-full bg-black/70 hover:bg-jr-red text-white border border-white/15 transition"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={fotoAtual.imagem}
                alt={fotoAtual.legenda}
                className="max-h-[75vh] w-auto max-w-full rounded-2xl border border-white/15 shadow-2xl object-contain"
              />

              <button
                type="button"
                onClick={() => navegar(1)}
                aria-label="Próxima foto"
                className="absolute right-2 sm:-right-12 p-2.5 rounded-full bg-black/70 hover:bg-jr-red text-white border border-white/15 transition"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="text-center">
              <div className="text-sm font-bold text-white">
                {fotoAtual.legenda}
              </div>
              <div className="text-xs text-zinc-400 mt-0.5 font-mono">
                {indiceAberto + 1} / {fotos.length}
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
