// app/sitemap.ts -> serves /sitemap.xml
// Replaces the current sitemap. Adds the five new landing pages.
import type { MetadataRoute } from 'next';
import { landingSlugs } from './_content/landing-pages';

const base = 'https://rindanstechnology.com';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1 },
    ...landingSlugs.map((slug) => ({
      url: `${base}/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.9,
    })),
    { url: `${base}/pricing`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/contact`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${base}/terms`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${base}/privacy`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${base}/refund-policy`, changeFrequency: 'yearly', priority: 0.2 },
    { url: `${base}/service-policy`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
