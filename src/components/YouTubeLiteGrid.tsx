'use client';

import { useState } from 'react';
import { Play } from 'lucide-react';
import { VIDEOS_HOME } from '@/data/servicos';

export function YouTubeLiteGrid() {
  const [videoAtivo, setVideoAtivo] = useState<string | null>(null);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
      {VIDEOS_HOME.map((video) => {
        const aberto = videoAtivo === video.id;

        return (
          <div
            key={video.id}
            className="studio-card rounded-2xl overflow-hidden flex flex-col"
          >
            <div className="aspect-video relative bg-black">
              {aberto ? (
                <iframe
                  className="w-full h-full"
                  src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0`}
                  title={video.titulo}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setVideoAtivo(video.id)}
                  aria-label={`Assistir vídeo: ${video.titulo}`}
                  className="w-full h-full relative group block"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.titulo}
                    loading="lazy"
                    className="w-full h-full object-cover scale-[1.35] opacity-85 group-hover:opacity-100 group-hover:scale-[1.42] transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition flex items-center justify-center">
                    <span className="w-16 h-16 rounded-full jr-btn-red text-white flex items-center justify-center shadow-2xl group-hover:scale-110 transition">
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    </span>
                  </div>
                </button>
              )}
            </div>

            <div className="px-5 py-3.5 flex items-center justify-between gap-2 text-xs">
              <span className="font-semibold text-zinc-200 truncate">
                {video.titulo}
              </span>
              <span className="text-zinc-500 font-mono shrink-0">YouTube</span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
