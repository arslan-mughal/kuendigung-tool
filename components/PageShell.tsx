import Link from "next/link";
import type { ReactNode } from "react";
import ToolSidebar from "@/components/ToolSidebar";
import SourcesBox from "@/components/tool/SourcesBox";
import StickyToolCta, { TOOL_ANCHOR_ID } from "@/components/StickyToolCta";
import ReadingProgress from "@/components/ReadingProgress";
import { CheckIcon, LockIcon, ScaleIcon, ClockIcon } from "@/components/icons";
import { editorial } from "@/lib/editorial";
import { serializeJsonLd } from "@/lib/json-ld";
import { siteConfig } from "@/lib/site-config";
import { getToolMeta, kindLabels, kindSteps, topicStyles } from "@/lib/tool-meta";

interface Props {
  title: ReactNode;
  lead?: ReactNode;
  eyebrow?: string;
  /**
   * Pfad der Seite (z. B. "/arbeitsrecht/kuendigungsfrist-rechner"). Schaltet Themenfarbe,
   * Brotkrumen, Vertrauens-Chips, Quellenbox und die Standard-Seitenleiste frei.
   */
  path?: string;
  /** Rechte Spalte (ab lg, klebt beim Scrollen). Standard bei `path`: Kurzfakten + weitere Werkzeuge. */
  aside?: ReactNode;
  /** Werkzeug (Formular/Rechner) in der "Bühne" unter dem Kopfbereich. */
  tool?: ReactNode;
  /**
   * Inhalt über die volle Containerbreite (z. B. Verzeichnisse mit
   * Kartenraster), statt der schmalen Lesespalte (max-w-3xl). Die
   * Lesespalte bleibt der Standard: Lange Fließtext-Zeilen über die
   * volle Breite wären schlechter lesbar.
   */
  contentWide?: boolean;
  /**
   * "wide": Werkzeug über die volle Breite (Formular mit Vorschau).
   * "column": Werkzeug in der Inhaltsspalte neben der Seitenleiste (Rechner).
   */
  toolLayout?: "wide" | "column";
  children?: ReactNode;
  /**
   * Reserviert für eine künftige Monetarisierung (derzeit inaktiv).
   * Wird aus Kompatibilität mit bestehenden Seiten weiter akzeptiert,
   * rendert aber keine Werbung.
   */
  adScope?: "tools" | "blog" | "none";
  /** Zeigt die Rechtsquellen-Box (Standard: an, wenn für `path` Quellen hinterlegt sind). */
  showSources?: boolean;
  /** Schmaler Lesefortschritt-Balken oben am Viewport (für lange Artikel). */
  readingProgress?: boolean;
}

function formatReviewed(iso: string, lang: "de" | "en"): string | null {
  const d = new Date(`${iso}T12:00:00`);
  if (Number.isNaN(d.getTime())) return null;
  return d.toLocaleDateString(lang === "en" ? "en-GB" : "de-DE", { day: "2-digit", month: "long", year: "numeric" });
}

/**
 * Gemeinsames Seitengerüst für Rechner, Generatoren, Ratgeber und Blog.
 * Kopfbereich in Themenfarbe, Werkzeug-Bühne, Inhalt links, Kurzinfos rechts.
 */
export default function PageShell({
  title,
  lead,
  eyebrow,
  path,
  aside,
  tool,
  toolLayout = "wide",
  contentWide = false,
  children,
  adScope = "tools",
  showSources,
  readingProgress = false,
}: Props) {
  void adScope; // reserviert, siehe Props-Doku
  const meta = getToolMeta(path);
  const lang: "de" | "en" = path?.startsWith("/en/") ? "en" : "de";
  const en = lang === "en";
  const topic = meta ? topicStyles[meta.group] : undefined;
  const steps = meta ? kindSteps[meta.kind]?.[lang] : undefined;
  const reviewed = editorial.lastReviewed ? formatReviewed(editorial.lastReviewed, lang) : null;
  const sidebar = aside ?? (path && meta ? <ToolSidebar current={path} lang={lang} /> : undefined);
  const sourcesOn = (showSources ?? true) && !!meta && meta.sources.length > 0;
  const titleText = typeof title === "string" ? title : undefined;

  const breadcrumbLd =
    path && titleText
      ? {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: en ? "Home" : "Startseite", item: `${siteConfig.url}${en ? "/en" : "/"}` },
            { "@type": "ListItem", position: 2, name: titleText, item: `${siteConfig.url}${path}` },
          ],
        }
      : null;

  // Mit Themenfarbe (Werkzeugseiten) steht das Werkzeug auf einer getönten Bühne; sonst (Blog-Übersicht) ohne Rahmen.
  // Die Anker-ID "werkzeug" ist das Ziel der mobilen Sticky-CTA-Leiste.
  const toolBlock = tool ? (
    <div id={TOOL_ANCHOR_ID} className={`scroll-mt-24 ${topic ? `rounded-3xl border p-3 sm:p-5 lg:p-6 ${topic.stage}` : ""}`}>
      {tool}
    </div>
  ) : null;

  const ctaLabel = meta
    ? en
      ? `To the ${kindLabels[meta.kind].en.toLowerCase()}`
      : `Zum ${kindLabels[meta.kind].de}`
    : en
      ? "To the tool"
      : "Zum Werkzeug";

  const content = (
    <>
      {children}
      {sourcesOn && meta && <SourcesBox meta={meta} lang={lang} reviewed={reviewed} />}
    </>
  );

  return (
    <div>
      {readingProgress && <ReadingProgress />}
      {breadcrumbLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(breadcrumbLd) }} />
      )}

      {/* ------------------------------ Kopfbereich ------------------------------ */}
      <div className={`border-b border-ink-200 ${topic ? topic.hero : "bg-gradient-to-br from-paper-dark to-paper"}`}>
        <div className="mx-auto max-w-6xl px-4 pb-8 pt-6 lg:pb-12 lg:pt-8">
          {path && meta && topic && (
            <nav aria-label={en ? "Breadcrumb" : "Brotkrumen"} className="mb-5">
              <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-sm text-ink-600">
                <li>
                  <Link href={en ? "/en" : "/"} className="hover:text-ink-900 hover:underline">
                    {en ? "Home" : "Start"}
                  </Link>
                </li>
                <li aria-hidden="true">›</li>
                <li>
                  {en ? (
                    <span>{topic.labelEn}</span>
                  ) : (
                    <Link href={topic.anchor} className="hover:text-ink-900 hover:underline">
                      {topic.label}
                    </Link>
                  )}
                </li>
                <li aria-hidden="true">›</li>
                <li aria-current="page" className="font-medium text-ink-900">
                  {titleText ?? (en ? "Current page" : "Aktuelle Seite")}
                </li>
              </ol>
            </nav>
          )}

          <div className="max-w-3xl">
            {meta && topic ? (
              <p className="mb-3 flex flex-wrap items-center gap-2">
                <span className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wide ${topic.badge}`}>
                  {kindLabels[meta.kind][lang]}
                </span>
                <span className="text-sm font-semibold text-ink-700">{en ? topic.labelEn : topic.label}</span>
              </p>
            ) : (
              eyebrow && <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-accent-800">{eyebrow}</p>
            )}

            <h1 className="font-serif text-3xl font-bold leading-tight text-ink-900 text-balance sm:text-4xl lg:text-[2.6rem]">
              {title}
            </h1>
            {lead && <div className="mt-4 text-lg leading-relaxed text-ink-700">{lead}</div>}

            {meta && (
              <ul
                aria-label={en ? "Why you can rely on this page" : "Darauf können Sie sich verlassen"}
                className="no-scrollbar -mx-4 mt-6 flex gap-2 overflow-x-auto px-4 pb-0.5 text-sm text-ink-800 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 sm:pb-0"
              >
                <li className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-accent-200 bg-white px-3 py-1.5">
                  <CheckIcon size={14} className="text-accent-700" />
                  {en ? "Free, no sign-up" : "Kostenlos, ohne Anmeldung"}
                </li>
                {meta.kind !== "ratgeber" && (
                  <li className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-accent-200 bg-white px-3 py-1.5">
                    <LockIcon size={14} className="text-accent-700" />
                    {en ? "Data stays in your browser" : "Eingaben bleiben im Browser"}
                  </li>
                )}
                {meta.basis && (
                  <li className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-accent-200 bg-white px-3 py-1.5">
                    <ScaleIcon size={14} className="text-accent-700" />
                    {en ? "Based on" : "Grundlage:"} {meta.basis}
                  </li>
                )}
                {reviewed && (
                  <li className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-accent-200 bg-white px-3 py-1.5">
                    <ClockIcon size={14} className="text-accent-700" />
                    {en ? "Checked" : "Geprüft"}: {reviewed}
                  </li>
                )}
              </ul>
            )}
          </div>

          {steps && topic && (
            <ol
              aria-label={en ? "How it works" : "So funktioniert es"}
              className="mt-7 grid max-w-3xl gap-2.5 sm:grid-cols-3"
            >
              {steps.map((label, i) => (
                <li key={label} className="flex items-center gap-3 rounded-xl border border-accent-200 bg-white px-3.5 py-2.5">
                  <span
                    aria-hidden="true"
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-sm font-bold ${topic.badge}`}
                  >
                    {i + 1}
                  </span>
                  <span className="text-sm font-semibold leading-snug text-ink-900">{label}</span>
                </li>
              ))}
            </ol>
          )}
        </div>
      </div>

      {/* -------------------------------- Inhalt -------------------------------- */}
      <div className="mx-auto max-w-6xl px-4 py-8 lg:py-12">
        {toolBlock && toolLayout === "wide" && (
          <div className="mb-10 lg:mb-12">{toolBlock}</div>
        )}

        {!children && !sidebar && !(toolBlock && toolLayout === "column") ? null : sidebar ? (
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_21rem] lg:gap-12">
            <div className="min-w-0">
              {toolBlock && toolLayout === "column" && <div className="mb-6">{toolBlock}</div>}
              {content}
            </div>
            <aside className="space-y-5 lg:sticky lg:top-6 lg:max-h-[calc(100vh-3rem)] lg:overflow-y-auto lg:pr-1">
              {sidebar}
            </aside>
          </div>
        ) : contentWide ? (
          <div className="min-w-0">
            {toolBlock && toolLayout === "column" && <div className="mb-6">{toolBlock}</div>}
            {content}
          </div>
        ) : (
          <div className="max-w-3xl">
            {toolBlock && toolLayout === "column" && <div className="mb-6">{toolBlock}</div>}
            {content}
          </div>
        )}
      </div>

      {/* Mobile Sticky-CTA: springt zurück zum Werkzeug, sobald es aus dem Blickfeld scrollt.
          Nur auf echten Werkzeugseiten (mit path/meta), nicht z. B. auf der Blog-Übersicht. */}
      {toolBlock && path && meta && (
        <StickyToolCta
          label={ctaLabel}
          sub={en ? "Free · no sign-up" : "Kostenlos · ohne Anmeldung"}
        />
      )}
    </div>
  );
}
