import type { Metadata } from 'next';
import { Download, Radio } from 'lucide-react';
import { SITE_CONFIG } from '@/data/site';
import { DADOS_TVWEB } from '@/data/tvweb';

export const metadata: Metadata = {
  title: 'TV Web JR | Estúdio JR Produções',
  description: DADOS_TVWEB.descricao,
  alternates: {
    canonical: `${SITE_CONFIG.urlCanonica}/r%C3%A1dio-est%C3%BAdio-jr`,
  },
};

export default function RadioEstudioJrPage() {
  const iframeUrl = DADOS_TVWEB.playerIframeUrlPadrao;

  return (
    <section
      className="cinema-strip py-16 sm:py-20 min-h-[700px] flex items-center"
      style={{ backgroundImage: `url('${DADOS_TVWEB.imagemFundoVinil}')` }}
    >
      <div className="jr-container max-w-4xl w-full space-y-6">
        <div className="text-center space-y-2">
          <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-red-600/20 border border-red-500/40 text-xs font-bold uppercase tracking-widest text-red-400">
            <span className="w-2 h-2 rounded-full bg-jr-red animate-pulse" />
            Ao Vivo • Rádio &amp; Web TV
          </span>
          <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
            TV WEB <span className="text-jr-red">JR</span>
          </h1>
        </div>

        <div className="glass-panel rounded-3xl overflow-hidden shadow-2xl">
          <div className="aspect-video bg-gradient-to-b from-[#1a1014]/90 to-black/95 relative">
            {iframeUrl ? (
              <iframe
                src={iframeUrl}
                title="Player TV Web JR — Estúdio JR Produções"
                className="w-full h-full border-0"
                allow="autoplay; fullscreen"
                allowFullScreen
              />
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-red-600/20 border border-red-500/40 flex items-center justify-center text-jr-red mb-4">
                  <Radio className="w-10 h-10" />
                </div>
                <h2 className="font-display text-lg sm:text-xl font-bold text-white">
                  Player Oficial Rádio &amp; TV Web JR
                </h2>
                <p className="mt-2 text-xs sm:text-sm text-zinc-400 max-w-xl leading-relaxed">
                  {DADOS_TVWEB.descricao}
                </p>
                <p className="mt-4 text-[11px] text-zinc-500 font-mono">
                  (Defina NEXT_PUBLIC_TVWEB_IFRAME_URL com a URL da LogicaHost)
                </p>
              </div>
            )}
          </div>

          <div className="bg-[#121217] border-t border-white/10 p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="font-display text-sm font-bold text-white">
                Leve a Rádio &amp; TV Web JR no celular
              </div>
              <div className="text-xs text-zinc-400">
                Aplicativo oficial disponível na Google Play Store.
              </div>
            </div>

            <a
              href={DADOS_TVWEB.linkGooglePlay}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full jr-btn-red text-white font-bold text-xs uppercase tracking-wider"
            >
              <span className="w-5 h-5 rounded-full bg-white text-jr-red flex items-center justify-center">
                <Download className="w-3.5 h-3.5" />
              </span>
              <span>Baixe Nosso App</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
