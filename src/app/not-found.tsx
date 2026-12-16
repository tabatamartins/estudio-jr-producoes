import Link from 'next/link';

export default function NotFound() {
  return (
    <section className="py-28 px-5 text-center">
      <div className="jr-container max-w-xl space-y-5">
        <div className="text-xs font-bold uppercase tracking-[0.22em] text-jr-red">
          Erro 404
        </div>
        <h1 className="font-display text-4xl sm:text-5xl font-black text-white">
          Página não encontrada
        </h1>
        <p className="text-sm text-zinc-400 leading-relaxed">
          O endereço acessado não existe ou foi movido. Volte para a página
          inicial do Estúdio JR Produções para conhecer nossos serviços e
          valores.
        </p>
        <div className="pt-2">
          <Link
            href="/"
            className="inline-block px-7 py-3.5 rounded-xl jr-btn-red text-white font-bold text-xs uppercase tracking-[0.14em]"
          >
            Voltar para a Página Inicial
          </Link>
        </div>
      </div>
    </section>
  );
}
