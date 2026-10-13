import { serializeJsonLd } from "@/lib/json-ld";

export interface FaqItem {
  frage: string;
  antwort: string;
}

/** FAQ block with FAQPage structured data. Answers stay in the HTML (details/summary), so they are always indexable. */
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
    <section className="mt-14" aria-labelledby="faq-heading">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <h2 id="faq-heading" className="font-serif text-2xl font-bold text-ink-900 mb-5">Häufige Fragen</h2>
      <div className="space-y-3">
        {items.map((item) => (
          <details
            key={item.frage}
            className="group rounded-2xl border border-ink-200 bg-white shadow-sm open:border-accent-300"
          >
            <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-4 font-semibold text-ink-900 marker:content-none hover:bg-accent-50 [&::-webkit-details-marker]:hidden">
              <span>{item.frage}</span>
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-100 text-accent-800 transition-transform group-open:rotate-45"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M12 5v14M5 12h14" />
                </svg>
              </span>
            </summary>
            <p className="px-5 pb-5 leading-relaxed text-ink-700">{item.antwort}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
