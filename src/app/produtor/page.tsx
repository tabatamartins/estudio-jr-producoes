import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/data/site';
import { DADOS_PRODUTOR } from '@/data/produtor';

export const metadata: Metadata = {
  title: 'Estúdio JR Produções | Produtor | Sumaré - SP | Brasil',
  description: SITE_CONFIG.seo.descricaoPadrao,
  alternates: {
    canonical: `${SITE_CONFIG.urlCanonica}/produtor`,
  },
};

export default function ProdutorPage() {
  return (
    <>
      <section
        className="cinema-strip py-16 sm:py-20"
        style={{ backgroundImage: `url('${DADOS_PRODUTOR.bannerPartitura}')` }}
      >
        <div className="jr-container text-center space-y-2">
          <div className="text-xs font-bold uppercase tracking-[0.22em] text-jr-red">
            Direção Musical &amp; Arranjos
          </div>
          <h1 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-wider text-white">
            O P<span className="text-jr-red">R</span>ODUTO
            <span className="text-jr-red">R</span>
          </h1>
        </div>
      </section>

      <section className="bg-jr-bg py-16">
        <div className="jr-container space-y-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="studio-card rounded-3xl p-3 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={DADOS_PRODUTOR.fotoRetrato}
                  alt={`${DADOS_PRODUTOR.nomeArtistico} — Produtor Musical`}
                  className="w-full rounded-2xl object-cover"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4 text-xs">
                {DADOS_PRODUTOR.destaques.map((d) => (
                  <div key={d.titulo} className="studio-card rounded-xl p-3.5">
                    <div className="text-jr-red font-bold">{d.titulo}</div>
                    <div className="text-zinc-200 mt-1 leading-relaxed">
                      {d.descricao}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7 space-y-5 text-sm sm:text-base text-zinc-300 leading-relaxed">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-400">
                  {DADOS_PRODUTOR.nomeCompleto}
                </div>
                <h2 className="font-display text-3xl sm:text-4xl font-black text-white mt-1">
                  Julian <span className="text-jr-red">Ribeiro</span>
                </h2>
                <div className="accent-bar mt-3" />
              </div>

              {DADOS_PRODUTOR.paragrafos.map((paragrafo, idx) => (
                <p key={idx}>{paragrafo}</p>
              ))}

              <div className="p-5 rounded-2xl bg-red-600/10 border border-red-500/30 text-zinc-100">
                {DADOS_PRODUTOR.destaqueComposicao}
              </div>

              <div className="pt-2">
                <Link
                  href={SITE_CONFIG.rotas.clients}
                  className="inline-block px-7 py-3.5 rounded-xl jr-btn-red text-white font-bold text-xs uppercase tracking-[0.14em]"
                >
                  Clique e Conheça Algumas de Suas Produções →
                </Link>
              </div>
            </div>
          </div>

          {/* Seção Julian Ribeiro e Amigos */}
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={DADOS_PRODUTOR.logoAmigos}
                alt="Estúdio JR Produções"
                width={72}
                height={64}
                className="h-16 w-auto"
              />
              <div>
                <h2 className="font-display text-2xl sm:text-3xl font-black uppercase text-white">
                  Julian Ribeiro <span className="text-jr-red">&amp; Amigos</span>
                </h2>
                <div className="accent-bar mx-auto mt-2" />
              </div>
            </div>

            {DADOS_PRODUTOR.galeriaAmigos.length > 0 ? (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {DADOS_PRODUTOR.galeriaAmigos.map((foto, i) => (
                  <figure
                    key={i}
                    className="studio-card rounded-2xl overflow-hidden aspect-square"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={foto.imagem}
                      alt={foto.legenda}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </figure>
                ))}
              </div>
            ) : (
              <div className="glass-panel rounded-2xl p-10 text-center text-sm text-zinc-400">
                Galeria fotográfica <strong>“Julian Ribeiro e Amigos”</strong>{' '}
                em atualização com os arquivos originais do estúdio.
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
