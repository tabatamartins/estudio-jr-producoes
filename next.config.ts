import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Exportação estática otimizada para Cloudflare Pages (100% gratuito comercial)
  // Cabeçalhos de segurança A+ em public/_headers
  // Redirects 301 e rewrite de /rádio-estúdio-jr em public/_redirects
  // Formulário /api/contato em functions/api/contato.ts (Cloudflare Pages Function)
  output: 'export',
  trailingSlash: false,
  poweredByHeader: false,

  images: {
    unoptimized: true,
  },
};

export default nextConfig;
