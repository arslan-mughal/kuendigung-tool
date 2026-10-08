export interface FaqItem {
  frage: string;
  antwort: string;
}

export default function FaqSection({ items }: { items: FaqItem[] }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.frage,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.antwort,
      },
    })),
  };

  return (
    <section className="mt-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h2 className="font-serif text-2xl font-bold text-ink-900 mb-5">Häufige Fragen</h2>
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.frage}
            className="rounded-xl border border-ink-200 bg-white p-5"
          >
            <p className="font-semibold text-ink-900 mb-1">{item.frage}</p>
            <p className="text-ink-600 leading-relaxed">{item.antwort}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
