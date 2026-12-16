import { gerarLinkWhatsApp } from '@/data/site';

export function WhatsAppFloat() {
  return (
    <a
      href={gerarLinkWhatsApp()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com o Estúdio JR Produções pelo WhatsApp"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-3 rounded-full bg-emerald-500 hover:bg-emerald-400 text-zinc-950 font-bold text-xs shadow-[0_12px_30px_rgba(16,185,129,0.45)] transition hover:scale-105"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/whatsapp-icon.png"
        alt=""
        width={20}
        height={20}
        className="h-5 w-auto"
      />
      <span>WhatsApp</span>
    </a>
  );
}
