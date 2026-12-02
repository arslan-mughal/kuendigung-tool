import Link from "next/link";
import { tools, guides, enTools, toolFacts, enToolFacts, type SiteLink, type ToolGroup } from "@/lib/tools";
import { topicStyles } from "@/lib/tool-meta";
import { ArrowRightIcon, BookIcon, DocumentIcon, KeyIcon, CoinIcon } from "@/components/icons";

function pick(list: SiteLink[], current: string, group: string, n: number): SiteLink[] {
  const others = list.filter((t) => t.href !== current);
  return [...others.filter((t) => t.group === group), ...others.filter((t) => t.group !== group)].slice(0, n);
}

const groupIcon = { arbeit: DocumentIcon, miete: KeyIcon, gehalt: CoinIcon, vertraege: BookIcon } as const;

export default function ToolSidebar({ current, lang = "de" }: { current: string; lang?: "de" | "en" }) {
  const de = lang === "de";
  const toolList = de ? tools : enTools;
  const facts = (de ? toolFacts : enToolFacts)[current];
  const group: ToolGroup = [...toolList, ...(de ? guides : [])].find((t) => t.href === current)?.group ?? "arbeit";
  const t = topicStyles[group];
  const moreTools = pick(toolList, current, group, 3);
  const moreGuides = de ? pick(guides, current, group, 3) : [];

  return (
    <>
      {facts && (
        <section
          aria-label={de ? "Auf einen Blick" : "At a glance"}
          className={`overflow-hidden rounded-2xl border bg-white shadow-sm ${t.border}`}
        >
          <div className={`px-5 py-3 ${t.stage}`}>
            <h2 className="font-serif text-lg font-bold text-ink-900">{de ? "Auf einen Blick" : "At a glance"}</h2>
          </div>
          <dl className="grid grid-cols-2 gap-px bg-ink-100 text-sm lg:flex lg:flex-col">
            {facts.map((f) => (
              <div key={f.label} className="bg-white p-4 lg:px-5 lg:py-3 [&:last-child:nth-child(odd)]:col-span-2">
                <dt className="text-xs font-semibold uppercase tracking-wide text-ink-600">{f.label}</dt>
                <dd className="mt-0.5 font-medium leading-snug text-ink-900">{f.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section aria-label={de ? "Weitere Werkzeuge" : "More tools"}>
        <h2 className="mb-3 font-serif text-lg font-bold text-ink-900">{de ? "Weitere Werkzeuge" : "More tools"}</h2>
        <ul className="space-y-2">
          {moreTools.map((item) => {
            const s = topicStyles[item.group];
            const Icon = groupIcon[item.group];
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className={`group flex min-h-[68px] items-center gap-3 rounded-xl border border-ink-200 bg-white p-3 shadow-sm transition-colors ${s.hover}`}
                >
                  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg ${s.icon}`}>
                    <Icon size={20} className="text-current" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-sm font-semibold leading-snug text-ink-900">{item.title}</span>
                    <span className="mt-0.5 block text-xs leading-snug text-ink-600">{item.text}</span>
                  </span>
                  <ArrowRightIcon size={16} className="shrink-0 text-ink-500 transition-transform group-hover:translate-x-0.5" />
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      {moreGuides.length > 0 && (
        <section aria-label="Ratgeber" className="rounded-2xl border border-ink-200 bg-white p-5 shadow-sm">
          <h2 className="mb-3 flex items-center gap-2 font-serif text-lg font-bold text-ink-900">
            <BookIcon size={18} className={t.link.split(" ")[0]} />
            Ratgeber
          </h2>
          <ul className="space-y-2 text-sm">
            {moreGuides.map((g) => (
              <li key={g.href}>
                <Link href={g.href} className={`font-medium underline underline-offset-2 ${t.link}`}>
                  {g.title}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <p className="rounded-xl bg-paper-dark px-4 py-3 text-xs leading-relaxed text-ink-700">
        {de
          ? "Kostenlos und ohne Registrierung. Die Ergebnisse bilden die gesetzliche Regel ab und ersetzen keine Rechtsberatung."
          : "Free, no sign-up. Results reflect the statutory default and are not legal advice."}
      </p>
    </>
  );
}
