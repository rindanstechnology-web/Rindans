// app/sitemap.ts  (Next.js App Router) -> serves /sitemap.xml
// Add each new public page (features, pricing, industries, guides) here as you publish it.
import type { MetadataRoute } from 'next';

const base = 'https://rindanstechnology.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    // { url: `${base}/pricing`, changeFrequency: 'monthly', priority: 0.8 },
    // { url: `${base}/features/inventory`, changeFrequency: 'monthly', priority: 0.7 },
  ];
}
