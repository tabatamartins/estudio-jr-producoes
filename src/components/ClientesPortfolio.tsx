'use client';

import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Pause, Play, X } from 'lucide-react';
import {
  CategoriaCliente,
  TRABALHOS_CLIENTES,
  TrabalhoCliente,
} from '@/data/clientes';

const FILTROS: { chave: 'todos' | CategoriaCliente; rotulo: string }[] = [
  { chave: 'todos', rotulo: `Todos (${TRABALHOS_CLIENTES.length})` },
  { chave: 'sertanejo', rotulo: 'Sertanejo / Duplas' },
  { chave: 'gospel', rotulo: 'Gospel / Coral' },
  { chave: 'solo', rotulo: 'Solo' },
  { chave: 'jingle', rotulo: 'Jingles' },
];

export function ClientesPortfolio() {
  const [filtro, setFiltro] = useState<'todos' | CategoriaCliente>('todos');
  const [faixaAtiva, setFaixaAtiva] = useState<TrabalhoCliente | null>(null);
  const [tocando, setTocando] = useState(false);
  const [progresso, setProgresso] = useState(0);
  const [tempoAtual, setTempoAtual] = useState('0:00');
  const [duracaoTexto, setDuracaoTexto] = useState('0:00');
  const [avisoSemMp3, setAvisoSemMp3] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const formatarTempo = (segundos: number) => {
    if (!Number.isFinite(segundos) || segundos < 0) return '0:00';
    const min = Math.floor(segundos / 60);
    const seg = Math.floor(segundos % 60);
    return `${min}:${String(seg).padStart(2, '0')}`;
  };

  const lista =
    filtro === 'todos'
      ? TRABALHOS_CLIENTES
      : TRABALHOS_CLIENTES.filter((c) => c.categoria === filtro);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const atualizarTempo = () => {
      const duracao = audio.duration || 0;
      setProgresso(duracao > 0 ? Math.min(100, (audio.currentTime / duracao) * 100) : 0);
      setTempoAtual(formatarTempo(audio.currentTime));
      if (duracao > 0) setDuracaoTexto(formatarTempo(duracao));
    };

    const aoCarregarMetadados = () => {
      if (audio.duration && Number.isFinite(audio.duration)) {
        setDuracaoTexto(formatarTempo(audio.duration));
      }
    };

    const aoTerminar = () => {
      setTocando(false);
      setProgresso(0);
      setTempoAtual('0:00');
    };

    audio.addEventListener('timeupdate', atualizarTempo);
    audio.addEventListener('loadedmetadata', aoCarregarMetadados);
    audio.addEventListener('ended', aoTerminar);
    return () => {
      audio.removeEventListener('timeupdate', atualizarTempo);
      audio.removeEventListener('loadedmetadata', aoCarregarMetadados);
      audio.removeEventListener('ended', aoTerminar);
    };
  }, []);

  function pularNaBarra(e: React.MouseEvent<HTMLDivElement>) {
    const audio = audioRef.current;
    if (!audio || !audio.duration || !Number.isFinite(audio.duration)) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const proporcao = Math.max(
      0,
      Math.min(1, (e.clientX - rect.left) / rect.width)
    );
    audio.currentTime = proporcao * audio.duration;
    setProgresso(proporcao * 100);
    setTempoAtual(formatarTempo(audio.currentTime));
  }

  function selecionarFaixa(trabalho: TrabalhoCliente) {
    if (!trabalho.audio) {
      setAvisoSemMp3(
        `A prévia em MP3 de "${trabalho.artista}" está sendo migrada. Clique em "Ouça Mais Músicas" para assistir na playlist oficial do YouTube.`
      );
      return;
    }

    setAvisoSemMp3(null);
    const audio = audioRef.current;
    if (!audio) return;

    if (faixaAtiva?.id === trabalho.id) {
      if (tocando) {
        audio.pause();
        setTocando(false);
      } else {
        void audio.play();
        setTocando(true);
      }
      return;
    }

    setFaixaAtiva(trabalho);
    setProgresso(0);
    setTempoAtual('0:00');
    audio.src = trabalho.audio;
    void audio.play();
    setTocando(true);
  }

  function alternarPlayPause() {
    const audio = audioRef.current;
    if (!audio || !faixaAtiva) return;
    if (tocando) {
      audio.pause();
      setTocando(false);
    } else {
      void audio.play();
      setTocando(true);
    }
  }

  function fecharPlayer() {
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.currentTime = 0;
    }
    setTocando(false);
    setFaixaAtiva(null);
  }

  return (
    <div className="space-y-8">
      <audio ref={audioRef} preload="none" />

      {/* Filtros por estilo */}
      <div className="flex flex-wrap justify-center gap-2">
        {FILTROS.map((item) => (
          <button
            key={item.chave}
            type="button"
            onClick={() => setFiltro(item.chave)}
            className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition ${
              filtro === item.chave
                ? 'jr-btn-red text-white'
                : 'glass-panel text-zinc-300 hover:text-white'
            }`}
          >
            {item.rotulo}
          </button>
        ))}
      </div>

      {avisoSemMp3 && (
        <div
          role="status"
          className="max-w-2xl mx-auto p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/35 text-amber-200 text-xs flex items-center justify-between gap-3"
        >
          <span>{avisoSemMp3}</span>
          <button
            type="button"
            onClick={() => setAvisoSemMp3(null)}
            className="text-amber-100 hover:text-white shrink-0"
            aria-label="Fechar aviso"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}

      {/* Grade 2 colunas fiel ao site original */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {lista.map((trabalho) => {
          const ativa = faixaAtiva?.id === trabalho.id && tocando;

          return (
            <article
              key={trabalho.id}
              className={`glass-panel rounded-2xl p-4 sm:p-5 flex items-center gap-4 transition ${
                ativa
                  ? 'border-jr-red shadow-[0_0_28px_-8px_rgba(237,28,36,0.5)]'
                  : 'hover:border-white/25'
              }`}
            >
              <div className="relative w-20 h-20 sm:w-24 sm:h-24 shrink-0">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={trabalho.foto}
                  alt={trabalho.artista}
                  loading="lazy"
                  className={`w-full h-full rounded-full object-cover border-2 ${
                    ativa ? 'border-jr-red' : 'border-white/25'
                  }`}
                />
                <button
                  type="button"
                  onClick={() => selecionarFaixa(trabalho)}
                  aria-label={
                    ativa
                      ? `Pausar ${trabalho.artista}`
                      : `Ouvir prévia de ${trabalho.artista}`
                  }
                  className={`absolute inset-0 m-auto w-10 h-10 rounded-full ${
                    ativa ? 'jr-btn-red' : 'bg-black/70 hover:bg-jr-red'
                  } text-white flex items-center justify-center border border-white/40 transition`}
                >
                  {ativa ? (
                    <div className="flex items-end gap-0.5 h-3.5">
                      <span className="w-1 bg-white eq-bar" />
                      <span
                        className="w-1 bg-white eq-bar"
                        style={{ animationDelay: '0.2s' }}
                      />
                      <span
                        className="w-1 bg-white eq-bar"
                        style={{ animationDelay: '0.4s' }}
                      />
                    </div>
                  ) : (
                    <Play className="w-4 h-4 fill-current ml-0.5" />
                  )}
                </button>
              </div>

              <div className="min-w-0 flex-1 space-y-1">
                <h2 className="font-display text-base font-extrabold text-white truncate">
                  {trabalho.artista}
                </h2>
                <div className="text-xs sm:text-sm font-semibold text-jr-red truncate">
                  “{trabalho.musica}”
                </div>
                <div className="text-xs text-zinc-400 truncate">
                  {trabalho.creditos}
                </div>
                <div className="pt-1.5">
                  <a
                    href={trabalho.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-zinc-300 hover:text-red-400 transition"
                  >
                    Ouça Mais Músicas
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {/* Barra global do player de áudio */}
      {faixaAtiva && (
        <div className="fixed inset-x-0 bottom-0 z-50 bg-[#121218]/95 backdrop-blur-xl border-t border-red-600/50 px-4 py-3 shadow-2xl">
          <div className="jr-container flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={faixaAtiva.foto}
                alt={faixaAtiva.artista}
                className="w-11 h-11 rounded-full object-cover border-2 border-jr-red"
              />
              <div className="min-w-0">
                <div className="text-sm font-bold text-white truncate">
                  {faixaAtiva.artista}
                </div>
                <div className="text-xs text-zinc-400 truncate">
                  “{faixaAtiva.musica}” — {faixaAtiva.creditos}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-3 flex-1 max-w-md min-w-[180px]">
              <button
                type="button"
                onClick={alternarPlayPause}
                aria-label={tocando ? 'Pausar' : 'Reproduzir'}
                className="w-9 h-9 rounded-full jr-btn-red text-white flex items-center justify-center shrink-0"
              >
                {tocando ? (
                  <Pause className="w-4 h-4 fill-current" />
                ) : (
                  <Play className="w-4 h-4 fill-current ml-0.5" />
                )}
              </button>
              <div
                role="slider"
                tabIndex={0}
                aria-label="Progresso da música"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(progresso)}
                onClick={pularNaBarra}
                className="flex-1 py-2 cursor-pointer group"
              >
                <div className="h-2 bg-white/15 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-jr-red to-rose-400 transition-all duration-150"
                    style={{ width: `${progresso}%` }}
                  />
                </div>
              </div>
              <span className="text-xs font-mono text-zinc-400 tabular-nums shrink-0">
                {tempoAtual} / {duracaoTexto}
              </span>
            </div>

            <button
              type="button"
              onClick={fecharPlayer}
              className="text-xs text-zinc-400 hover:text-white px-2 py-1"
            >
              Fechar ✕
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
