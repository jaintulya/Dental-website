import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';

const STATIC_LAST_MODIFIED = new Date('2026-12-01T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/+$/, '');
  return [
    {
      url: `${baseUrl}/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'monthly',
      priority: 1,
    },
  ];
}
