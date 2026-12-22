// ============================================================================
// Tabela de Valores (/rates)
// Conforme revisão do cliente: Hora de Estúdio R$ 170,00; demais sob cotação.
// ============================================================================

export interface ItemValor {
  titulo: string;
  preco: string;
  unidade: string;
  descricao: string;
  imagem: string;
}

export const SUBTITULO_VALORES =
  'Somos flexíveis em nossas negociações. Nossa paixão é promover o artista e sua música.';

export const LISTA_VALORES: ItemValor[] = [
  {
    titulo: 'Produção Musical',
    preco: 'Sob cotação',
    unidade: 'projeto personalizado',
    imagem: '/images/rate-producao-musical.jpg',
    descricao:
      'Uma Produção Musical profissional em nosso Estúdio de Gravação de Cantores, Bandas, Jingles e VS pode ser estendida a Duplas, Quartetos ou Corais e consiste na elaboração de uma ou várias músicas, onde o Produtor, junto ao artista, define o estilo, repertório, tom, ritmo, arranjo, contrata equipe, entre outros. Ao cliente é dada toda assessoria artística e musical necessária.',
  },
  {
    titulo: 'Arranjos',
    preco: 'Sob cotação',
    unidade: 'ou partitura',
    imagem: '/images/servico-arranjos.jpg',
    descricao:
      'O Arranjo, ou a Partitura, é o planejamento harmônico, rítmico e instrumental de uma canção, podendo ser oferecido aos cantores produzidos pela nossa equipe ou a artistas e produtores que necessitem terceirizar este trabalho.',
  },
  {
    titulo: 'Hora de Estúdio / Gravação',
    preco: 'R$ 170,00',
    unidade: 'por hora',
    imagem: '/images/rate-hora-estudio.jpg',
    descricao:
      'O cliente que contrata o estúdio por hora dispõe de toda a estrutura, equipamentos disponíveis e mão de obra profissional, podendo ser por hora avulsa ou em períodos negociados de acordo com a quantidade de horas.',
  },
  {
    titulo: 'Mixagem',
    preco: 'Sob cotação',
    unidade: 'por faixa',
    imagem: '/images/rate-mixagem.jpg',
    descricao:
      'A Mixagem, de forma resumida, é o processo de finalização de uma gravação, onde se definem as frequências, volumes e disposição estéreo de cada instrumento dentro de um arranjo.',
  },
  {
    titulo: 'Masterização',
    preco: 'Sob cotação',
    unidade: 'por faixa',
    imagem: '/images/rate-masterizacao.jpg',
    descricao:
      'O processo de Masterização consiste em regularizar e padronizar as frequências e volumes de cada música dentro de um EP, álbum ou produto Audiovisual.',
  },
  {
    titulo: 'Edição de Voz',
    preco: 'Sob cotação',
    unidade: 'por voz',
    imagem: '/images/rate-edicao-voz.jpg',
    descricao:
      'Nossa edição busca ajustar ao máximo a afinação e a quantização da voz ou vozes dentro da canção; com respeito, buscamos interferir o mínimo possível no timbre de captação e na interpretação do cantor.',
  },
  {
    titulo: 'Produção de Vídeos',
    preco: 'Sob cotação',
    unidade: 'projeto audiovisual',
    imagem: '/images/rate-producao-videos.jpg',
    descricao:
      'Produzimos todos os tipos de Audiovisual e videoclipes, do simples ao sofisticado, do institucional (empresarial) ao musical, prezando sempre pela inovação e criatividade para a divulgação de nossos clientes nas mídias e redes sociais.',
  },
  {
    titulo: 'Jingles Eleitorais / Comerciais',
    preco: 'Sob cotação',
    unidade: 'criação inédita',
    imagem: '/images/servico-jingles.jpg',
    descricao:
      'Nossos Jingles Eleitorais (inéditos) buscam evidenciar o plano político, a vida política e as propostas de trabalho de nossos clientes em sua campanha. Por isso, nosso processo de criação parte sempre de uma entrevista e todos os jingles oferecidos são personalizados e, portanto, inéditos.',
  },
  {
    titulo: 'Assessoria Autoral',
    preco: 'Sob cotação',
    unidade: 'direitos autorais',
    imagem: '/images/servico-assessoria.jpg',
    descricao:
      'Oferecemos Assessoria Artística Autoral completa, auxiliando nossos artistas a registrar obras, receber e pleitear seus devidos Direitos Autorais.',
  },
];
