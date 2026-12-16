import { Suspense } from 'react';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SITE_CONFIG, gerarLinkWhatsApp } from '@/data/site';
import { SERVICOS_HOME, TEXTO_INSTITUCIONAL_HOME } from '@/data/servicos';
import { EQUIPAMENTOS_HOME } from '@/data/equipamentos';
import { HeroSlideshow } from '@/components/HeroSlideshow';
import { YouTubeLiteGrid } from '@/components/YouTubeLiteGrid';
import { ContactForm } from '@/components/ContactForm';

export default function HomePage() {
  return (
    <>
      {/* FAIXA 1: HERO CINEMATOGRÁFICO (Logo Real + Slideshow + CTA Agende uma Visita) */}
      <HeroSlideshow />

      {/* FAIXA 2: ALGUNS DE NOSSOS SERVIÇOS (Grade 3x3 com as 9 fotos reais) */}
      <section
        className="cinema-strip py-20"
        style={{ backgroundImage: "url('/images/bg-servicos.jpg')" }}
      >
        <div className="jr-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-branco.png"
                alt="Estúdio JR"
                width={80}
                height={74}
                className="h-16 sm:h-20 w-auto hidden sm:block"
              />
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.22em] text-jr-red">
                  Soluções em Áudio &amp; Vídeo
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  Alguns de Nossos Serviços
                </h2>
                <div className="accent-bar mt-3" />
              </div>
            </div>

            <Link
              href={SITE_CONFIG.rotas.rates}
              className="text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-red-400 transition"
            >
              Ver tabela completa de valores →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {SERVICOS_HOME.map((servico, idx) => (
              <Link
                key={servico.titulo}
                href={servico.href}
                className="studio-card rounded-2xl overflow-hidden text-left group flex flex-col"
              >
                <div className="relative aspect-[16/10] overflow-hidden bg-zinc-900">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={servico.imagem}
                    alt={servico.alt}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111116] via-transparent to-black/20" />
                  <span className="absolute top-3 left-3 px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur text-[11px] font-mono text-zinc-300 border border-white/10">
                    0{idx + 1}
                  </span>
                </div>

                <div className="p-5 flex items-center justify-between gap-3 flex-1">
                  <h3 className="font-display text-sm sm:text-base font-bold text-white group-hover:text-red-400 transition leading-snug">
                    {servico.titulo}
                  </h3>
                  <span className="w-8 h-8 rounded-full bg-white/5 group-hover:bg-jr-red text-zinc-300 group-hover:text-white flex items-center justify-center shrink-0 transition">
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAIXA 3: ESTÚDIO + 3 VÍDEOS REAIS DO YOUTUBE + TEXTO INSTITUCIONAL */}
      <section className="bg-[#101014] py-20 border-y border-white/5">
        <div className="jr-container">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto mb-12">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-branco.png"
              alt="Estúdio JR"
              width={64}
              height={60}
              className="h-16 w-auto mb-3"
            />
            <div className="text-xs font-bold uppercase tracking-[0.22em] text-jr-red">
              Conheça por Dentro
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
              O Estúdio em Vídeo
            </h2>
            <div className="accent-bar mt-3" />
          </div>

          <YouTubeLiteGrid />

          <div className="glass-panel rounded-2xl p-7 sm:p-9 max-w-4xl mx-auto text-center space-y-4">
            <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
              {TEXTO_INSTITUCIONAL_HOME.paragrafo1}
            </p>
            <p className="text-sm text-zinc-400">
              {TEXTO_INSTITUCIONAL_HOME.paragrafo2}
            </p>
            <div className="font-display text-xl sm:text-2xl font-black tracking-[0.14em] text-jr-red uppercase pt-1">
              “{SITE_CONFIG.slogan}”
            </div>
          </div>
        </div>
      </section>

      {/* FAIXA 4: EQUIPAMENTOS (5 Fotos Reais com Plaquinhas Metálicas estilo Rack Analógico) */}
      <section
        className="cinema-strip py-20"
        style={{ backgroundImage: "url('/images/bg-equipamentos.jpg')" }}
      >
        <div className="jr-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div className="flex items-center gap-4">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-branco.png"
                alt="Estúdio JR"
                width={80}
                height={74}
                className="h-16 sm:h-20 w-auto hidden sm:block"
              />
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.22em] text-jr-red">
                  Padrão Internacional
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1">
                  Equipamentos
                </h2>
                <div className="accent-bar mt-3" />
              </div>
            </div>

            <Link
              href={SITE_CONFIG.rotas.studios}
              className="text-xs font-bold uppercase tracking-wider text-zinc-300 hover:text-red-400 transition"
            >
              Explorar lista técnica completa →
            </Link>
          </div>

          <div className="flex flex-wrap justify-center gap-6">
            {EQUIPAMENTOS_HOME.map((eq) => (
              <Link
                key={eq.chave}
                href={SITE_CONFIG.rotas.studios}
                className="w-full sm:w-[calc(50%-12px)] lg:w-[calc(33.333%-16px)] studio-card rounded-2xl p-3.5 text-left group"
              >
                <div className="relative aspect-[16/11] rounded-xl overflow-hidden bg-zinc-900 mb-3.5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={eq.imagem}
                    alt={eq.placa}
                    loading="lazy"
                    className="w-full h-full object-cover brightness-90 contrast-105 group-hover:brightness-100 group-hover:scale-105 transition duration-700"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15" />
                </div>

                <div className="rack-plate rounded-lg px-3.5 py-2.5 flex items-center justify-between gap-2">
                  <span className="rack-screw" aria-hidden="true" />
                  <div className="text-center flex-1 min-w-0">
                    <div className="font-display text-xs font-extrabold text-white group-hover:text-red-300 transition">
                      {eq.placa}
                    </div>
                    <div className="text-[10px] tracking-normal text-zinc-400 mt-0.5 truncate">
                      {eq.resumo}
                    </div>
                  </div>
                  <span
                    className="w-2 h-2 rounded-full bg-zinc-600 group-hover:bg-jr-red group-hover:shadow-[0_0_8px_#ed1c24] transition"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* FAIXA 5: AGENDE SUA VISITA / FORMULÁRIO (#anchor4 preservado para links antigos) */}
      <section
        id="anchor4"
        className="cinema-strip py-20"
        style={{ backgroundImage: "url('/images/bg-contato.jpg')" }}
      >
        <div className="jr-container">
          <div className="glass-panel rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start shadow-2xl">
            <div className="lg:col-span-5 space-y-6">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.22em] text-jr-red">
                  Contato &amp; Agendamento
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-white mt-1 leading-tight">
                  Preparado para gravar?
                </h2>
                <div className="accent-bar mt-3" />
                <p className="text-sm text-zinc-300 mt-4 leading-relaxed">
                  Agende sua visita ou solicite um orçamento pelo WhatsApp,
                  telefone, e-mail ou preenchendo o formulário.
                </p>
              </div>

              <a
                href={gerarLinkWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-4 p-4 rounded-2xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 transition group"
              >
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/whatsapp-icon.png"
                    alt="WhatsApp"
                    width={32}
                    height={32}
                    className="h-8 w-auto"
                  />
                  <div>
                    <div className="text-xs text-emerald-300 font-semibold">
                      Atendimento Rápido no WhatsApp
                    </div>
                    <div className="text-base font-bold text-white">
                      {SITE_CONFIG.contato.whatsappExibicao}
                    </div>
                  </div>
                </div>
                <ArrowRight className="w-5 h-5 text-emerald-300 group-hover:translate-x-1 transition" />
              </a>

              <div className="space-y-3 text-sm text-zinc-300 pt-1">
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-zinc-400">Telefone Fixo</span>
                  <a
                    href={SITE_CONFIG.contato.telefoneFixoHref}
                    className="font-semibold text-white hover:text-red-400 transition"
                  >
                    {SITE_CONFIG.contato.telefoneFixoExibicao}
                  </a>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10 gap-2">
                  <span className="text-zinc-400 shrink-0">E-mail</span>
                  <a
                    href={`mailto:${SITE_CONFIG.contato.email}?subject=Or%C3%A7amento%20/%20Visita`}
                    className="font-semibold text-white hover:text-red-400 text-xs sm:text-sm truncate transition"
                  >
                    {SITE_CONFIG.contato.email}
                  </a>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-white/10">
                  <span className="text-zinc-400">Localização</span>
                  <span className="font-semibold text-white">
                    {SITE_CONFIG.cidade} / {SITE_CONFIG.pais}
                  </span>
                </div>
                <div className="pt-2">
                  <div className="text-xs uppercase tracking-wider text-zinc-400 mb-1">
                    Horário de Atendimento
                  </div>
                  {SITE_CONFIG.contato.horarios.map((h) => (
                    <div key={h.dias} className="text-xs text-zinc-200 mt-0.5">
                      {h.dias}: <strong>{h.horas}</strong>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <Suspense
              fallback={
                <div className="lg:col-span-7 bg-[#0d0d12]/80 border border-white/10 rounded-2xl p-7 text-xs text-zinc-400">
                  Carregando formulário de contato...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </>
  );
}
