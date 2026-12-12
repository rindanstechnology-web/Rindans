// Content for the five SEO landing pages, targeting Google Pakistan.
// Every claim here comes from the live site (homepage + /pricing, Dec 2026).
// Do NOT add FBR integration, barcode scanning or receipt printing until confirmed.

export type Faq = { q: string; a: string };
export type Section = { heading: string; intro?: string; bullets?: string[]; steps?: string[] };

export type LandingPage = {
  slug: string;
  title: string; // <title>, keep under ~60 characters
  description: string; // meta description, keep under ~160 characters
  h1: string;
  intro: string;
  sections: Section[];
  faqs: Faq[];
  cta: string;
  related: string[]; // slugs to link to at the bottom
};

const DEMO_FAQ: Faq = {
  q: 'Is there a free trial?',
  a: 'Yes. Every business starts with a free 7-day demo of the whole product. No card is needed.',
};

export const landingPages: Record<string, LandingPage> = {
  'accounting-software-pakistan': {
    slug: 'accounting-software-pakistan',
    title: 'Accounting Software in Pakistan for SMEs | Rindans',
    description:
      'Cloud accounting software for Pakistani small businesses. Invoices, expenses, ledgers and reports, with an AI assistant in Urdu and English. Try it free.',
    h1: 'Accounting software for small businesses in Pakistan',
    intro:
      'Running the books for a Pakistani business usually means a register, a calculator, a pile of bills and guesswork at month end. Rindans AI Accountant replaces all of that with one cloud app that keeps your sales, purchases, expenses and stock in the same set of books, so your profit is always one tap away.',
    sections: [
      {
        heading: 'Everything your books need, in one place',
        bullets: [
          'Sales and invoices: raise invoices and quotations, take payments and handle returns.',
          'Purchases and bills: order, receive and bill, with what arrived checked against what was billed.',
          'Expenses with approvals: each category sets its own limit, and a larger spend waits for a yes.',
          'Customers and suppliers: credit limits, statements and every balance in one place.',
          'Reports that add up: sales, expenses, profit and stock, read straight from the books.',
        ],
      },
      {
        heading: 'An accountant you can talk to',
        intro:
          'Ask "Who owes me money?", "What sold best this month?" or "What is running low?" in English or Urdu, typed or spoken. Photograph a bill, receipt, bank statement or salary sheet, and the assistant prepares the entry for you to check. Nothing is saved until you confirm it.',
      },
      {
        heading: 'Built for how Pakistani businesses work',
        bullets: [
          'Questions in Urdu or English, by typing or voice',
          'Pay in Pakistani rupees; one-time plans can be paid by bank transfer, Easypaisa or JazzCash where offered at checkout',
          'Several branches, with each person limited to their own branches and role',
          'Your tax consultant gets their own portal',
        ],
      },
      {
        heading: 'Who it is for',
        intro:
          'General stores, wholesalers, distributors, traders and any small or medium business that has outgrown Excel or a paper register.',
      },
    ],
    faqs: [
      DEMO_FAQ,
      { q: 'Is it cloud-based?', a: 'Yes. It runs online, so you can open your books from anywhere.' },
      {
        q: 'Do I need to know accounting?',
        a: 'No. The AI assistant prepares entries from your bills and papers. You check them and confirm.',
      },
    ],
    cta: 'Start your free 7-day demo',
    related: ['inventory-management-software-pakistan', 'ai-accountant', 'tax-accounting-software-pakistan'],
  },

  'inventory-management-software-pakistan': {
    slug: 'inventory-management-software-pakistan',
    title: 'Inventory Management Software in Pakistan | Rindans',
    description:
      'Track stock across branches, sizes and colours, linked to sales and purchases, and ask an AI assistant what is running low. Free 7-day demo.',
    h1: 'Inventory management software for Pakistani shops and traders',
    intro:
      'When stock lives in one notebook and sales in another, you only find out something is missing when a customer asks for it. Rindans keeps stock, sales and purchases in one system, so every sale and every delivery updates your inventory.',
    sections: [
      {
        heading: 'What you can do',
        bullets: [
          'Track stock across branches, and count and correct it when it is off.',
          'Keep every size and colour of an item separate, so counts stay accurate.',
          'Order, receive and bill, with what arrived checked against what was billed.',
          'See stock in your books and reports, without entering it twice.',
          'Ask the AI assistant what is running low, in Urdu or English.',
          'Photograph a stock sheet and confirm the update the assistant prepares.',
        ],
      },
      {
        heading: 'Branches and roles',
        intro:
          'Everybody sees their own branches and does only what their role allows, so staff at one branch cannot change stock at another.',
      },
    ],
    faqs: [
      DEMO_FAQ,
      {
        q: 'Does it work for more than one shop?',
        a: 'Yes. The Growth plan covers 2 branches, Business covers 5, and Enterprise has no limit.',
      },
      {
        q: 'Is inventory connected to accounting?',
        a: 'Yes. Stock, sales, purchases and accounts all share the same books.',
      },
    ],
    cta: 'Try it free for 7 days',
    related: ['pos-billing-software', 'accounting-software-pakistan'],
  },

  'pos-billing-software': {
    slug: 'pos-billing-software',
    title: 'POS & Billing Software in Pakistan | Rindans',
    description:
      'Billing software for Pakistani shops: invoices, payments, returns and stock in one app, with your accounts updated automatically. Free 7-day demo.',
    h1: 'POS and billing software for shops in Pakistan',
    intro:
      'A sale should do three things at once: give the customer a bill, reduce your stock and record the money in your books. Rindans does all three in one step, so stock and accounts are always up to date.',
    sections: [
      {
        heading: 'Billing that keeps everything in sync',
        bullets: [
          'Raise invoices and quotations',
          'Take payments and see what is still owed',
          'Handle returns without breaking your stock count',
          'Credit limits and statements for regular customers',
          'Sales, expenses and profit on one dashboard',
        ],
      },
      {
        heading: 'Made for growing stores',
        intro:
          'Whether you run one general store or several branches, every sale flows into the same books. Owners see the whole business, and staff see only what their role allows.',
      },
    ],
    faqs: [
      DEMO_FAQ,
      {
        q: 'How much does it cost?',
        a: 'Rindans is a monthly or yearly subscription that grows with your users and branches. Businesses in Pakistan pay in Pakistani rupees. See the pricing page for current plans.',
      },
    ],
    cta: 'Start billing free for 7 days',
    related: ['inventory-management-software-pakistan', 'accounting-software-pakistan'],
  },

  'tax-accounting-software-pakistan': {
    slug: 'tax-accounting-software-pakistan',
    title: 'Tax-Ready Accounting Software for Pakistan | Rindans',
    description:
      'Tax worked out from your books, withholding tracked, and a portal for your tax consultant. Accounting software built for Pakistani businesses.',
    h1: 'Accounting software that keeps your business tax-ready',
    intro:
      'Tax season is stressful when records are scattered. Rindans works out tax from the same books you use every day, so the numbers are ready when you or your consultant need them.',
    sections: [
      {
        heading: 'How it helps',
        bullets: [
          'Tax worked out from your books, with no separate spreadsheet to keep up',
          'Withholding tracked',
          'Your tax consultant gets their own portal, so you never share your login',
          'Every scanned bill and receipt stays attached to its entry',
        ],
      },
    ],
    faqs: [
      DEMO_FAQ,
      {
        q: 'Can my tax consultant see my books?',
        a: 'Yes. Your consultant gets their own portal, separate from your staff accounts.',
      },
    ],
    cta: 'See it with your own numbers',
    related: ['accounting-software-pakistan', 'ai-accountant'],
  },

  'ai-accountant': {
    slug: 'ai-accountant',
    title: 'AI Accounting Software in Urdu & English | Rindans',
    description:
      'Scan bills, ask questions by voice in Urdu or English, and confirm the entries the AI prepares. AI accounting software for Pakistani businesses.',
    h1: 'AI accounting software that speaks Urdu',
    intro:
      'Most accounting software expects you to know accounting. Rindans AI Accountant works the other way round: you show it your papers and ask it questions in plain words, and it keeps the books.',
    sections: [
      {
        heading: 'Scan, review, record',
        steps: [
          'Scan: upload or photograph a bill, receipt, payment slip, bank statement, salary sheet or stock sheet.',
          'Review: the assistant prepares the invoice, bill, expense or payment as a card. Check it and change anything.',
          'Record: only what you confirm is saved, with the paper attached.',
        ],
      },
      {
        heading: 'Ask your business anything',
        bullets: [
          'Kis ne paise dene hain? (Who owes me money?)',
          'Is mahine sab se zyada kya bika? (What sold best this month?)',
          'Kaunsa maal khatam ho raha hai? (What stock is running low?)',
        ],
      },
      {
        heading: 'Included in every plan',
        intro:
          'Every plan includes the AI assistant: questions, the daily brief, bill scanning and voice. Invoices, stock and accounts keep working even if the AI allowance runs out.',
      },
      {
        heading: 'You stay in control',
        intro: 'Nothing is saved until you confirm it. Every business is kept apart, and sensitive details are encrypted.',
      },
    ],
    faqs: [
      DEMO_FAQ,
      { q: 'Can I use it in Urdu?', a: 'Yes. Ask in English or Urdu, by typing or by voice.' },
      {
        q: 'Does the AI save anything without asking?',
        a: 'No. It prepares a card, and nothing is saved until you check it and confirm.',
      },
    ],
    cta: 'Try the AI Accountant free for 7 days',
    related: ['accounting-software-pakistan', 'inventory-management-software-pakistan'],
  },
};

export const landingSlugs = Object.keys(landingPages);
