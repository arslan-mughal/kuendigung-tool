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
    <section className="mt-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h2 className="text-xl font-bold text-slate-900 mb-4">Häufige Fragen</h2>
      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.frage}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <p className="font-semibold text-slate-900 mb-1">{item.frage}</p>
            <p className="text-sm text-slate-600">{item.antwort}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
