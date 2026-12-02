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
    title: "Aufhebungsvertrag erstellen 2026 – Entwurf kostenlos",
    description:
      "Aufhebungsvertrag als Entwurf erstellen: kostenlos online, ohne Anmeldung, PDF sofort. Inklusive Hinweis auf Sperrzeit-Risiko und fehlendes Widerrufsrecht.",
  },
  {
    path: "/wohnen/mietkuendigung-rechner",
    label: "Mietkündigungsfrist berechnen",
    group: "tools",
    title: "Kündigungsfrist Mietwohnung berechnen – 3 Monate & Stichtag",
    description:
      "Gesetzliche Kündigungsfrist der Mietwohnung berechnen: 3 Monate für Mieter nach § 573c BGB, 3-Werktage-Regel und Vermieter-Staffel. Kostenlos, ohne Anmeldung.",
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
    title: "Stundenlohn berechnen 2026 – kostenlos, ohne Anmeldung",
    description:
      "Monatsgehalt in Stundenlohn umrechnen oder umgekehrt – inklusive Mindestlohn-Vergleich für 2026. Kostenlos, ohne Anmeldung, Ergebnis sofort im Browser.",
  },
  {
    path: "/arbeitsrecht/ueberstunden-rechner",
    label: "Überstunden auszahlen lassen",
    group: "tools",
    title: "Überstunden auszahlen lassen 2026 – Rechner & Vergütung",
    description:
      "Überstunden auszahlen Rechner: Brutto-Vergütung berechnen, optional mit Zuschlag. Kostenlos, ohne Anmeldung, Ergebnis sofort.",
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
    title: "Kündigungsfrist Minijob 2026 – was wirklich gilt",
    description:
      "Kündigungsfrist beim Minijob: Welche Fristen wirklich gelten und ob es Sonderregeln gibt. Ratgeber 2026 für geringfügig Beschäftigte – kostenlos erklärt.",
  },
  {
    path: "/fristlose-kuendigung",
    label: "Fristlose Kündigung als Arbeitnehmer",
    group: "guides",
    title: "Fristlose Kündigung 2026 – wichtiger Grund & Frist",
    description:
      "Fristlose Kündigung als Arbeitnehmer, Arbeitgeber oder Mieter: wichtiger Grund, 2-Wochen-Frist und Gründe nach §§ 626, 543 BGB erklärt. Kostenloser Ratgeber.",
  },
  {
    path: "/aufhebungsvertrag-muster",
    label: "Aufhebungsvertrag Muster",
    group: "guides",
    title: "Aufhebungsvertrag Muster 2026 – Abfindung & Sperrzeit",
    description:
      "Aufhebungsvertrag Muster für Arbeitnehmer: Inhalte, Abfindung, Arbeitslosengeld und Sperrzeit-Risiko erklärt. Mit Checkliste und kostenlosem Entwurf.",
  },
  {
    path: "/wohnen/mietkuendigung-muster",
    label: "Mietkündigung Muster",
    group: "guides",
    title: "Mietkündigung Muster 2026 – Vorlage kostenlos",
    description:
      "Mietkündigung Muster: Aufbau, Schriftform und die 3-Werktage-Regel nach §§ 568/573c BGB. Kostenlose Vorlage als PDF – ohne Anmeldung, sofort nutzbar.",
  },
  {
    path: "/arbeitsrecht/abfindungsrechner",
    label: "Abfindungsrechner",
    group: "tools",
    title: "Abfindungsrechner 2026 – Abfindung brutto berechnen",
    description:
      "Abfindung berechnen: Faustformel 0,5 Monatsgehälter je Beschäftigungsjahr, Faktor-Vergleich und Hinweise zu Steuer und Arbeitslosengeld. Kostenlos, ohne Anmeldung.",
  },
  {
    path: "/arbeitsrecht/elternzeitrechner",
    label: "Elternzeitrechner",
    group: "tools",
    title: "Elternzeitrechner 2026 – Beginn, Ende & Antragsfrist",
    description:
      "Elternzeit berechnen: Enddatum, Antragsfrist von 7 oder 13 Wochen, Restanspruch und 24-Monats-Grenze nach dem 3. Geburtstag. Kostenlos, ohne Anmeldung.",
  },
  {
    path: "/arbeitsrecht/resturlaubsrechner",
    label: "Resturlaubsrechner",
    group: "tools",
    title: "Resturlaubsrechner 2026 – Urlaubsanspruch berechnen",
    description:
      "Resturlaub berechnen: Teilurlaub nach § 5 BUrlG, Wartezeit, genommene Tage und Vorarbeitgeber berücksichtigen. Kostenloser Rechner, ohne Anmeldung.",
  },
  {
    path: "/arbeitsrecht/urlaubsabgeltung-rechner",
    label: "Urlaubsabgeltung Rechner",
    group: "tools",
    title: "Urlaubsabgeltung Rechner 2026 – Resturlaub auszahlen",
    description:
      "Urlaubsabgeltung berechnen: offene Urlaubstage mit dem Durchschnittsverdienst der letzten 13 Wochen in einen Bruttobetrag umrechnen. Kostenlos, ohne Anmeldung.",
  },
  {
    path: "/fitnessstudio-kuendigen",
    label: "Fitnessstudio kündigen",
    group: "guides",
    title: "Fitnessstudio kündigen 2026 – Vorlage & Fristen",
    description:
      "Fitnessstudio kündigen: Vertragslaufzeit, Verlängerung, Kündigungsbutton, Krankheit und Umzug richtig einordnen. Mit kostenloser Vorlage und Checkliste.",
  },
  {
    path: "/handyvertrag-kuendigen",
    label: "Handyvertrag kündigen",
    group: "guides",
    title: "Handyvertrag kündigen 2026 – Fristen & Vorlage",
    description:
      "Handyvertrag kündigen: Mindestlaufzeit, Verlängerung, Preiserhöhung, Umzug, Rufnummernmitnahme und Gerätevertrag. Mit Vorlage für Telekom, o2 und andere Anbieter.",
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
