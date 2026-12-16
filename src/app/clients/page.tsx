import type { Metadata } from 'next';
import { ExternalLink } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { PLAYLIST_YOUTUBE_CLIENTES } from '@/data/clientes';
import { ClientesPortfolio } from '@/components/ClientesPortfolio';

export const metadata: Metadata = {
  title: 'Estúdio JR Produções | Clientes | Sumaré - SP | Brasil',
  description: SITE_CONFIG.seo.descricaoPadrao,
  alternates: {
    canonical: `${SITE_CONFIG.urlCanonica}/clients`,
  },
};

export default function ClientsPage() {
  return (
    <>
      <section
        className="cinema-strip py-16 sm:py-20"
        style={{ backgroundImage: "url('/images/bg-clients-hero.jpg')" }}
      >
        <div className="jr-container text-center space-y-4">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-sem-estudio.png"
            alt="Estúdio JR Produções"
            width={116}
            height={112}
            className="h-24 sm:h-28 w-auto mx-auto"
          />
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-jr-red">
            Portfólio Real
          </div>
          <h1 className="font-display text-3xl sm:text-5xl font-black uppercase text-white">
            Alguns de Nossos T<span className="text-jr-red">r</span>abalhos{' '}
            <span className="text-jr-red">R</span>ealizados
          </h1>
          <div className="pt-2">
            <a
              href={PLAYLIST_YOUTUBE_CLIENTES}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-panel hover:border-jr-red text-xs font-bold text-white transition"
            >
              <span>Abrir Playlist Oficial no YouTube</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </section>

      <section
        className="cinema-strip py-16"
        style={{ backgroundImage: "url('/images/bg-clients-vinil.jpg')" }}
      >
        <div className="jr-container">
          <ClientesPortfolio />
        </div>
      </section>
    </>
  );
}
