// ============================================================================
// Conteúdo da Página Inicial (/) — Slideshow, 9 Serviços e 3 Vídeos do YouTube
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

export const SLIDES_HERO: SlideHero[] = [
  {
    imagem: '/images/hero-estudio-og.jpg',
    legenda: 'Sala Principal • Sumaré - SP',
    alt: 'Sala principal do Estúdio JR Produções em Sumaré - SP',
  },
  {
    imagem: '/images/bg-studios-hero.jpg',
    legenda: 'Isolamento e Tratamento Acústico Padrão Internacional',
    alt: 'Sala técnica com tratamento acústico do Estúdio JR Produções',
  },
  {
    imagem: '/images/studios-preamps-focusrite.jpg',
    legenda: 'Pré-Amps Focusrite ISA 220 & 428 • Tecnologia de Ponta',
    alt: 'Pré-amplificadores Focusrite ISA 220 e 428 do Estúdio JR',
  },
  {
    imagem: '/images/bg-rates-hero.jpg',
    legenda: 'Gravação, Produção Musical e Audiovisual desde 2013',
    alt: 'Ambiente de gravação e produção musical do Estúdio JR',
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
