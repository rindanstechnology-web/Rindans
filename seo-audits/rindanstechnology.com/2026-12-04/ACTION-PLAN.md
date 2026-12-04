# Action plan: rindanstechnology.com

## Quick wins (days 1–7), all in the website code unless noted
| # | Action | Effort | Verify |
|---|---|---|---|
| 1 | Add `app/robots.ts` and `app/sitemap.ts` (fix kit) | Low | `/robots.txt` and `/sitemap.xml` return 200 |
| 2 | Verify the site in **Google Search Console** and **Bing Webmaster Tools**, then submit the sitemap (off-site) | Low | Sitemap status "Success" |
| 3 | Add Organization + SoftwareApplication JSON-LD | Low | Rich Results Test detects both |
| 4 | Remove the root `app/loading.tsx` (or push Suspense down) | Low | No "Loading…" in view-source; H1 not inside `hidden` |
| 5 | Shorten the title and description; fix the doubled legal titles | Low | page_checks shows no length findings |
| 6 | Create a 1200×630 `og.png`; set `summary_large_image` | Low | Share preview shows the image |
| 7 | Add an HSTS header (nginx or next.config) | Low | `curl -sI` shows strict-transport-security |

## Strategic work (weeks 2–8)
| # | Action | Depends on | Leading indicator |
|---|---|---|---|
| 8 | Publish **Pricing**, **About** and **Contact** pages; link them in the header and footer | – | Indexed pages > 5 |
| 9 | Publish 4 **feature pages** (Invoicing, Inventory & branches, Purchases, Expenses & approvals) | 8 | Impressions for "inventory/billing software Pakistan" |
| 10 | Publish **industry pages** (general store, distributor, pharmacy) | 9 | Long-tail impressions |
| 11 | Write guides: FBR digital invoicing, multi-branch stock, customer/supplier ledgers; add Urdu versions later | 9 | Non-brand clicks |
| 12 | Fix the brand ambiguity: always say "AI Accountant by Rindans Technology"; create LinkedIn and Google Business Profile pages; list on Capterra, G2 and SoftwareSuggest with identical naming and a link back (off-site) | 3 | "Rindans Technology" search shows the site #1 |
| 13 | Collect and publish customer quotes or case studies | 8 | Trust content live |
| 14 | Trim landing-page JS: lazy-load the mock dashboard and keep the H1 static | 4 | PSI mobile LCP < 2.5 s |

## 30-day recheck (2027-01-03)
robots.txt and sitemap return 200 · JSON-LD detected · Search Console shows indexed pages and first impressions · brand search returns the site · re-run `/seo audit https://rindanstechnology.com` and compare to 47/100.
