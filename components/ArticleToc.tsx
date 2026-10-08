import type { TocItem } from "@/lib/toc";

export default function ArticleToc({ items }: { items: TocItem[] }) {
  const h2 = items.filter((i) => i.level === 2);
  if (h2.length < 3) return null;
  return (
    <nav aria-label="Inhaltsverzeichnis" className="rounded-xl border border-ink-200 bg-white p-5">
      <h2 className="font-serif text-lg font-bold text-ink-900 mb-3">Inhalt</h2>
      <ol className="space-y-2 text-sm">
        {h2.map((i) => (
          <li key={i.id}>
            <a href={`#${i.id}`} className="text-ink-700 hover:text-accent-700 leading-snug">
              {i.text}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
