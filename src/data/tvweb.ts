// ============================================================================
// Página TV Web JR (/rádio-estúdio-jr)
// Player oficial da LogicaHost extraído do site atual (100% fora do Wix).
// ============================================================================

export const DADOS_TVWEB = {
  titulo: 'TV Web JR',
  descricao:
    'Aqui na Rádio e Web TV Estúdio JR Produções você ouve, assiste, anuncia seu produto e participa do melhor conteúdo audiovisual da internet. O melhor da música, conteúdos e curiosidades só aqui!',
  imagemFundoVinil: '/images/bg-tvweb-vinil.jpg',
  linkGooglePlay:
    'https://play.google.com/store/apps/details?id=com.logicahost.radiotvjr',
  playerIframeUrlPadrao:
    process.env.NEXT_PUBLIC_TVWEB_IFRAME_URL ||
    'https://player.logicahost.com.br/player.php?player=1830',
};
