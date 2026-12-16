'use client';

import { useState } from 'react';
import Link from 'next/link';
import { EQUIPAMENTOS_DETALHADOS } from '@/data/equipamentos';
import { SITE_CONFIG } from '@/data/site';

export function StudiosEquipamentos() {
  const [filtro, setFiltro] = useState<string>('todos');

  const blocos =
    filtro === 'todos'
      ? EQUIPAMENTOS_DETALHADOS
      : EQUIPAMENTOS_DETALHADOS.filter((b) => b.chave === filtro);

  return (
    <div className="space-y-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFiltro('todos')}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
              filtro === 'todos'
                ? 'jr-btn-red text-white'
                : 'bg-white/5 text-zinc-300 hover:bg-white/10'
            }`}
          >
            Todos
          </button>
          {EQUIPAMENTOS_DETALHADOS.map((bloco) => (
            <button
              key={bloco.chave}
              type="button"
              onClick={() => setFiltro(bloco.chave)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
                filtro === bloco.chave
                  ? 'jr-btn-red text-white'
                  : 'bg-white/5 text-zinc-300 hover:bg-white/10'
              }`}
            >
              {bloco.titulo}
            </button>
          ))}
        </div>

        <Link
          href={SITE_CONFIG.rotas.rates}
          className="text-xs font-bold uppercase tracking-wider text-red-400 hover:text-red-300 transition"
        >
          Ver Valores →
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {blocos.map((bloco) => (
          <article key={bloco.chave} className="studio-card rounded-2xl p-6">
            <div className="flex items-center gap-4 pb-5 border-b border-white/10">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={bloco.imagem}
                alt={bloco.titulo}
                loading="lazy"
                className="w-28 h-20 rounded-xl object-cover shrink-0 border border-white/10"
              />
              <div>
                <h2 className="font-display text-xl font-extrabold uppercase tracking-wider text-jr-red">
                  {bloco.titulo}
                </h2>
                <div className="accent-bar mt-2" />
              </div>
            </div>

            <ul className="mt-5 space-y-2.5 text-sm text-zinc-300 leading-relaxed">
              {bloco.itens.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-jr-red mt-2 shrink-0" />
                  <span>
                    {item.rotulo && (
                      <strong className="text-white">{item.rotulo}: </strong>
                    )}
                    {item.descricao}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
