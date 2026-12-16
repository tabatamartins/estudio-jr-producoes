// ============================================================================
// Configurações globais do site — Estúdio JR Produções
// Edite este arquivo no GitHub para atualizar contatos, horários, redes ou SEO.
// ============================================================================

export const SITE_CONFIG = {
  nome: 'Estúdio JR Produções',
  urlCanonica: 'https://www.estudiojrproducoes.com.br',
  anoFundacao: 2013,
  cidade: 'Sumaré - SP',
  pais: 'Brasil',
  slogan: 'O teu sucesso, nasce aqui',
  lema: 'O Ótimo Ainda Não É O Suficiente',

  // Metadados preservados para manter 13 anos de posicionamento no Google
  seo: {
    googleSiteVerification: 'JwoaKXAR6sZTw8NCTf3GisS7ymmwmUPRJChP3WX2Lwk',
    fbAdmins: 'jrestudioproducoes',
    tituloPadrao:
      'Estúdio JR Produções - Gravação de EP, Audiovisual | Sumaré - SP | Brasil',
    descricaoPadrao:
      'Estúdio JR Produções oferece todo tipo de Gravação e Produção Musical de EPs e Audiovisual para Cantores, Bandas, Duplas, Corais, Quartetos, VS, Jingles Comerciais, Jingles Políticos, Gravações Online, Espera Telefônica, Mixagem, Masterização, Edição e Produção Vocal, Composições Musicais e Assessoria Artística Autoral em Sumaré - SP.',
    ogImage: '/images/hero-estudio-og.jpg',
  },

  // Contatos oficiais (já com DDD +55 19 e link correto do WhatsApp)
  contato: {
    email: 'contato@estudiojrproducoes.com.br',
    telefoneFixoExibicao: '(19) 3828-5570',
    telefoneFixoHref: 'tel:+551938285570',
    whatsappExibicao: '(19) 98175-6206',
    whatsappNumero: '5519981756206',
    whatsappMensagemPadrao:
      'Olá! Gostaria de agendar uma visita ou solicitar um orçamento no Estúdio JR Produções.',
    horarios: [
      { dias: 'Segunda a Sexta-feira', horas: '08h00 às 22h00' },
      { dias: 'Sábado', horas: '08h00 às 12h00' },
    ],
  },

  // Redes sociais oficiais (atualizadas para HTTPS)
  redesSociais: [
    {
      id: 'instagram',
      nome: 'Instagram',
      url: 'https://instagram.com/produtorjulianribeiro',
      icone: '/images/social-instagram.png',
    },
    {
      id: 'facebook',
      nome: 'Facebook',
      url: 'https://www.facebook.com/jrestudioproducoes',
      icone: '/images/social-facebook.png',
    },
    {
      id: 'google',
      nome: 'Google Meu Negócio',
      url: 'https://www.google.com/search?q=EST%C3%9ADIO%20JR%20PRODU%C3%87%C3%95ES&ludocid=11115052184969244819',
      icone: '/images/social-google.png',
    },
    {
      id: 'youtube',
      nome: 'YouTube',
      url: 'https://www.youtube.com/EstudioJRproducoes',
      icone: '/images/social-youtube.png',
    },
    {
      id: 'x',
      nome: 'X (Twitter)',
      url: 'https://twitter.com/estudio_jr',
      icone: '/images/social-x.png',
    },
  ],

  // Rotas oficiais preservadas do site original
  rotas: {
    home: '/',
    studios: '/studios',
    rates: '/rates',
    produtor: '/produtor',
    clients: '/clients',
    tvWeb: '/r%C3%A1dio-est%C3%BAdio-jr',
  },
} as const;

export function gerarLinkWhatsApp(mensagemPersonalizada?: string): string {
  const texto = encodeURIComponent(
    mensagemPersonalizada || SITE_CONFIG.contato.whatsappMensagemPadrao
  );
  return `https://wa.me/${SITE_CONFIG.contato.whatsappNumero}?text=${texto}`;
}
