/** Zentrale Liste der Werkzeuge und Ratgeber — speist die Seitenleiste (ToolSidebar). */

export type ToolGroup = "arbeit" | "miete" | "gehalt";

export interface SiteLink {
  href: string;
  title: string;
  text: string;
  group: ToolGroup;
}

export const tools: SiteLink[] = [
  { href: "/arbeitsrecht/kuendigungsfrist-rechner", title: "Kündigungsfrist berechnen", text: "Frühestmöglicher Termin nach § 622 BGB", group: "arbeit" },
  { href: "/arbeitsrecht/kuendigungsschreiben-generator", title: "Kündigungsschreiben erstellen", text: "Formal korrektes PDF zum Ausdrucken", group: "arbeit" },
  { href: "/arbeitsrecht/aufhebungsvertrag-generator", title: "Aufhebungsvertrag erstellen", text: "Entwurf für eine einvernehmliche Beendigung", group: "arbeit" },
  { href: "/wohnen/mietkuendigung-rechner", title: "Mietkündigungsfrist berechnen", text: "3-Werktage-Regel nach § 573c BGB", group: "miete" },
  { href: "/wohnen/mietkuendigung-generator", title: "Mietkündigung erstellen", text: "Kündigung Ihrer Wohnung als PDF", group: "miete" },
  { href: "/gewerbe/gewerbemietkuendigungsfrist-rechner", title: "Gewerbemietvertrag Kündigungsfrist Rechner", text: "Quartalsfrist nach § 580a BGB", group: "miete" },
  { href: "/arbeitsrecht/stundenlohn-rechner", title: "Stundenlohn berechnen", text: "Monatsgehalt in Stundenlohn umrechnen", group: "gehalt" },
  { href: "/arbeitsrecht/ueberstunden-rechner", title: "Überstunden berechnen", text: "Vergütung für Überstunden ermitteln", group: "gehalt" },
];

export const guides: SiteLink[] = [
  { href: "/arbeitsrecht/kuendigungsschreiben-muster", title: "Kündigungsschreiben Muster", text: "Was wirklich rein muss", group: "arbeit" },
  { href: "/kuendigung-probezeit", title: "Kündigung in der Probezeit", text: "2 Wochen, jeder Tag möglich", group: "arbeit" },
  { href: "/kuendigung-minijob", title: "Kündigungsfrist beim Minijob", text: "Fristen und Besonderheiten", group: "arbeit" },
  { href: "/fristlose-kuendigung", title: "Fristlose Kündigung als Arbeitnehmer", text: "Wichtiger Grund und 2-Wochen-Frist", group: "arbeit" },
  { href: "/aufhebungsvertrag-muster", title: "Aufhebungsvertrag: Worauf Sie achten sollten", text: "Chancen und Risiken", group: "arbeit" },
  { href: "/wohnen/mietkuendigung-muster", title: "Mietkündigung Muster", text: "Was wirklich rein muss", group: "miete" },
  { href: "/blog", title: "Ratgeber-Blog", text: "Weitere Artikel zu Fristen und Formen", group: "miete" },
];

export const enTools: SiteLink[] = [
  { href: "/en/notice-period-calculator", title: "German Notice Period Calculator", text: "Earliest end date under § 622 BGB", group: "arbeit" },
  { href: "/en/resignation-letter-generator", title: "Resignation Letter Generator", text: "Correctly formatted German letter as PDF", group: "arbeit" },
];

export interface Fact {
  label: string;
  value: string;
}

/** Kurzfakten je Seite ("Auf einen Blick"). Nur gesicherte gesetzliche Eckdaten. */
export const toolFacts: Record<string, Fact[]> = {
  "/arbeitsrecht/kuendigungsfrist-rechner": [
    { label: "Arbeitnehmer", value: "4 Wochen zum 15. oder Monatsende" },
    { label: "Arbeitgeber", value: "4 Wochen bis 7 Monate, je nach Betriebszugehörigkeit" },
    { label: "Probezeit", value: "2 Wochen" },
    { label: "Fristlos", value: "binnen 2 Wochen ab Kenntnis (§ 626 Abs. 2 BGB)" },
  ],
  "/arbeitsrecht/kuendigungsschreiben-generator": [
    { label: "Form", value: "schriftlich mit Originalunterschrift (§ 623 BGB)" },
    { label: "Nicht ausreichend", value: "E-Mail, WhatsApp, Scan" },
    { label: "Wichtig", value: "Zugang beim Arbeitgeber nachweisbar machen" },
  ],
  "/arbeitsrecht/aufhebungsvertrag-generator": [
    { label: "Voraussetzung", value: "Zustimmung beider Seiten" },
    { label: "Risiko", value: "Sperrzeit beim Arbeitslosengeld bis zu 12 Wochen" },
    { label: "Widerruf", value: "kein automatisches Widerrufsrecht" },
  ],
  "/wohnen/mietkuendigung-rechner": [
    { label: "Frist (Mieter)", value: "3 Monate" },
    { label: "Stichtag", value: "Zugang bis zum 3. Werktag des Monats" },
    { label: "Form", value: "schriftlich (§ 568 BGB)" },
    { label: "Rechtsgrundlage", value: "§ 573c Abs. 1 BGB" },
  ],
  "/wohnen/mietkuendigung-generator": [
    { label: "Form", value: "schriftlich (§ 568 BGB)" },
    { label: "Unterschrift", value: "alle Mieter im Vertrag" },
    { label: "Frist (Mieter)", value: "3 Monate, Stichtag 3. Werktag" },
  ],
  "/gewerbe/gewerbemietkuendigungsfrist-rechner": [
    { label: "Rechtsgrundlage", value: "§ 580a Abs. 2 BGB" },
    { label: "Stichtag", value: "3. Werktag des Quartals" },
    { label: "Vorlaufzeit", value: "ca. 6 bis 9 Monate zum Quartalsende" },
    { label: "Vertrag", value: "eigene Fristen gehen vor" },
  ],
  "/arbeitsrecht/stundenlohn-rechner": [
    { label: "Wochen pro Monat", value: "Ø 4,33 (52 ÷ 12)" },
    { label: "Vergleich", value: "gesetzlicher Mindestlohn (brutto)" },
  ],
  "/kuendigung-probezeit": [
    { label: "Frist", value: "2 Wochen (§ 622 Abs. 3 BGB)" },
    { label: "Termin", value: "jeder Kalendertag" },
    { label: "Maximale Dauer", value: "6 Monate" },
  ],
  "/fristlose-kuendigung": [
    { label: "Voraussetzung", value: "wichtiger Grund (§ 626 BGB)" },
    { label: "Frist", value: "binnen 2 Wochen ab Kenntnis" },
  ],
};

export const enToolFacts: Record<string, Fact[]> = {
  "/en/notice-period-calculator": [
    { label: "Employee", value: "4 weeks to the 15th or end of month" },
    { label: "Employer", value: "4 weeks to 7 months, depending on tenure" },
    { label: "Probation", value: "2 weeks" },
    { label: "Immediate", value: "within 2 weeks of learning the reason (§ 626(2) BGB)" },
  ],
  "/en/resignation-letter-generator": [
    { label: "Form", value: "in writing with a wet-ink signature (§ 623 BGB)" },
    { label: "Not sufficient", value: "email, WhatsApp, scan" },
  ],
};
