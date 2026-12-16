// ============================================================================
// Página TV Web JR (/rádio-estúdio-jr)
// Cole a URL oficial do player LogicaHost na variável NEXT_PUBLIC_TVWEB_IFRAME_URL
// (no .env.local / Vercel) ou diretamente em `playerIframeUrlPadrao` abaixo.
// ============================================================================

export const DADOS_TVWEB = {
  titulo: 'TV Web JR',
  descricao:
    'Aqui na Rádio e Web TV Estúdio JR Produções você ouve, assiste, anuncia seu produto e participa do melhor conteúdo audiovisual da internet. O melhor da música, conteúdos e curiosidades só aqui!',
  imagemFundoVinil: '/images/bg-tvweb-vinil.jpg',
  linkGooglePlay:
    'https://play.google.com/store/apps/details?id=com.logicahost.radiotvjr',
  // Quando exportar o código da LogicaHost do painel Wix, basta colocar a URL do iframe aqui ou no .env.local
  playerIframeUrlPadrao: process.env.NEXT_PUBLIC_TVWEB_IFRAME_URL || '',
};
