// ============================================================================
// Conteúdo da Página Inicial (/) — Slideshow Original (10 fotos), 9 Serviços e 3 Vídeos
// ============================================================================

export interface SlideHero {
  imagem: string;
  legenda: string;
  alt: string;
}

export interface ServicoCard {
  titulo: string;
  imagem: string;
  alt: string;
  href: string;
}

export interface VideoYouTube {
  id: string;
  titulo: string;
}

// 10 fotos oficiais do slideshow original do Estúdio JR Produções
export const SLIDES_HERO: SlideHero[] = [
  {
    imagem: '/images/slides/slide-01.jpg',
    legenda: '“O Ótimo Ainda Não É O Suficiente” • Sumaré - SP',
    alt: 'Estúdio JR Produções — O ótimo ainda não é o suficiente',
  },
  {
    imagem: '/images/slides/slide-02.jpg',
    legenda: 'Equipamentos de Ponta • Mesa & Produção',
    alt: 'Equipamentos de ponta no Estúdio JR Produções',
  },
  {
    imagem: '/images/slides/slide-03.jpg',
    legenda: 'Equipamentos de Ponta • Outboard Analógico',
    alt: 'Outboard gear e pré-amplificadores do Estúdio JR',
  },
  {
    imagem: '/images/slides/slide-04.jpg',
    legenda: 'Equipamentos de Ponta • Estação Pro Tools HD',
    alt: 'Estação de gravação profissional do Estúdio JR',
  },
  {
    imagem: '/images/slides/slide-05.jpg',
    legenda: 'Microfones de Referência • Neumann, Telefunken & AKG',
    alt: 'Microfones condensadores e valvulados do Estúdio JR',
  },
  {
    imagem: '/images/slides/slide-06.jpg',
    legenda: 'Microfones • Captação Vocal & Instrumental',
    alt: 'Microfones de estúdio para captação vocal e instrumental',
  },
  {
    imagem: '/images/slides/slide-07.jpg',
    legenda: 'Instrumentos • Violões, Guitarras & Bateria Yamaha 80’s',
    alt: 'Instrumentos musicais disponíveis no Estúdio JR',
  },
  {
    imagem: '/images/slides/slide-08.jpg',
    legenda: 'Instrumentos • Timbre Autêntico em Cada Gravação',
    alt: 'Coleção de instrumentos do Estúdio JR Produções',
  },
  {
    imagem: '/images/slides/slide-09.jpg',
    legenda: 'Sala A • Isolamento e Tratamento Acústico Internacional',
    alt: 'Sala A de gravação do Estúdio JR Produções',
  },
  {
    imagem: '/images/slides/slide-10.jpg',
    legenda: 'Sala B • Conforto e Precisão Acústica',
    alt: 'Sala B do Estúdio JR Produções',
  },
];

export const SERVICOS_HOME: ServicoCard[] = [
  {
    titulo: 'Produção Musical, Gravações e Online',
    imagem: '/images/servico-producao-musical.jpg',
    alt: 'Produção musical, gravações presenciais e online no Estúdio JR',
    href: '/rates',
  },
  {
    titulo: 'Arranjos / Partituras',
    imagem: '/images/servico-arranjos.jpg',
    alt: 'Elaboração de arranjos musicais e partituras',
    href: '/rates',
  },
  {
    titulo: 'Mixagem / Masterização',
    imagem: '/images/servico-mixagem.jpg',
    alt: 'Serviço profissional de mixagem e masterização de áudio',
    href: '/rates',
  },
  {
    titulo: 'Gravação de Bandas, Cantores e Outros',
    imagem: '/images/servico-bandas.jpg',
    alt: 'Gravação de bandas, cantores, duplas, quartetos e corais',
    href: '/rates',
  },
  {
    titulo: 'Direção e Edição de Voz',
    imagem: '/images/servico-edicao-voz.jpg',
    alt: 'Direção artística e edição vocal profissional',
    href: '/rates',
  },
  {
    titulo: 'Assessoria Artística / Autoral',
    imagem: '/images/servico-assessoria.jpg',
    alt: 'Assessoria artística, autoral e direitos ECAD',
    href: '/rates',
  },
  {
    titulo: 'Produção de Vídeo / DVD',
    imagem: '/images/servico-video.jpg',
    alt: 'Produção audiovisual, videoclipes e DVDs',
    href: '/rates',
  },
  {
    titulo: 'Jingles Eleitorais e Comerciais',
    imagem: '/images/servico-jingles.jpg',
    alt: 'Criação de jingles comerciais e eleitorais personalizados',
    href: '/rates',
  },
  {
    titulo: 'Composições em Geral',
    imagem: '/images/servico-composicoes.jpg',
    alt: 'Composições musicais de vários gêneros e trilhas',
    href: '/rates',
  },
];

// Mesma ordem dos 3 vídeos oficiais da Home atual
export const VIDEOS_HOME: VideoYouTube[] = [
  { id: 'vvtH5DDAAhU', titulo: 'Bastidores & Estrutura do Estúdio JR' },
  { id: '40E0GMV_e5c', titulo: 'Produção Musical em Sumaré - SP' },
  { id: 'eZA4wlllqE4', titulo: 'Conheça a Experiência de Ser Cliente JR' },
];

export const TEXTO_INSTITUCIONAL_HOME = {
  paragrafo1:
    'O Estúdio oferece Assessoria Artística, Autoral e todo tipo de Gravação e Produção Musical para EPs e projetos Audiovisuais de Cantores, Bandas, Duplas, Corais, Quartetos, VS, Jingles Comerciais, Jingles Políticos Eleitorais, Gravações Online, Espera Telefônica, Gravação de Podcast, Áudios para Instituições com EAD, Mixagem, Masterização, Edição e Produção Vocal, Composições Musicais de vários gêneros inclusive para Teatro, Produção de Trilhas para TV e Rádio, Produção e Edição de Vídeos para YouTubers, Videoclipes, dentre outros serviços profissionais Audiovisuais.',
  paragrafo2:
    'Nossas instalações, equipamentos e profissionais estão diretamente conectados e comprometidos com a Qualidade e Satisfação total de nossos clientes, afinal:',
};
