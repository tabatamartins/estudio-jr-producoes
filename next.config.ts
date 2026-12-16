import type { NextConfig } from 'next';

// Cabeçalhos HTTP de segurança de alto nível (nota A+ no SecurityHeaders)
const securityHeaders = [
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
  {
    key: 'X-Content-Type-Options',
    value: 'nosniff',
  },
  {
    key: 'X-Frame-Options',
    value: 'DENY',
  },
  {
    key: 'Referrer-Policy',
    value: 'strict-origin-when-cross-origin',
  },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), browsing-topics=()',
  },
  {
    key: 'X-DNS-Prefetch-Control',
    value: 'on',
  },
  {
    key: 'Content-Security-Policy',
    value: [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://challenges.cloudflare.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https://i.ytimg.com",
      "font-src 'self' data:",
      "connect-src 'self' https://challenges.cloudflare.com",
      "media-src 'self' https:",
      "frame-src https://www.youtube.com https://www.youtube-nocookie.com https://challenges.cloudflare.com https:",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      'upgrade-insecure-requests',
    ].join('; '),
  },
];

const nextConfig: NextConfig = {
  // Mantém o mesmo padrão de URL canônica do site original (sem barra no final)
  trailingSlash: false,
  // Oculta o cabeçalho X-Powered-By por segurança
  poweredByHeader: false,

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'i.ytimg.com',
      },
    ],
  },

  async headers() {
    return [
      {
        source: '/(.*)',
        headers: securityHeaders,
      },
    ];
  },

  // Mantém a URL oficial acentuada (/rádio-estúdio-jr) sem depender de pasta com acento no Git/Windows/Linux
  async rewrites() {
    return [
      {
        source: '/r%C3%A1dio-est%C3%BAdio-jr',
        destination: '/radio-estudio-jr',
      },
      {
        source: '/rádio-estúdio-jr',
        destination: '/radio-estudio-jr',
      },
    ];
  },

  // Redirecionamentos 301 permanentes para preservar 13 anos de SEO e eliminar conteúdo duplicado /en/*
  async redirects() {
    return [
      { source: '/en', destination: '/', permanent: true },
      { source: '/en/studios', destination: '/studios', permanent: true },
      { source: '/en/rates', destination: '/rates', permanent: true },
      { source: '/en/produtor', destination: '/produtor', permanent: true },
      { source: '/en/clients', destination: '/clients', permanent: true },
      {
        source: '/en/r%C3%A1dio-est%C3%BAdio-jr',
        destination: '/r%C3%A1dio-est%C3%BAdio-jr',
        permanent: true,
      },
      {
        source: '/en/rádio-estúdio-jr',
        destination: '/r%C3%A1dio-est%C3%BAdio-jr',
        permanent: true,
      },
      {
        source: '/c%C3%B3pia-web-r%C3%A1dio-tv-jr',
        destination: '/r%C3%A1dio-est%C3%BAdio-jr',
        permanent: true,
      },
      {
        source: '/cópia-web-rádio-tv-jr',
        destination: '/r%C3%A1dio-est%C3%BAdio-jr',
        permanent: true,
      },
      {
        source: '/en/c%C3%B3pia-web-r%C3%A1dio-tv-jr',
        destination: '/r%C3%A1dio-est%C3%BAdio-jr',
        permanent: true,
      },
      {
        source: '/en/cópia-web-rádio-tv-jr',
        destination: '/r%C3%A1dio-est%C3%BAdio-jr',
        permanent: true,
      },
      { source: '/en/:path*', destination: '/', permanent: true },
    ];
  },
};

export default nextConfig;
