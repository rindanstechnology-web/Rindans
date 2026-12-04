// app/robots.ts  (Next.js App Router) -> serves /robots.txt
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/login', '/register', '/api/'] }],
    sitemap: 'https://rindanstechnology.com/sitemap.xml',
    host: 'https://rindanstechnology.com',
  };
}
