import Link from "next/link";
import { tools, guides, enTools, toolFacts, enToolFacts, type SiteLink } from "@/lib/tools";

function pick(list: SiteLink[], current: string, group: string, n: number): SiteLink[] {
  const others = list.filter((t) => t.href !== current);
  return [...others.filter((t) => t.group === group), ...others.filter((t) => t.group !== group)].slice(0, n);
}

export default function ToolSidebar({ current, lang = "de" }: { current: string; lang?: "de" | "en" }) {
  const de = lang === "de";
  const toolList = de ? tools : enTools;
  const facts = (de ? toolFacts : enToolFacts)[current];
  const group = [...toolList, ...(de ? guides : [])].find((t) => t.href === current)?.group ?? "arbeit";
  const moreTools = pick(toolList, current, group, 3);
  const moreGuides = de ? pick(guides, current, group, 3) : [];

  return (
    <>
      {facts && (
        <section aria-label={de ? "Auf einen Blick" : "At a glance"} className="rounded-xl border border-ink-200 bg-white p-5">
          <h2 className="font-serif text-lg font-bold text-ink-900 mb-3">{de ? "Auf einen Blick" : "At a glance"}</h2>
          <dl className="space-y-3 text-sm">
            {facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs font-medium uppercase tracking-wide text-ink-500">{f.label}</dt>
                <dd className="text-ink-800 leading-snug">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section aria-label={de ? "Weitere Werkzeuge" : "More tools"}>
        <h2 className="font-serif text-lg font-bold text-ink-900 mb-3">{de ? "Weitere Werkzeuge" : "More tools"}</h2>
        <ul className="space-y-2">
          {moreTools.map((t) => (
            <li key={t.href}>
              <Link href={t.href} className="block rounded-lg border border-ink-200 bg-white px-4 py-3 hover:border-accent-300 transition-colors">
                <span className="block text-sm font-semibold text-ink-900">{t.title}</span>
                <span className="block text-xs text-ink-600 mt-0.5">{t.text}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {moreGuides.length > 0 && (
        <section aria-label="Ratgeber">
          <h2 className="font-serif text-lg font-bold text-ink-900 mb-3">Ratgeber</h2>
          <ul className="space-y-1.5 text-sm">
            {moreGuides.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className="text-accent-700 underline underline-offset-2 hover:text-accent-900">
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="rounded-xl bg-paper-dark px-4 py-3 text-xs leading-relaxed text-ink-600">
        {de
          ? "Kostenlos und ohne Registrierung. Die Ergebnisse bilden die gesetzliche Regel ab und ersetzen keine Rechtsberatung."
          : "Free, no sign-up. Results reflect the statutory default and are not legal advice."}
      </p>
    </>
  );
}
