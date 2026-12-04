# SEO changes for rindanstechnology.com

From the SEO audit of 2026-12-04 (score 47/100). The site is a **Next.js App Router** app behind **nginx** (response headers: `X-Powered-By: Next.js`, `x-nextjs-prerender`, `Server: nginx`). Paths below assume the default layout (`app/` at the project root). If yours is `src/app/`, use that instead.

Changes 1–7 are quick (about an hour in total). Do them in one branch, deploy, then run the checks at the end.

---

## 1. Add `robots.txt`, which currently returns 404

**New file: `app/robots.ts`**
```ts
import type { MetadataRoute } from 'next';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/', disallow: ['/login', '/register', '/api/'] }],
    sitemap: 'https://rindanstechnology.com/sitemap.xml',
    host: 'https://rindanstechnology.com',
  };
}
```
If `public/robots.txt` exists, delete it, because it would conflict with this file.

## 2. Add an XML sitemap, which currently returns 404

**New file: `app/sitemap.ts`**
```ts
import type { MetadataRoute } from 'next';

const base = 'https://rindanstechnology.com';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${base}/`, changeFrequency: 'weekly', priority: 1 },
    // Add every new public page here as it ships, e.g.:
    // { url: `${base}/pricing`, changeFrequency: 'monthly', priority: 0.8 },
  ];
}
```
Leave out `/login`, `/register`, `/privacy` and `/terms`: they're `noindex`.

## 3. Add structured data (JSON-LD); the site has none

**New file: `app/json-ld.tsx`**
```tsx
const organization = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': 'https://rindanstechnology.com/#organization',
  name: 'Rindans Technology',
  url: 'https://rindanstechnology.com/',
  logo: 'https://rindanstechnology.com/icon.png',
  email: 'support@rindanstechnology.com',
  areaServed: { '@type': 'Country', name: 'Pakistan' },
};

const software = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  '@id': 'https://rindanstechnology.com/#software',
  name: 'AI Accountant',
  alternateName: 'AI Accountant by Rindans Technology',
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Accounting software',
  operatingSystem: 'Web browser',
  url: 'https://rindanstechnology.com/',
  description:
    'Accounting software for growing businesses in Pakistan: sales and invoices, purchases, inventory across branches, expenses with approvals, and customer and supplier statements.',
  publisher: { '@id': 'https://rindanstechnology.com/#organization' },
  areaServed: { '@type': 'Country', name: 'Pakistan' },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'PKR',
    description: 'Free demo of the whole product, no card needed.',
  },
};

export function JsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify([organization, software]).replace(/</g, '\\u003c'),
      }}
    />
  );
}
```

**Edit `app/page.tsx` (the homepage):** import the component and render it once inside the returned JSX, for example as the first child:
```tsx
import { JsonLd } from './json-ld';
// ...
return (
  <>
    <JsonLd />
    {/* existing homepage markup */}
  </>
);
```
Add these only once the facts are confirmed and published on the site: `sameAs` (official social profile URLs), `legalName`, `foundingDate`, phone, address, and paid plans as extra `Offer`s. Don't put unpublished prices in the schema.

## 4. Fix the homepage title, description and share preview

**Edit `app/layout.tsx`.** Merge these fields into the existing `export const metadata`, keeping any icons or manifest settings already there:
```ts
import type { Metadata } from 'next';

export const metadata: Metadata = {
  metadataBase: new URL('https://rindanstechnology.com'),
  title: {
    default: 'Accounting & Inventory Software for Pakistan | AI Accountant', // 58 chars (was 70)
    template: '%s | AI Accountant',
  },
  description:
    'Invoices, purchases, stock across branches and expenses in one simple workspace for Pakistani businesses. Try the free demo, no card needed.', // 140 chars (was 202)
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: 'Rindans Technology', locale: 'en_PK' },
  twitter: { card: 'summary_large_image' },
};
```
If `app/page.tsx` sets its own `metadata.title` or `description`, update it there too: page metadata overrides the layout's.

**Share image:** add a 1200×630 PNG at **`app/opengraph-image.png`**. A screenshot of the hero with the logo works well. Next.js picks the file up automatically and outputs `og:image` and `twitter:image`, so no code is needed.

## 5. Fix the doubled legal-page titles

Today the titles read "Privacy Policy · AI Accountant · AI Accountant", because the page title already contains the suffix and the layout template adds it again.

**Edit `app/privacy/page.tsx`:**
```ts
export const metadata = { title: 'Privacy Policy' /* keep the existing description and robots */ };
```
**Edit `app/terms/page.tsx`:**
```ts
export const metadata = { title: 'Terms of Service' };
```
If these routes sit inside a route group with its own `layout.tsx` that sets a `title.template`, remove that template so only the root one applies.

## 6. Stop hiding the homepage behind a "Loading…" fallback

The server HTML currently shows a spinner, and all the homepage content arrives inside `<div hidden id="S:0">` until JavaScript swaps it in. This comes from a root-level Suspense boundary, almost always **`app/loading.tsx`**.

- **Delete `app/loading.tsx`.** If the signed-in app needs a loading state, move the file into that route segment instead (for example `app/(app)/loading.tsx` or `app/dashboard/loading.tsx`) so it doesn't wrap the marketing homepage.
- If there's no `app/loading.tsx`, look in `app/layout.tsx` or `app/page.tsx` for a `<Suspense>` around the whole page. A common cause is a client component in the header calling `useSearchParams()`. Wrap only that component in `<Suspense>`.

**Check:** in View Source, the text "Your business." should appear with no `hidden` ancestor and no "Loading…" before it.

## 7. Add an HSTS header

Use **one** of these.

**nginx** (in the `server { listen 443 ... }` block for rindanstechnology.com):
```nginx
add_header Strict-Transport-Security "max-age=31536000; includeSubDomains" always;
```
**or `next.config.(js|ts)`:**
```js
async headers() {
  return [{
    source: '/:path*',
    headers: [{ key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' }],
  }];
},
```
Only use `includeSubDomains` if every subdomain serves HTTPS.

## 8. Optional: add `public/llms.txt`

```markdown
# AI Accountant by Rindans Technology

> AI Accountant is web-based accounting software for growing businesses in Pakistan. It covers sales and invoices, purchases, inventory across branches, expenses with approvals, customer and supplier statements, and a business dashboard. Every account starts with a free demo; no card is needed.

## Product
- [Home](https://rindanstechnology.com/): Features, how it works and pricing overview

## Policies
- [Privacy Policy](https://rindanstechnology.com/privacy)
- [Terms of Service](https://rindanstechnology.com/terms)

## Contact
- Email: support@rindanstechnology.com
```

## 9. Small UI fixes (optional)

- **Mobile header:** at phone width only the logo and "Sign in" show. Keep the **Start free** button visible, or add a menu with Features, How it works and Pricing.
- **Decorative receipts:** the "KHAN TRADERS … Total Rs 6450" mock receipt is rendered 4 times as real text. Add `aria-hidden="true"` to the decorative copies, or render it as an image or SVG.

---

## After deploying: checks

```bash
curl -sI https://rindanstechnology.com/robots.txt | head -1          # HTTP/1.1 200
curl -s  https://rindanstechnology.com/sitemap.xml | head -3          # <urlset ...>
curl -s  https://rindanstechnology.com/ | grep -c 'application/ld+json'  # 1
curl -s  https://rindanstechnology.com/ | grep -o '<title>[^<]*'      # new 58-char title
curl -s  https://rindanstechnology.com/ | grep -c 'og:image'          # >= 1
curl -s  https://rindanstechnology.com/ | grep -c 'Loading…'         # 0
curl -sI https://rindanstechnology.com/ | grep -i strict-transport    # header present
curl -s  https://rindanstechnology.com/privacy | grep -o '<title>[^<]*'  # Privacy Policy | AI Accountant
```
Then:
1. Paste the homepage URL into Google's [Rich Results Test](https://search.google.com/test/rich-results); it should detect Organization and SoftwareApplication.
2. Verify the domain in [Google Search Console](https://search.google.com/search-console) and [Bing Webmaster Tools](https://www.bing.com/webmasters), and submit `https://rindanstechnology.com/sitemap.xml` in both.
3. Check the share preview with the [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/).

## Bigger work (from the action plan, not code changes)

These matter more for rankings than changes 1–9, but they're content work:
- Pricing, About and Contact pages, linked from the header and footer
- One page per core feature (invoicing, inventory and branches, purchases, expenses and approvals)
- Industry pages (general store, distributor, pharmacy) and guides (FBR digital invoicing, multi-branch stock)
- Consistent "AI Accountant by Rindans Technology" profiles on LinkedIn, Google Business Profile, Capterra, G2 and SoftwareSuggest

Add each new page to `app/sitemap.ts`.
