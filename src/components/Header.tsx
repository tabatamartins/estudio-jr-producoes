'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ChevronDown, Menu, X } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';

export function Header() {
  const pathname = usePathname();
  const [menuAberto, setMenuAberto] = useState(false);

  const isAtivo = (rota: string) => {
    if (rota === '/') return pathname === '/';
    if (rota === SITE_CONFIG.rotas.tvWeb) {
      return (
        pathname === '/radio-estudio-jr' ||
        pathname === '/rádio-estúdio-jr' ||
        pathname === '/r%C3%A1dio-est%C3%BAdio-jr'
      );
    }
    return pathname === rota;
  };

  return (
    <header className="sticky top-0 z-40 bg-jr-header/90 backdrop-blur-xl border-b border-white/10">
      <div className="jr-container min-h-[70px] py-2.5 flex items-center justify-between gap-4">
        {/* 5 Ícones Sociais Reais do site original em cápsula moderna */}
        <div
          className="flex items-center gap-1.5 bg-white/[0.04] border border-white/10 rounded-full px-2.5 py-1.5"
          aria-label="Redes sociais do Estúdio JR Produções"
        >
          {SITE_CONFIG.redesSociais.map((rede) => (
            <a
              key={rede.id}
              href={rede.url}
              target="_blank"
              rel="noopener noreferrer"
              title={rede.nome}
              aria-label={rede.nome}
              className="w-7 h-7 rounded-full overflow-hidden opacity-85 hover:opacity-100 hover:scale-110 transition"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={rede.icone}
                alt={rede.nome}
                width={28}
                height={28}
                className="w-full h-full object-contain"
              />
            </a>
          ))}
        </div>

        {/* Navegação Desktop (mesmos 5 itens + Valores dentro de Estúdio JR) */}
        <nav
          className="hidden md:flex items-center gap-1 text-xs font-semibold tracking-[0.14em] uppercase"
          aria-label="Navegação principal"
        >
          <Link
            href={SITE_CONFIG.rotas.home}
            className={`px-3.5 py-2 rounded-lg transition ${
              isAtivo('/')
                ? 'text-jr-red bg-red-600/10'
                : 'text-zinc-200 hover:text-white hover:bg-white/5'
            }`}
          >
            Principal
          </Link>

          <div className="relative group">
            <Link
              href={SITE_CONFIG.rotas.studios}
              className={`px-3.5 py-2 rounded-lg transition inline-flex items-center gap-1.5 ${
                isAtivo('/studios') || isAtivo('/rates')
                  ? 'text-jr-red bg-red-600/10'
                  : 'text-zinc-200 hover:text-white hover:bg-white/5'
              }`}
            >
              Estúdio JR
              <ChevronDown className="w-3.5 h-3.5 opacity-65 group-hover:rotate-180 transition-transform" />
            </Link>

            <div className="absolute left-0 top-full pt-2 hidden group-hover:block group-focus-within:block min-w-[210px] z-50">
              <div className="glass-panel rounded-xl p-1.5 shadow-2xl">
                <Link
                  href={SITE_CONFIG.rotas.studios}
                  className={`block px-3.5 py-2.5 rounded-lg text-xs transition ${
                    isAtivo('/studios')
                      ? 'text-jr-red bg-red-600/10'
                      : 'text-zinc-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  O Estúdio &amp; Equipamentos
                </Link>
                <Link
                  href={SITE_CONFIG.rotas.rates}
                  className={`flex items-center justify-between px-3.5 py-2.5 rounded-lg text-xs transition ${
                    isAtivo('/rates')
                      ? 'text-jr-red bg-red-600/10'
                      : 'text-zinc-200 hover:bg-red-600/15 hover:text-white'
                  }`}
                >
                  <span>Valores</span>
                  <span className="text-[10px] opacity-60 font-mono">R$</span>
                </Link>
              </div>
            </div>
          </div>

          <Link
            href={SITE_CONFIG.rotas.produtor}
            className={`px-3.5 py-2 rounded-lg transition ${
              isAtivo('/produtor')
                ? 'text-jr-red bg-red-600/10'
                : 'text-zinc-200 hover:text-white hover:bg-white/5'
            }`}
          >
            Produtor
          </Link>

          <Link
            href={SITE_CONFIG.rotas.clients}
            className={`px-3.5 py-2 rounded-lg transition ${
              isAtivo('/clients')
                ? 'text-jr-red bg-red-600/10'
                : 'text-zinc-200 hover:text-white hover:bg-white/5'
            }`}
          >
            Clientes
          </Link>

          <Link
            href={SITE_CONFIG.rotas.tvWeb}
            className={`px-3.5 py-2 rounded-lg transition inline-flex items-center gap-1.5 ${
              isAtivo(SITE_CONFIG.rotas.tvWeb)
                ? 'text-jr-red bg-red-600/10'
                : 'text-zinc-200 hover:text-white hover:bg-white/5'
            }`}
          >
            <span className="w-1.5 h-1.5 rounded-full bg-jr-red animate-pulse" />
            TV Web JR
          </Link>
        </nav>

        {/* Botão Agendar + Hambúrguer Mobile */}
        <div className="flex items-center gap-2">
          <Link
            href="/#anchor4"
            className="hidden lg:inline-flex items-center px-4 py-2 rounded-full jr-btn-red text-white text-xs font-bold tracking-wider uppercase"
          >
            Agendar
          </Link>

          <button
            type="button"
            onClick={() => setMenuAberto((v) => !v)}
            className="md:hidden p-2 rounded-lg bg-white/10 text-white"
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
          >
            {menuAberto ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {menuAberto && (
        <nav
          className="md:hidden bg-[#121218] border-t border-white/10 px-5 py-4 space-y-1 text-xs uppercase tracking-widest font-semibold"
          aria-label="Navegação mobile"
        >
          <Link
            href={SITE_CONFIG.rotas.home}
            onClick={() => setMenuAberto(false)}
            className={`block py-2.5 border-b border-white/5 ${
              isAtivo('/') ? 'text-jr-red' : 'text-zinc-200'
            }`}
          >
            Principal
          </Link>
          <Link
            href={SITE_CONFIG.rotas.studios}
            onClick={() => setMenuAberto(false)}
            className={`block py-2.5 border-b border-white/5 ${
              isAtivo('/studios') ? 'text-jr-red' : 'text-zinc-200'
            }`}
          >
            Estúdio JR
          </Link>
          <Link
            href={SITE_CONFIG.rotas.rates}
            onClick={() => setMenuAberto(false)}
            className={`block py-2.5 pl-4 border-b border-white/5 ${
              isAtivo('/rates') ? 'text-jr-red' : 'text-red-400'
            }`}
          >
            ↳ Valores
          </Link>
          <Link
            href={SITE_CONFIG.rotas.produtor}
            onClick={() => setMenuAberto(false)}
            className={`block py-2.5 border-b border-white/5 ${
              isAtivo('/produtor') ? 'text-jr-red' : 'text-zinc-200'
            }`}
          >
            Produtor
          </Link>
          <Link
            href={SITE_CONFIG.rotas.clients}
            onClick={() => setMenuAberto(false)}
            className={`block py-2.5 border-b border-white/5 ${
              isAtivo('/clients') ? 'text-jr-red' : 'text-zinc-200'
            }`}
          >
            Clientes
          </Link>
          <Link
            href={SITE_CONFIG.rotas.tvWeb}
            onClick={() => setMenuAberto(false)}
            className={`block py-2.5 ${
              isAtivo(SITE_CONFIG.rotas.tvWeb) ? 'text-jr-red' : 'text-zinc-200'
            }`}
          >
            TV Web JR
          </Link>
          <Link
            href="/#anchor4"
            onClick={() => setMenuAberto(false)}
            className="mt-3 block w-full text-center py-3 rounded-xl jr-btn-red text-white font-bold"
          >
            Agende uma Visita
          </Link>
        </nav>
      )}
    </header>
  );
}
