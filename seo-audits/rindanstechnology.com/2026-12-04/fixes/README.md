# Fix kit for rindanstechnology.com

The site is a Next.js App Router app (headers: `X-Powered-By: Next.js`, `x-nextjs-prerender`). File paths below assume that layout.

| File | Put it at | Fixes |
|---|---|---|
| `01-organization-schema.jsonld`, `02-software-schema.jsonld`, `06-jsonld-component.tsx` | `app/schema/*.json` + render `<JsonLd />` in `app/page.tsx` | No structured data on any page |
| `03-robots.ts` | `app/robots.ts` | `/robots.txt` returns 404 |
| `03-sitemap.ts` | `app/sitemap.ts` | No XML sitemap |
| `03-llms.txt` | `public/llms.txt` | No `/llms.txt` (optional; Google ignores it) |
| `04-titles-and-descriptions.csv` | reference for page metadata | Title 70 chars, description 202 chars; doubled legal-page suffix |
| `05-metadata-layout.tsx` | merge into `app/layout.tsx` | No `og:image`, `summary` Twitter card |

## Verify after deploying
```bash
curl -sI https://rindanstechnology.com/robots.txt   | head -1   # expect 200
curl -s  https://rindanstechnology.com/sitemap.xml  | head -5    # expect <urlset>
curl -s  https://rindanstechnology.com/ | grep -c 'application/ld+json'   # expect >= 1
```
Then paste the homepage into https://search.google.com/test/rich-results and https://validator.schema.org/, and submit the sitemap in Google Search Console.

## TO CONFIRM (left out of the live files on purpose)
- Paid plan names and prices in PKR (add as extra `Offer`s only once published on the site)
- Legal company name, registration and founding year (`legalName`, `foundingDate`)
- Official social profiles (LinkedIn, Facebook, YouTube…) for `sameAs`
- Phone number and office address, if you want them public
- A 1200×630 `og.png` image to create
