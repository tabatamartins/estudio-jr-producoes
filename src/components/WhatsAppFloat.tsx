import { gerarLinkWhatsApp } from '@/data/site';

export function WhatsAppFloat() {
  return (
    <a
      href={gerarLinkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Estúdio JR Produções pelo WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center justify-center gap-2 w-12 h-12 sm:w-auto sm:h-auto sm:px-4 sm:py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs shadow-[0_10px_28px_rgba(16,185,129,0.45)] transition hover:scale-105"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/whatsapp-icon.png"
        alt=""
        width={24}
        height={24}
        className="h-6 w-auto sm:h-5 object-contain"
      />
      <span className="hidden sm:inline">WhatsApp</span>
    </a>
  );
}
