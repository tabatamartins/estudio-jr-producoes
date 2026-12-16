import type { Metadata, Viewport } from 'next';
import { Inter, Outfit } from 'next/font/google';
import './globals.css';
import { SITE_CONFIG } from '@/data/site';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { WhatsAppFloat } from '@/components/WhatsAppFloat';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-outfit',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: '#09090c',
  colorScheme: 'dark',
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_CONFIG.urlCanonica),
  title: {
    default: SITE_CONFIG.seo.tituloPadrao,
    template: '%s',
  },
  description: SITE_CONFIG.seo.descricaoPadrao,
  icons: {
    icon: '/images/favicon.png',
    apple: '/images/favicon.png',
  },
  alternates: {
    canonical: SITE_CONFIG.urlCanonica,
  },
  verification: {
    google: SITE_CONFIG.seo.googleSiteVerification,
  },
  other: {
    'fb:admins': SITE_CONFIG.seo.fbAdmins,
  },
  openGraph: {
    type: 'website',
    locale: 'pt_BR',
    url: SITE_CONFIG.urlCanonica,
    siteName: 'EstudioJRProducoes',
    title: SITE_CONFIG.seo.tituloPadrao,
    description: SITE_CONFIG.seo.descricaoPadrao,
    images: [
      {
        url: SITE_CONFIG.seo.ogImage,
        width: 1200,
        height: 630,
        alt: SITE_CONFIG.nome,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_CONFIG.seo.tituloPadrao,
    description: SITE_CONFIG.seo.descricaoPadrao,
    images: [SITE_CONFIG.seo.ogImage],
  },
  robots:
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production'
      ? { index: false, follow: false }
      : { index: true, follow: true },
};

// Dados estruturados (JSON-LD) preservados e enriquecidos para SEO local em Sumaré - SP
const jsonLdLocalBusiness = {
  '@context': 'https://schema.org',
  '@type': 'LocalBusiness',
  name: SITE_CONFIG.nome,
  url: SITE_CONFIG.urlCanonica,
  image: `${SITE_CONFIG.urlCanonica}${SITE_CONFIG.seo.ogImage}`,
  telephone: '+55 19 98175-6206',
  email: SITE_CONFIG.contato.email,
  priceRange: '$$',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Sumaré',
    addressRegion: 'SP',
    addressCountry: 'BR',
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '22:00',
    },
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Saturday'],
      opens: '08:00',
      closes: '12:00',
    },
  ],
  sameAs: SITE_CONFIG.redesSociais.map((r) => r.url),
};

const jsonLdWebSite = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'EstudioJRProducoes',
  url: SITE_CONFIG.urlCanonica,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR" className={`${inter.variable} ${outfit.variable}`}>
      <body className="min-h-screen flex flex-col bg-jr-bg text-zinc-100 font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdLocalBusiness),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLdWebSite),
          }}
        />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <WhatsAppFloat />
      </body>
    </html>
  );
}
