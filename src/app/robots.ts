import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/site';

export default function robots(): MetadataRoute.Robots {
  const isPreview =
    process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production';

  // Evita indexar URLs temporárias de homologação (*.vercel.app) no Google
  if (isPreview) {
    return {
      rules: {
        userAgent: '*',
        disallow: '/',
      },
    };
  }

  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/api/'],
    },
    sitemap: `${SITE_CONFIG.urlCanonica}/sitemap.xml`,
    host: SITE_CONFIG.urlCanonica,
  };
}
