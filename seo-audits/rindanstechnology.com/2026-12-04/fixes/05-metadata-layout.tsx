// app/layout.tsx  (merge into your existing `metadata` export)
// Fixes: missing og:image, summary-only Twitter card, duplicated "· AI Accountant" title suffix.
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://rindanstechnology.com'),
  title: {
    default: 'Accounting & Inventory Software for Pakistan | AI Accountant',
    template: '%s | AI Accountant', // child pages set only their own name, e.g. 'Privacy Policy'
  },
  description:
    'Invoices, purchases, stock across branches and expenses in one simple workspace for Pakistani businesses. Try the free demo, no card needed.',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    siteName: 'Rindans Technology',
    locale: 'en_PK',
    images: [{ url: '/og.png', width: 1200, height: 630, alt: 'AI Accountant dashboard' }], // TO CREATE: /public/og.png
  },
  twitter: { card: 'summary_large_image' },
};
