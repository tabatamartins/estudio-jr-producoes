// ============================================================================
// Equipamentos e Estrutura — Home e página /studios
// Observação: categoria Vídeo/Câmeras removida conforme solicitação do cliente.
// ============================================================================

export interface CategoriaEquipamentoHome {
  chave: string;
  placa: string;
  resumo: string;
  imagem: string;
}

export interface BlocoEquipamentoDetalhado {
  chave: string;
  titulo: string;
  imagem: string;
  itens: {
    rotulo?: string;
    descricao: string;
  }[];
}

export const EQUIPAMENTOS_HOME: CategoriaEquipamentoHome[] = [
  {
    chave: 'gravadores',
    placa: 'GRAVADORES',
    resumo: 'Mac Pro Quad • Pro Tools HD • Avid HD I/O 96',
    imagem: '/images/equip-gravadores.jpg',
  },
  {
    chave: 'instrumentos',
    placa: 'INSTRUMENTOS',
    resumo: 'Yamaha 80’s • Taylor • Martin • Gibson • Fender',
    imagem: '/images/equip-instrumentos.jpg',
  },
  {
    chave: 'microfones',
    placa: 'MICROFONES',
    resumo: 'Neumann U87 Ai • Telefunken AK 47 • AKG C414',
    imagem: '/images/equip-microfones.jpg',
  },
  {
    chave: 'outboard',
    placa: 'OUTBOARD GEAR',
    resumo: 'Millennia STT-1 • Focusrite ISA • Avalon 737',
    imagem: '/images/equip-outboard.jpg',
  },
  {
    chave: 'monitoramento',
    placa: 'MONITORAMENTO',
    resumo: 'Roland DS 90 • AKG Q701 Quincy Jones',
    imagem: '/images/equip-monitoramento.jpg',
  },
];

export const TEXTO_ESTUDIO_JR =
  'Somos um Estúdio de Gravação e Produção Musical especializado em Assessoria Artística Autoral e todo tipo de Gravação e Produção Musical para Cantores, Bandas, Duplas, Corais, Quartetos, VS, Jingles Comerciais, Jingles Políticos, Gravações Online, Gravação e Edição de Podcast, Espera Telefônica, Mixagem, Masterização, Edição e Produção Vocal, Composições Musicais para Teatro, Produção e Criação de Trilhas para TV, Produção de Videoclipes e Produção e Gravação de Vídeos para YouTubers, dentre outros. Instalado em Sumaré - SP em 2013, o Estúdio JR foi projetado e construído seguindo padrões internacionais de isolamento e tratamento acústico. Vem atuando com responsabilidade e inovação nas mais variadas nuances e necessidades da música, oferecendo tecnologia de ponta ligada à mão de obra técnica e artística qualificada.';

export const EQUIPAMENTOS_DETALHADOS: BlocoEquipamentoDetalhado[] = [
  {
    chave: 'microfones',
    titulo: 'Microfones',
    imagem: '/images/equip-microfones.jpg',
    itens: [
      {
        rotulo: 'Condenser',
        descricao: 'Neumann U87 Ai, AKG C414 XLII, AKG C4000, AKG C3000',
      },
      {
        rotulo: 'Condenser Small',
        descricao: 'Neumann KM 184, Shure SM 81',
      },
      {
        rotulo: 'Tube Condenser (Valvulados)',
        descricao: 'Telefunken AK 47, AKG Solid Tube',
      },
      {
        rotulo: 'Dinâmicos',
        descricao:
          'Sennheiser MD 421, Sennheiser E604, Sennheiser E835, Shure SM57, AKG D112, Shure Beta 52',
      },
    ],
  },
  {
    chave: 'instrumentos',
    titulo: 'Instrumentos',
    imagem: '/images/studios-instrumentos.jpg',
    itens: [
      {
        rotulo: 'Bateria Acústica',
        descricao: 'Yamaha Japan Recording Custom 8.000 80’s (24”, 13”, 16” e 18”)',
      },
      {
        rotulo: 'Violões',
        descricao:
          'Taylor 110, Martin D15, Martin DC1E, Takamine 12 cordas, Giannini Nylon 80’s, Giannini Nylon 90’s',
      },
      {
        rotulo: 'Mandolin',
        descricao: 'Michael Kelly USA',
      },
      {
        rotulo: 'Guitarras',
        descricao: 'Gibson Les Paul, Fender Stratocaster USA, Fender Telecaster USA',
      },
    ],
  },
  {
    chave: 'gravadores',
    titulo: 'Gravadores',
    imagem: '/images/equip-gravadores.jpg',
    itens: [
      { rotulo: 'Estação', descricao: 'Mac Pro Quad' },
      {
        rotulo: 'Software',
        descricao: 'Pro Tools HD 8 / 10 e Plug-ins (Waves, Avid, Softube, etc.)',
      },
      { rotulo: 'Interface', descricao: 'Avid HD I/O 96 (16 In - 16 Out)' },
    ],
  },
  {
    chave: 'outboard',
    titulo: 'Outboard Gear',
    imagem: '/images/studios-outboard.jpg',
    itens: [
      { descricao: 'Millennia STT-1 (Channel Strip)' },
      { descricao: 'Focusrite RED 8 Stereo' },
      { descricao: 'Focusrite ISA 220 Stereo (02 Channel Strips)' },
      { descricao: 'Focusrite ISA 428 • Focusrite OctoPre LE' },
      { descricao: 'Avalon 737 / 747 • Kemper Profiling' },
    ],
  },
  {
    chave: 'monitoramento',
    titulo: 'Monitoramento',
    imagem: '/images/equip-monitoramento.jpg',
    itens: [
      { rotulo: 'Monitores', descricao: 'Roland DS 90' },
      { rotulo: 'Fone', descricao: 'AKG Q701 Quincy Jones' },
    ],
  },
];

export const DESTAQUE_PREAMPS = {
  imagem: '/images/studios-preamps-focusrite.jpg',
  titulo: 'PRÉ-AMPS — FOCUSRITE ISA 220 E 428',
  subtitulo: 'Cadeia analógica de precisão aliada à conversão Avid HD I/O 96',
};
