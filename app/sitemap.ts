import type { MetadataRoute } from 'next';
import { SHOWCASE_BUSINESSES } from '@/data/ecosystem';
import { siteConfig } from '@/data/site';

const STATIC_LAST_MODIFIED = new Date('2026-12-14T00:00:00.000Z');

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.siteUrl.replace(/\/+$/, '');
  const seen = new Set<string>(['/']);

  const entries: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: 'weekly',
      priority: 1,
    },
  ];

  for (const biz of SHOWCASE_BUSINESSES) {
    if (!seen.has(biz.route)) {
      seen.add(biz.route);
      entries.push({
        url: `${baseUrl}${biz.route}`,
        lastModified: STATIC_LAST_MODIFIED,
        changeFrequency: 'monthly',
        priority: 0.9,
      });
    }
    for (const sub of biz.pages) {
      const cleanPath = sub.href.split('#')[0];
      if (!seen.has(cleanPath)) {
        seen.add(cleanPath);
        entries.push({
          url: `${baseUrl}${cleanPath}`,
          lastModified: STATIC_LAST_MODIFIED,
          changeFrequency: 'monthly',
          priority: 0.75,
        });
      }
    }
  }

  return entries;
}
