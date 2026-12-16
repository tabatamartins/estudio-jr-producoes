// ============================================================================
// Página do Produtor (/produtor) — Biografia de Julian Ribeiro e Galeria (29 fotos)
// ============================================================================

export interface FotoAmigo {
  imagem: string;
  legenda: string;
}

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

  // Todas as 29 fotos históricas da galeria "Julian Ribeiro e Amigos"
  galeriaAmigos: [
    { imagem: '/images/amigos/amigo-01.jpeg', legenda: 'Rodrigo Rocha e Raphael' },
    { imagem: '/images/amigos/amigo-02.jpeg', legenda: 'Rapha e Julian' },
    { imagem: '/images/amigos/amigo-03.jpg', legenda: 'Clientes no Estúdio JR' },
    { imagem: '/images/amigos/amigo-04.jpg', legenda: 'Julian Ribeiro, Zé Gabriel e Rafael' },
    { imagem: '/images/amigos/amigo-05.jpg', legenda: 'Julian Ribeiro, Daniel e José Camilo' },
    { imagem: '/images/amigos/amigo-06.jpg', legenda: 'Bastidores de Gravação' },
    { imagem: '/images/amigos/amigo-07.jpg', legenda: 'Bastidores de Produção' },
    { imagem: '/images/amigos/amigo-08.jpg', legenda: 'Julian Ribeiro e Manoel N. Pinto' },
    { imagem: '/images/amigos/amigo-09.jpg', legenda: 'Pedro e Julian Ribeiro' },
    { imagem: '/images/amigos/amigo-10.jpg', legenda: 'Zé Rico, Paulo Sérgio, Milionário e Ju' },
    { imagem: '/images/amigos/amigo-11.jpg', legenda: 'Ju, Teodoro, Paulo Sérgio e Sampaio' },
    { imagem: '/images/amigos/amigo-12.jpg', legenda: 'Maurício, Mauri e Julian' },
    { imagem: '/images/amigos/amigo-13.jpg', legenda: 'João Mineiro, Julian e Mariano' },
    { imagem: '/images/amigos/amigo-14.jpg', legenda: 'Chico Amado e Julian Ribeiro' },
    { imagem: '/images/amigos/amigo-15.jpg', legenda: 'Tinoco, Ju, Paulo Sérgio e Tinoquinho' },
    { imagem: '/images/amigos/amigo-16.jpg', legenda: 'Eliezer, Melk, Ju e Samuel Fagundes' },
    { imagem: '/images/amigos/amigo-17.jpg', legenda: 'Julian e Dep. Federal Ana Perugini' },
    { imagem: '/images/amigos/amigo-18.jpg', legenda: 'Show — Paulo Sérgio e Julian' },
    { imagem: '/images/amigos/amigo-19.jpg', legenda: 'Gerson Rufino e Julian Ribeiro' },
    { imagem: '/images/amigos/amigo-20.jpg', legenda: 'Jeann Generoso, Ju Ribeiro e Junior' },
    { imagem: '/images/amigos/amigo-21.jpg', legenda: 'Lucas, Ju Ribeiro e João Pedro' },
    { imagem: '/images/amigos/amigo-22.jpg', legenda: 'Gravação de Cordas (Equipe)' },
    { imagem: '/images/amigos/amigo-23.jpg', legenda: 'Adilson Pascoallini e Julian Ribeiro' },
    { imagem: '/images/amigos/amigo-24.jpg', legenda: 'Julian, Lau e Albino Infantozzi' },
    { imagem: '/images/amigos/amigo-25.jpg', legenda: 'Thalita Diz, Malu Martins e Ju' },
    { imagem: '/images/amigos/amigo-26.jpg', legenda: 'Julian Ribeiro e André Ramalho' },
    { imagem: '/images/amigos/amigo-27.jpg', legenda: 'Gravação de Base — Estúdio Mosh SP' },
    { imagem: '/images/amigos/amigo-28.jpg', legenda: 'Gravação de Base — Estúdio Mosh SP' },
    { imagem: '/images/amigos/amigo-29.jpg', legenda: 'Masterização com Walter Lima no Estúdio Mosh' },
  ] as FotoAmigo[],
};
