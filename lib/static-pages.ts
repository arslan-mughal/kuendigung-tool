/**
 * Registry of the public pages whose SEO fields (Meta Title / Meta Description)
 * can be overridden in the admin under /admin/pages.
 *
 * `title` / `description` here are the DEFAULTS. They are used until an admin
 * saves an override (StaticPageSetting row); clearing the override in the admin
 * falls back to them again. To manage a new page: add it here and let its
 * page.tsx export
 *   generateMetadata = () => buildPageMetadata("/its/path", { ...alternates })
 *
 * Pages under /kuendigung/[slug] are NOT listed here; they live in the
 * PageSetting table.
 */

export type StaticPageGroup = "start" | "tools" | "guides" | "english" | "other";

export interface StaticPageDef {
  /** Absolute URL path; "/" is the homepage. Key of the StaticPageSetting row. */
  path: string;
  /** Admin-only label. */
  label: string;
  group: StaticPageGroup;
  /** Default <title>. Undefined = the layout's default title applies. */
  title?: string;
  /** true = the title bypasses the "%s | Seitenname" template. */
  titleAbsolute?: boolean;
  /** Default meta description. Undefined = the layout's description applies. */
  description?: string;
}

export const STATIC_PAGE_GROUPS: ReadonlyArray<{ id: StaticPageGroup; label: string }> = [
  { id: "start", label: "Startseite" },
  { id: "tools", label: "Rechner & Generatoren" },
  { id: "guides", label: "Ratgeber & Muster" },
  { id: "english", label: "Englische Seiten" },
  { id: "other", label: "Sonstiges" },
];

export const STATIC_PAGES: readonly StaticPageDef[] = [
  {
    path: "/",
    label: "Startseite",
    group: "start",
    description:
      "Kündigungsfrist berechnen und Kündigungsschreiben als PDF erstellen: Arbeitsvertrag, Mietwohnung, Gewerbemietvertrag. Kostenlos, mit Rechtsgrundlage.",
  },
  {
    path: "/arbeitsrecht/kuendigungsfrist-rechner",
    label: "Kündigungsfrist berechnen",
    group: "tools",
    title: "Kündigungsfrist berechnen Arbeitnehmer kostenlos",
    description:
      "Kündigungsfrist als Arbeitnehmer kostenlos berechnen: Ihr frühestmöglicher Kündigungstermin nach § 622 BGB — auch Probezeit, Ausbildung, fristlose Kündigung.",
  },
  {
    path: "/arbeitsrecht/kuendigungsschreiben-generator",
    label: "Kündigungsschreiben erstellen",
    group: "tools",
    title: "Kündigungsschreiben erstellen — kostenlose Vorlage als PDF",
    description:
      "Erstellen Sie kostenlos Ihr Kündigungsschreiben als PDF — DIN 5008-Format, inklusive automatisch berechnetem Kündigungstermin. Für Arbeitnehmer, auch fristlos.",
  },
  {
    path: "/arbeitsrecht/aufhebungsvertrag-generator",
    label: "Aufhebungsvertrag erstellen",
    group: "tools",
    title: "Aufhebungsvertrag Muster erstellen — kostenloser Entwurf",
    description:
      "Kostenloser Aufhebungsvertrag-Entwurf als PDF — inklusive Hinweis auf das Sperrzeit-Risiko beim Arbeitslosengeld und fehlendem Widerrufsrecht.",
  },
  {
    path: "/wohnen/mietkuendigung-rechner",
    label: "Mietkündigungsfrist berechnen",
    group: "tools",
    title: "3 Monate Kündigungsfrist Rechner Wohnung – kostenlos",
    description:
      "Kündigungsfrist für Ihre Mietwohnung berechnen: 3-Monats-Frist nach § 573c BGB mit 3-Werktage-Regel exakt ermitteln. Kostenloser Rechner, ohne Anmeldung.",
  },
  {
    path: "/wohnen/mietkuendigung-generator",
    label: "Mietkündigung erstellen",
    group: "tools",
    title: "Mietkündigung erstellen — kostenlose Vorlage als PDF",
    description:
      "Erstellen Sie kostenlos Ihre Mietkündigung als PDF — DIN 5008-Format, inklusive automatisch berechnetem Kündigungstermin nach § 573c BGB.",
  },
  {
    path: "/gewerbe/gewerbemietkuendigungsfrist-rechner",
    label: "Gewerbemietvertrag Kündigungsfrist Rechner",
    group: "tools",
    // Jahr wird beim Build gesetzt und mit jedem Deployment aktualisiert.
    title: `Gewerbemietvertrag Kündigungsfrist Rechner | § 580a BGB (${new Date().getFullYear()})`,
    titleAbsolute: true,
    description:
      "Gewerbemietvertrag Kündigungsfrist Rechner: Kündigungstermin nach § 580a BGB berechnen – mit Quartalsende und 3-Werktage-Regel. Kostenlos, ohne Anmeldung.",
  },
  {
    path: "/gewerbe",
    label: "Gewerbemietvertrag kündigen (Übersicht)",
    group: "guides",
    title: "Gewerbemietvertrag kündigen: Fristen & Muster",
    titleAbsolute: true,
    description:
      "Gewerbemietvertrag kündigen: Quartalsfrist nach § 580a BGB, Stichtage, Form und Klauseln erklärt. Kostenlose Rechner und Muster – ohne Anmeldung.",
  },
  {
    path: "/ueber-uns",
    label: "Über uns",
    group: "other",
    title: "Über uns – kostenlose Kündigungstools im Browser",
    titleAbsolute: true,
    description:
      "Wer hinter den kostenlosen Kündigungstools steht: Methodik nach BGB-Quellen, Datenschutz durch Browser-Verarbeitung und klare Grenzen. 100 % kostenlos.",
  },
  {
    path: "/arbeitsrecht/stundenlohn-rechner",
    label: "Stundenlohn berechnen",
    group: "tools",
    title: "Stundenlohn berechnen — Monatsgehalt umrechnen (kostenlos)",
    description:
      "Kostenloser Stundenlohnrechner: Monatsgehalt in Stundenlohn umrechnen oder umgekehrt — inklusive Mindestlohn-Vergleich.",
  },
  {
    path: "/arbeitsrecht/ueberstunden-rechner",
    label: "Überstunden berechnen",
    group: "tools",
    title: "Überstunden berechnen — Vergütung kostenlos ermitteln",
    description:
      "Kostenloser Überstundenrechner: Vergütung für Überstunden berechnen, inklusive optionalem Zuschlag. Mit Hinweisen zur Rechtslage in Deutschland.",
  },
  {
    path: "/arbeitsrecht/kuendigungsschreiben-muster",
    label: "Kündigungsschreiben Muster",
    group: "guides",
    title: "Kündigungsschreiben Muster — was rein muss (kostenlose Vorlage)",
    description:
      "Kündigungsschreiben Muster für Arbeitnehmer: Aufbau, Pflichtangaben und die Schriftform-Regel, die viele übersehen. Kostenlose Vorlage als PDF.",
  },
  {
    path: "/kuendigung",
    label: "Anbieter kündigen (Übersicht)",
    group: "guides",
    title: "Anbieter kündigen: Adressen, Fristen & Online-Kündigung",
    description:
      "Alle Anbieter auf einen Blick: Kündigungsadressen und Websites für Mobilfunk, Internet und Streaming — mit Fristen und Online-Kündigungsweg auf der jeweiligen Anbieterseite.",
  },
  {
    path: "/kuendigung-probezeit",
    label: "Kündigung in der Probezeit",
    group: "guides",
    title: "Kündigung in der Probezeit — Frist & Ablauf",
    description:
      "Kündigungsfrist in der Probezeit: 2 Wochen, kündbar an jedem Tag. So funktioniert die Kündigung während der Probezeit für Arbeitnehmer.",
  },
  {
    path: "/kuendigung-minijob",
    label: "Kündigungsfrist beim Minijob",
    group: "guides",
    title: "Kündigungsfrist Minijob — gilt eine andere Regel?",
    description:
      "Kündigungsfrist beim Minijob: Es gelten grundsätzlich dieselben Regeln wie bei regulärer Beschäftigung — kein Sonderrecht wegen der Geringfügigkeit.",
  },
  {
    path: "/fristlose-kuendigung",
    label: "Fristlose Kündigung als Arbeitnehmer",
    group: "guides",
    title: "Fristlose Kündigung — wichtiger Grund & 2-Wochen-Frist",
    description:
      "Fristlose Kündigung als Arbeitnehmer: Was als wichtiger Grund zählt, welche Frist Sie einhalten müssen und welche Risiken bestehen.",
  },
  {
    path: "/aufhebungsvertrag-muster",
    label: "Aufhebungsvertrag Muster",
    group: "guides",
    title: "Aufhebungsvertrag Muster — Sperrzeit-Risiko erklärt",
    description:
      "Aufhebungsvertrag Muster: wann er sinnvoll ist, wie hoch das Sperrzeit-Risiko beim Arbeitslosengeld ist, und ob ein Widerruf möglich ist.",
  },
  {
    path: "/wohnen/mietkuendigung-muster",
    label: "Mietkündigung Muster",
    group: "guides",
    title: "Mietkündigung Muster — was rein muss (kostenlose Vorlage)",
    description:
      "Mietkündigung Muster für Mieter: Aufbau, Schriftform-Pflicht und die 3-Werktage-Regel, die über Ihren Kündigungstermin entscheidet.",
  },
  {
    path: "/blog",
    label: "Ratgeber-Blog (Übersicht)",
    group: "guides",
    title: "Ratgeber-Blog",
    description:
      "Weitere Artikel rund um Kündigung, Kündigungsfrist und Aufhebungsvertrag.",
  },
  {
    path: "/en",
    label: "English: Startseite",
    group: "english",
    title: "Resign from a German job, correctly — free tools",
    description:
      "Free tools for ending a German employment contract: calculate your legal notice period and generate a correctly formatted resignation letter — in English, for German law.",
  },
  {
    path: "/en/notice-period-calculator",
    label: "English: Notice Period Calculator",
    group: "english",
    title: "German Notice Period Calculator (§ 622 BGB) — free",
    description:
      "Free calculator for your legal notice period under German employment law (§ 622 BGB) — covers probation, apprenticeships, and immediate termination too.",
  },
  {
    path: "/en/resignation-letter-generator",
    label: "English: Resignation Letter Generator",
    group: "english",
    title: "German Resignation Letter Generator — free PDF",
    description:
      "Generate a correctly formatted German resignation letter as a PDF — free, with an English form to guide you through it.",
  },
  {
    path: "/kontakt",
    label: "Kontakt",
    group: "other",
    title: "Kontakt",
    description:
      "Fragen oder Feedback? Schreiben Sie uns.",
  },
  {
    path: "/impressum",
    label: "Impressum",
    group: "other",
    title: "Impressum",
  },
  {
    path: "/datenschutz",
    label: "Datenschutzerklärung",
    group: "other",
    title: "Datenschutzerklärung",
  },
];

const BY_PATH: ReadonlyMap<string, StaticPageDef> = new Map(
  STATIC_PAGES.map((page) => [page.path, page]),
);

export function getStaticPageDef(path: string): StaticPageDef | undefined {
  return BY_PATH.get(path);
}
