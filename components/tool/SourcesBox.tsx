import { editorial } from "@/lib/editorial";
import { topicStyles, type ToolMeta } from "@/lib/tool-meta";
import { ScaleIcon } from "@/components/icons";

/** Rechtsgrundlagen mit Links auf die amtlichen Gesetzestexte (E-E-A-T). */
export default function SourcesBox({
  meta,
  lang,
  reviewed,
}: {
  meta: ToolMeta;
  lang: "de" | "en";
  reviewed: string | null;
}) {
  const en = lang === "en";
  const t = topicStyles[meta.group];
  const reviewer = editorial.reviewer;

  return (
    <aside
      aria-labelledby="sources-heading"
      className={`mt-14 rounded-2xl border bg-white p-5 shadow-sm sm:p-6 ${t.border}`}
    >
      <div className="flex items-start gap-3">
        <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${t.icon}`}>
          <ScaleIcon size={20} className="text-current" />
        </span>
        <div className="min-w-0">
          <h2 id="sources-heading" className="font-serif text-xl font-bold text-ink-900">
            {en ? "Legal basis & sources" : "Rechtsgrundlagen & Quellen"}
          </h2>
          <p className="mt-1 text-sm leading-relaxed text-ink-700">
            {en
              ? "The results follow the statutory default. Official texts of the laws used on this page:"
              : "Die Ergebnisse folgen der gesetzlichen Regel. Die amtlichen Gesetzestexte, auf denen diese Seite beruht:"}
          </p>
          <ul className="mt-3 space-y-1.5 text-sm">
            {meta.sources.map((s) => (
              <li key={s.url}>
                <a
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`font-medium underline underline-offset-2 ${t.link}`}
                >
                  {s.label}
                  <span className="sr-only">{en ? " (opens in a new tab)" : " (öffnet in neuem Tab)"}</span>
                </a>
              </li>
            ))}
          </ul>
          {(reviewed || reviewer.name) && (
            <p className="mt-4 border-t border-ink-100 pt-3 text-xs leading-relaxed text-ink-600">
              {reviewed && (en ? `Content checked against the statutes on ${reviewed}. ` : `Inhalt zuletzt am ${reviewed} mit dem Gesetzestext abgeglichen. `)}
              {reviewer.name &&
                (en ? "Reviewed by " : "Fachlich geprüft von ")}
              {reviewer.name &&
                (reviewer.profileUrl ? (
                  <a href={reviewer.profileUrl} target="_blank" rel="noopener noreferrer" className="font-medium underline underline-offset-2">
                    {reviewer.name}
                  </a>
                ) : (
                  <span className="font-medium">{reviewer.name}</span>
                ))}
              {reviewer.name && reviewer.role ? `, ${reviewer.role}` : ""}
              {reviewer.name ? "." : ""}
            </p>
          )}
          <p className="mt-3 text-xs leading-relaxed text-ink-600">
            {en
              ? "General information, not legal advice. For disputes or complex cases, consult a lawyer or a tenants' or employees' association."
              : "Allgemeine Information, keine Rechtsberatung. Bei Streit oder Sonderfällen wenden Sie sich an eine Anwältin, einen Anwalt oder an Mieterverein bzw. Gewerkschaft."}
          </p>
        </div>
      </div>
    </aside>
  );
}
