import type { MetadataRoute } from 'next';
import { siteConfig } from '@/data/site';

const STATIC_LAST_MODIFIED = new Date('2026-12-22T00:00:00.000Z');

// Fictional sample websites are marked `noindex` in their layouts and intentionally
// excluded from the public sitemap. Only the indexable portfolio hub is listed here.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/+$/, '');
  return [
    {
      url: `${baseUrl}/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];
}
