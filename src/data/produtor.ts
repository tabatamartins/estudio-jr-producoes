// ============================================================================
// Página do Produtor (/produtor) — Biografia de Julian Ribeiro e Galeria
// ============================================================================

export const DADOS_PRODUTOR = {
  nomeCompleto: 'Emerson Carlos Ribeiro',
  nomeArtistico: 'Julian Ribeiro',
  fotoRetrato: '/images/produtor-julian-ribeiro.jpg',
  bannerPartitura: '/images/bg-produtor-banner.jpg',
  logoAmigos: '/images/logo-amigos.png',
  destaques: [
    {
      titulo: 'Formação Acadêmica',
      descricao: 'Bacharel e Pós-graduado em Música (Violão Popular) — UNIS - MG',
    },
    {
      titulo: 'Prêmio de Destaque',
      descricao: 'Eleito “Mais Novo e Melhor Produtor” Sertanejo da Região Sul (2012)',
    },
  ],
  paragrafos: [
    'Emerson Carlos Ribeiro — JULIAN RIBEIRO, Bacharel e Pós-graduado em Música (Violão Popular) pela Universidade UNIS - MG, teve seu contato com a música desde cedo. Filho de cantores e compositores, sua trajetória era óbvia. Aos 5 anos de idade, ainda tímido, já arriscava duetos com seu pai. Aos 13 anos formou sua primeira dupla (Rodrigo Rocha e Raphael) e com 16 anos gravou seu primeiro CD como intérprete (Paulo Sérgio e Julian), assinando quatro canções como compositor.',
    'Gravações de CDs e DVDs como intérprete lhe trouxeram experiência e, com 20 anos, aprofundou-se no mundo infinito das gravações e produções musicais. Desde então, não parou mais. Aperfeiçoamento técnico, dom natural aliado à dedicação e incessante pesquisa o fizeram um respeitado profissional. Em mais de 15 anos atuando como produtor e arranjador musical, engenheiro de som, compositor e músico, foi eleito pela mídia local da região Sul do país com o título de “Mais Novo e Melhor Produtor” do gênero sertanejo em 2012 com a produção do CD da cantora Ana Paula Aragana.',
  ],
  destaqueComposicao:
    'Nesse mesmo ano, uma de suas canções, intitulada “Robinhood da Paixão”, foi gravada pela dupla Hugo Pena & Gabriel, alcançando as paradas de sucesso nacional. Essa mesma canção veio a ser gravada também em 2013 no DVD Ousadia e Alegria do consagrado cantor Thiaguinho (ex-Exaltasamba).',

  // Adicione aqui as fotos exportadas da galeria "Julian Ribeiro e Amigos" em public/images/amigos/
  galeriaAmigos: [] as { imagem: string; legenda: string }[],
};
