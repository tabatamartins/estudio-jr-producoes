import type { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/data/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = SITE_CONFIG.urlCanonica;
  const ultimaAtualizacao = new Date();

  return [
    {
      url: base,
      lastModified: ultimaAtualizacao,
      changeFrequency: 'monthly',
      priority: 1.0,
    },
    {
      url: `${base}/studios`,
      lastModified: ultimaAtualizacao,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/rates`,
      lastModified: ultimaAtualizacao,
      changeFrequency: 'monthly',
      priority: 0.9,
    },
    {
      url: `${base}/produtor`,
      lastModified: ultimaAtualizacao,
      changeFrequency: 'yearly',
      priority: 0.8,
    },
    {
      url: `${base}/clients`,
      lastModified: ultimaAtualizacao,
      changeFrequency: 'monthly',
      priority: 0.85,
    },
    {
      url: `${base}/r%C3%A1dio-est%C3%BAdio-jr`,
      lastModified: ultimaAtualizacao,
      changeFrequency: 'monthly',
      priority: 0.75,
    },
  ];
}
