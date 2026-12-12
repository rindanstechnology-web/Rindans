# SEO pages for rindanstechnology.com (2026-12-13)

Goal: start ranking in Google Pakistan. A check on 2026-12-13 found the site in Google's top 30 for none of its target keywords; only "rindans technology" ranked (#6, via /contact). The cause is that the site has no pages built for what buyers search for. These files add them.

The site is a Next.js App Router app. Copy everything in `app/` into the site's `app/` folder (or `src/app/`), keeping the folder structure.

## What's here

| File | Goes to | What it does |
|---|---|---|
| `app/_content/landing-pages.ts` | `app/_content/` | All copy for the 5 pages (titles, meta, H1, body, FAQs) |
| `app/_components/LandingPage.tsx` | `app/_components/` | Shared page layout, plus BreadcrumbList and FAQPage schema |
| `app/<slug>/page.tsx` (5 files) | `app/<slug>/` | One route per page |
| `app/_components/HomeFaq.tsx` | `app/_components/` | Homepage FAQ section with schema |
| `app/sitemap.ts` | `app/sitemap.ts` (replace) | Adds the new pages to /sitemap.xml |

New URLs and the keyword each one targets (monthly searches in Pakistan):

| URL | Main keyword |
|---|---|
| /accounting-software-pakistan | accounting software in pakistan (320), accounting software for small business in pakistan |
| /inventory-management-software-pakistan | inventory management software in pakistan, inventory accounting software (720) |
| /pos-billing-software | pos software pakistan (210), pos software price in pakistan (170) |
| /tax-accounting-software-pakistan | tax / withholding queries; becomes the FBR page once FBR support is confirmed |
| /ai-accountant | ai accounting software |

Folders that start with `_` are private in the App Router and don't become routes. The class names are placeholders, so style them to match the site.

## Homepage edits (app/page.tsx and its metadata)

1. **Title:** `AI Accounting & Inventory Software in Pakistan | Rindans` (use `title: { absolute: ... }` so the layout template doesn't add a second suffix).
2. **Meta description:** `Sales, invoices, stock, expenses and tax in one app, with an AI assistant you can ask in Urdu or English. Built for Pakistani businesses. Free 7-day demo.`
3. **H1:** `AI accounting and inventory software for Pakistani businesses`. Keep "Your business. Clearly accounted for." as a subheading. The current H1 is also missing a space after the full stop.
4. **Feature cards:** link each card to its page: Sales & invoices → /pos-billing-software, Inventory → /inventory-management-software-pakistan, AI assistant → /ai-accountant, Tax & compliance → /tax-accounting-software-pakistan. Add an "Accounting" link → /accounting-software-pakistan.
5. Render `<HomeFaq />` above the last call to action.
6. **Footer:** add links to all 5 pages, so every page links to the others.

## Pricing page edit

Replace "Prices are in USD." with "Businesses in Pakistan pay in Pakistani rupees; elsewhere, prices are in US dollars." Show PKR prices to Pakistani visitors if possible.

## Left out on purpose: add only once confirmed

- **FBR POS / digital-invoicing integration.** If supported, add it to the POS and tax pages and put "FBR" in their titles. Every competitor ranking for these terms does.
- **Barcode scanning, receipt or thermal printing, offline mode**
- **PKR plan prices** in schema and copy

## After deploying

```bash
for p in accounting-software-pakistan inventory-management-software-pakistan pos-billing-software tax-accounting-software-pakistan ai-accountant; do
  curl -s -o /dev/null -w "%{http_code} /$p\n" https://rindanstechnology.com/$p; done   # expect 200 for each
curl -s https://rindanstechnology.com/sitemap.xml | grep -c '<loc>'                    # expect 12
```

Then check one page in https://search.google.com/test/rich-results, submit the sitemap in Google Search Console, and use URL Inspection → Request indexing for each new page.
