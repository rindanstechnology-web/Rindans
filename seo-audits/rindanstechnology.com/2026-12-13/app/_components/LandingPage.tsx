// Shared layout for the SEO landing pages. Server component, no client JS.
// Class names are placeholders: swap in your site's own styles or components.
import Link from 'next/link';
import type { Metadata } from 'next';
import { landingPages, type LandingPage as Page } from '../_content/landing-pages';

const BASE = 'https://rindanstechnology.com';

export function landingMetadata(slug: string): Metadata {
  const p = landingPages[slug];
  return {
    title: { absolute: p.title },
    description: p.description,
    alternates: { canonical: `${BASE}/${p.slug}` },
    openGraph: { title: p.title, description: p.description, url: `${BASE}/${p.slug}`, type: 'website' },
  };
}

function jsonLd(p: Page) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${BASE}/` },
        { '@type': 'ListItem', position: 2, name: p.h1, item: `${BASE}/${p.slug}` },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: p.faqs.map((f) => ({
        '@type': 'Question',
        name: f.q,
        acceptedAnswer: { '@type': 'Answer', text: f.a },
      })),
    },
  ];
}

export function LandingPage({ slug }: { slug: string }) {
  const p = landingPages[slug];
  return (
    <main className="landing">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd(p)).replace(/</g, '\\u003c') }}
      />

      <nav aria-label="Breadcrumb" className="landing-breadcrumb">
        <Link href="/">Home</Link> / <span>{p.h1}</span>
      </nav>

      <header className="landing-hero">
        <h1>{p.h1}</h1>
        <p>{p.intro}</p>
        <Link href="/register" className="landing-cta">
          {p.cta}
        </Link>
        <p className="landing-note">No card needed.</p>
      </header>

      {p.sections.map((s) => (
        <section key={s.heading} className="landing-section">
          <h2>{s.heading}</h2>
          {s.intro && <p>{s.intro}</p>}
          {s.bullets && (
            <ul>
              {s.bullets.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
          )}
          {s.steps && (
            <ol>
              {s.steps.map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ol>
          )}
        </section>
      ))}

      <section className="landing-faq">
        <h2>Frequently asked questions</h2>
        {p.faqs.map((f) => (
          <details key={f.q}>
            <summary>{f.q}</summary>
            <p>{f.a}</p>
          </details>
        ))}
      </section>

      <section className="landing-related">
        <h2>Explore more</h2>
        <ul>
          {p.related.map((r) => (
            <li key={r}>
              <Link href={`/${r}`}>{landingPages[r].h1}</Link>
            </li>
          ))}
          <li>
            <Link href="/pricing">Pricing and plans</Link>
          </li>
        </ul>
      </section>

      <section className="landing-final-cta">
        <h2>{p.cta}</h2>
        <Link href="/register" className="landing-cta">
          Start the free demo
        </Link>
      </section>
    </main>
  );
}
