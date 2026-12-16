# Fixes for rindanstechnology.com and the AI Accountant app

From a hands-on review on 2026-12-17: every public page, plus every module of the app,
signed in as the owner of the test company "Dawood" (company 14, Business plan).
Nothing was saved or deleted during the review.

Do section 1 first. Those are bugs that show wrong figures to customers.

---

## 1. App bugs (fix before selling)

### 1.1 Stock can go below zero without a warning

**Seen:** Inventory → Products: "Coin" shows **On hand: -1**. It was sold (INV-0001) without
ever being bought. Dashboard → "Needs reordering" still says "Nothing is below its reorder level".

**Expected:**
- Saving an invoice that takes a product below zero is blocked with a clear message, e.g.
  "Coin has 0 in stock at Main Store. Receive stock first, or turn on 'Allow selling below
  zero' in Settings." Make the setting off by default.
- Any product below zero always appears in "Needs reordering" and in "Exceptions flagged for review".

### 1.2 Profit is 100% when a product has no cost

**Seen:** "Coin" has Cost "—" and Sale price "—". Reports → Profit & loss for 1–17 Dec:
Sales 40,000, Discount -2,000, Net sales 38,000, **Gross profit 38,000** (no cost of sales line).
Accounting → Simple view says "Out of every 100 rupees you sold, 100 rupees stayed with the business".

**Expected:**
- A product cannot be sold until it has a cost (or the invoice line asks for one).
- When cost of sales is missing for any line in the period, P&L and the Accounting page show a
  warning: "Profit may be overstated: 1 sale has no cost. Fix it".
- The P&L always shows a "Cost of sales" line, even when it is 0.

### 1.3 Refreshing the page signs the user out

**Seen:** With "Keep me signed in on this device" unticked, reloading any `/app/...` page (or
opening a link to it) sends the user back to `/login`.

**Expected:** A normal session survives a reload for at least 8–12 hours of inactivity. "Keep me
signed in" should only extend that (e.g. to 30 days). Keep the token in an httpOnly cookie rather
than in memory.

### 1.4 "New expense" is a dead end on a new account

**Seen:** Dashboard has an "Add expense" button. Expenses → "New expense" is disabled with
"Set up an expense category first".

**Expected:** Create default categories at company setup: Rent, Electricity & gas, Salaries,
Transport & fuel, Repairs, Office & stationery, Bank charges, Other. The owner can edit them later.

### 1.5 Smaller app fixes

| Where | Seen | Change to |
| --- | --- | --- |
| Everywhere | `PKR38000`, `44840` | Group digits: `PKR 38,000` (or lakh style `PKR 1,42,000`; pick one and use it everywhere) |
| Dashboard chart subtitle | "Daily totals · December 2026 2026" | "Daily totals, December 2026" |
| Dashboard | Sales 38,000 vs Cash 44,840 with no explanation | Small note under Cash: "includes 6,840 sales tax collected" |
| Sales → "+ New invoice", sidebar links, several icon buttons | No accessible name (screen readers announce just "button"/"link") | Add `aria-label` to every icon-only button and link |
| AI Assistant | Monthly AI allowance resets on 12 Jan (subscription date) | Say "Resets on 12 Jan, your renewal date" so it doesn't look like a bug |
| Settings → Company → Business type | Sole proprietor, Partnership, Private limited | Add AOP and Public limited |
| Settings → Company | One "Tax number" field | Separate NTN and STRN fields; both printed on invoices |
| Users | Owner sets every new user's password | Send an invite link by email or WhatsApp instead |

---

## 2. Public website fixes

| # | Page | Change |
| --- | --- | --- |
| 1 | /contact | Replace "To be confirmed" for office, phone and registered address with real details. Add a WhatsApp number and a contact form. |
| 2 | /refund-policy, /service-policy | Remove the "Draft…" line at the top and finalise both. Payment gateways check these pages. |
| 3 | All | One name everywhere: "AI Accountant by Rindans Technology". Today the header says Rindans Technology, the pricing footer says "© AI Accountant" and the assistant is "Rindans AI". |
| 4 | Header on mobile | Only "Sign in" shows. Add the "Start free demo" button and a menu (see `homepage.html`). |
| 5 | /pricing | Prices need digit grouping (`PKR 3,000`). Replace "1600000 AI tokens a month" with words owners understand. Add the main menu instead of only "Back to sign-up". |
| 6 | /pricing vs /service-policy | Pricing says one-time is "paid by card"; the service policy also allows bank transfer and cash. Make them say the same thing. |
| 7 | Payments | Only cards renew automatically. Add JazzCash, Easypaisa, Raast and bank transfer. |
| 8 | Home | Add a WhatsApp button, real product screenshots, a 2-minute demo video, and an FAQ. |
| 9 | New pages | `/about`, `/blog` (guides), an FBR e-invoicing landing page, and pages per trade (jewellers, retail, distributors, pharmacies). `/about`, `/features` and `/blog` are 404 today. |
| 10 | Urdu | The product speaks Urdu but the site has none. Add at least an Urdu landing page. |

Already fine: page speed (~0.1 s), no console errors, robots.txt, sitemap.xml, meta
description, canonical, JSON-LD, 404 page, register form validation.

---

## 3. New design files in this folder

Static HTML mock-ups. Open them in a browser. They use Google Fonts (Archivo, Noto Nastaliq Urdu).

- `homepage.html`: the new homepage
- `contact.html`: the contact page with a form
- `about.html`: the about page

Placeholders to replace before going live: WhatsApp/phone `+92 300 0000000`, office address,
`NTN 0000000-0`, and the bracketed text on the About page.

Only show the **FBR e-invoicing** section and the **JazzCash / Easypaisa / Raast** payment line
once those features are actually live in the app. Don't add customer reviews until there are
real ones.

To build in Next.js: copy the CSS custom properties (`--ink`, `--khata`, `--rule`, `--margin`,
`--paper`, `--slip`) into the global stylesheet and turn each `<section>` into a component. The
hero animation respects `prefers-reduced-motion`.

---

## 4. Bigger product work (not quick fixes)

1. Become an FBR licensed integrator and add real-time digital invoicing (FBR invoice number and
   QR code on every invoice, buyer NTN/STRN, HS code). Today the Tax & Compliance module only
   sends a request to a consultant.
2. POS / counter billing with barcode and thermal printer, plus FBR POS integration for Tier-1 retailers.
3. Payroll (attendance, salary, EOBI, income-tax deduction, salary slips).
4. Bank statement import and auto-reconciliation.
5. Android app or installable PWA, and WhatsApp reminders and statements.
