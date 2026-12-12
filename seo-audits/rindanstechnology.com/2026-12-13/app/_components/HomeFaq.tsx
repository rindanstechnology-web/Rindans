// Homepage FAQ section with FAQPage schema. Render <HomeFaq /> in app/page.tsx,
// above the final call to action. Server component.
const faqs = [
  { q: 'Is there a free trial?', a: 'Yes. Every business starts with a free 7-day demo of the whole product. No card is needed.' },
  { q: 'Can I use the AI assistant in Urdu?', a: 'Yes. Ask in English or Urdu, by typing or by voice.' },
  {
    q: 'Can I pay in Pakistani rupees?',
    a: 'Yes. Businesses in Pakistan pay in Pakistani rupees, and one-time plans can be paid by bank transfer, Easypaisa or JazzCash where offered at checkout.',
  },
  {
    q: 'Does it handle more than one branch?',
    a: 'Yes. Stock is tracked across branches, and each person sees only their own branches and does only what their role allows.',
  },
  { q: 'Does the AI save anything without asking me?', a: 'No. Nothing is saved until you check it and confirm.' },
  { q: 'Is my business data private?', a: 'Every business is kept apart, and sensitive details are encrypted.' },
];

const schema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
};

export function HomeFaq() {
  return (
    <section className="home-faq" id="faq">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, '\\u003c') }}
      />
      <h2>Frequently asked questions</h2>
      {faqs.map((f) => (
        <details key={f.q}>
          <summary>{f.q}</summary>
          <p>{f.a}</p>
        </details>
      ))}
    </section>
  );
}
