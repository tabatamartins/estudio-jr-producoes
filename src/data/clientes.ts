// ============================================================================
// Página Clientes (/clients) — Os 20 trabalhos reais do Estúdio JR
// Para ativar o áudio real de cada trabalho, salve os MP3s em public/audio/
// e preencha o campo `audio` abaixo (ex.: '/audio/01-chico-amado.mp3').
// ============================================================================

export type CategoriaCliente = 'sertanejo' | 'gospel' | 'solo' | 'jingle';

export interface TrabalhoCliente {
  id: string;
  artista: string;
  musica: string;
  creditos: string;
  categoria: CategoriaCliente;
  foto: string;
  youtubeUrl: string;
  audio?: string;
}

export const PLAYLIST_YOUTUBE_CLIENTES =
  'https://www.youtube.com/playlist?list=PLbne8pegOpBEgtDtCQ7FMpfFE1lKTm-jM';

export const TRABALHOS_CLIENTES: TrabalhoCliente[] = [
  {
    id: 'chico-amado-e-xodo',
    artista: 'Chico Amado & Xodó',
    musica: 'Segue A Luz',
    creditos: 'Produção Musical: JR',
    categoria: 'sertanejo',
    foto: '/images/clientes/01-chico-amado.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'durval-e-davi',
    artista: 'Durval & Davi',
    musica: 'Mãe',
    creditos: 'Produção Musical: JR',
    categoria: 'sertanejo',
    foto: '/images/clientes/02-durval-davi.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'gerson-rufino',
    artista: 'Gerson Rufino',
    musica: 'Sobrevivi',
    creditos: 'Produção Musical: JR',
    categoria: 'gospel',
    foto: '/images/clientes/03-gerson-rufino.png',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'karina-varjao',
    artista: 'Karina Varjão',
    musica: 'Te Louvarei',
    creditos: 'Produção Musical: JR',
    categoria: 'gospel',
    foto: '/images/clientes/04-karina-varjao.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'jack-e-willian',
    artista: 'Jack & Willian',
    musica: 'Beijo De Café',
    creditos: 'Produção Musical: JR',
    categoria: 'sertanejo',
    foto: '/images/clientes/05-jack-willian.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'ze-gabriel-e-rafael',
    artista: 'Zé Gabriel & Rafael',
    musica: 'Quando Eu Te Olhar',
    creditos: 'Produção Musical: JR',
    categoria: 'sertanejo',
    foto: '/images/clientes/06-ze-gabriel-rafael.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'pompeu-e-pompeia',
    artista: 'Pompeu & Pompéia',
    musica: 'Dizem Que Homem Não Chora',
    creditos: 'Produção Musical: JR',
    categoria: 'sertanejo',
    foto: '/images/clientes/07-pompeu-pompeia.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'natalia-araujo',
    artista: 'Natália Araújo',
    musica: 'Só Você E Eu',
    creditos: 'Produção Musical: JR',
    categoria: 'solo',
    foto: '/images/clientes/08-natalia-araujo.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'paulo-andre',
    artista: 'Paulo André',
    musica: 'Rasga-me Por Dentro',
    creditos: 'Base / Ed. Voz / Mix / Master • Produção Musical: JR',
    categoria: 'gospel',
    foto: '/images/clientes/09-paulo-andre.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'ana-perugini',
    artista: 'Ana Perugini — Dep. Federal',
    musica: 'Jingle Personalizado',
    creditos: 'Produção Musical: JR',
    categoria: 'jingle',
    foto: '/images/clientes/10-ana-perugini.png',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'edvan-cardoso',
    artista: 'Edvan Cardoso',
    musica: 'Em Busca De Um Milagre',
    creditos: 'Violões / Percussões / 2ª Voz / Ed. Voz / Mix / Master: JR',
    categoria: 'gospel',
    foto: '/images/clientes/11-edvan-cardoso.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'beto-e-menon',
    artista: 'Beto & Menon',
    musica: 'Tá Na Hora',
    creditos: 'Produção Musical: JR',
    categoria: 'sertanejo',
    foto: '/images/clientes/12-beto-menon.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'ana-paula-aragana',
    artista: 'Ana Paula Aragana',
    musica: 'A Saudade Faz Sofrer',
    creditos: 'Produção Musical: JR (Prêmio Melhor Produtor 2012)',
    categoria: 'sertanejo',
    foto: '/images/clientes/13-ana-paula-aragana.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'ademir-vaz',
    artista: 'Ademir Vaz',
    musica: 'Com ELE',
    creditos: 'Produção Musical: JR',
    categoria: 'gospel',
    foto: '/images/clientes/14-ademir-vaz.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'coral-leumin',
    artista: 'Coral Leumin',
    musica: 'Agnus Dei — Ao Vivo',
    creditos: 'Captação / Mix / Master: JR',
    categoria: 'gospel',
    foto: '/images/clientes/15-coral-leumin.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'quarteto-elleas',
    artista: "Quarteto Elle'as",
    musica: 'Amor Que Envolve',
    creditos: 'Produção Musical: JR',
    categoria: 'gospel',
    foto: '/images/clientes/16-quarteto-elleas.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'cicero-morais',
    artista: 'Cícero Morais',
    musica: 'Meu Maior Prazer',
    creditos: 'Produção Musical: JR',
    categoria: 'gospel',
    foto: '/images/clientes/17-cicero-morais.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'lucas-e-joao-pedro',
    artista: 'Lucas & João Pedro',
    musica: 'Balada Em Casa',
    creditos: 'Produção Musical: JR',
    categoria: 'sertanejo',
    foto: '/images/clientes/18-lucas-joao-pedro.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'moda-universitaria',
    artista: 'Moda Universitária',
    musica: 'As Mina Pira',
    creditos: 'Produção Musical: JR',
    categoria: 'sertanejo',
    foto: '/images/clientes/19-moda-universitaria.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
  {
    id: 'simone-reis',
    artista: 'Simone Reis',
    musica: 'Eu Acredito',
    creditos: 'Ed. Voz / Mix / Master: JR',
    categoria: 'gospel',
    foto: '/images/clientes/20-simone-reis.jpg',
    youtubeUrl: PLAYLIST_YOUTUBE_CLIENTES,
  },
];
