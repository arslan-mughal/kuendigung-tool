/** Zentrale Liste der Werkzeuge und Ratgeber — speist die Seitenleiste (ToolSidebar). */

export type ToolGroup = "arbeit" | "miete" | "gehalt" | "vertraege";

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
  { href: "/arbeitsrecht/abfindungsrechner", title: "Abfindungsrechner", text: "Brutto-Abfindung mit Faktor vergleichen", group: "arbeit" },
  { href: "/arbeitsrecht/elternzeitrechner", title: "Elternzeitrechner", text: "Beginn, Ende und Antragsfrist planen", group: "arbeit" },
  { href: "/arbeitsrecht/resturlaubsrechner", title: "Resturlaubsrechner", text: "Verbleibenden Urlaubsanspruch berechnen", group: "arbeit" },
  { href: "/wohnen/mietkuendigung-rechner", title: "Mietkündigungsfrist berechnen", text: "3-Werktage-Regel nach § 573c BGB", group: "miete" },
  { href: "/wohnen/mietkuendigung-generator", title: "Mietkündigung erstellen", text: "Kündigung Ihrer Wohnung als PDF", group: "miete" },
  { href: "/gewerbe/gewerbemietkuendigungsfrist-rechner", title: "Gewerbemietvertrag Kündigungsfrist Rechner", text: "Quartalsfrist nach § 580a BGB", group: "miete" },
  { href: "/arbeitsrecht/stundenlohn-rechner", title: "Stundenlohn berechnen", text: "Monatsgehalt in Stundenlohn umrechnen", group: "gehalt" },
  { href: "/arbeitsrecht/ueberstunden-rechner", title: "Überstunden auszahlen lassen", text: "Rechner für Vergütung und Zuschlag", group: "gehalt" },
  { href: "/arbeitsrecht/urlaubsabgeltung-rechner", title: "Urlaubsabgeltung Rechner", text: "Offene Urlaubstage in Brutto umrechnen", group: "gehalt" },
];

export const guides: SiteLink[] = [
  { href: "/arbeitsrecht/kuendigungsschreiben-muster", title: "Kündigungsschreiben Muster", text: "Was wirklich rein muss", group: "arbeit" },
  { href: "/kuendigung-probezeit", title: "Kündigung in der Probezeit", text: "2 Wochen, jeder Tag möglich", group: "arbeit" },
  { href: "/kuendigung-minijob", title: "Kündigungsfrist beim Minijob", text: "Fristen und Besonderheiten", group: "arbeit" },
  { href: "/fristlose-kuendigung", title: "Fristlose Kündigung als Arbeitnehmer", text: "Wichtiger Grund und 2-Wochen-Frist", group: "arbeit" },
  { href: "/aufhebungsvertrag-muster", title: "Aufhebungsvertrag Muster", text: "Abfindung, Arbeitslosengeld und Checkliste", group: "arbeit" },
  { href: "/wohnen/mietkuendigung-muster", title: "Mietkündigung Muster", text: "Was wirklich rein muss", group: "miete" },
  { href: "/fitnessstudio-kuendigen", title: "Fitnessstudio kündigen", text: "Fristen, Vorlage und Sonderfälle", group: "vertraege" },
  { href: "/handyvertrag-kuendigen", title: "Handyvertrag kündigen", text: "Mindestlaufzeit, Vorlage und Anbieterwechsel", group: "vertraege" },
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
  "/arbeitsrecht/abfindungsrechner": [
    { label: "Faustformel", value: "0,5 Monatsgehälter je Beschäftigungsjahr" },
    { label: "Ergebnis", value: "brutto, kein automatischer Anspruch" },
    { label: "§ 1a KSchG", value: "> 6 Monate zählen als volles Jahr" },
  ],
  "/arbeitsrecht/elternzeitrechner": [
    { label: "Anspruch", value: "bis zu 36 Monate je Kind und Elternteil" },
    { label: "Nach 3. Geburtstag", value: "höchstens 24 Monate übertragbar" },
    { label: "Antragsfrist", value: "7 bzw. 13 Wochen vor Beginn" },
  ],
  "/arbeitsrecht/resturlaubsrechner": [
    { label: "Teilurlaub", value: "1/12 je vollem Beschäftigungsmonat" },
    { label: "Wartezeit", value: "6 Monate (§ 4 BUrlG)" },
    { label: "Rundung", value: "ab 0,5 Tagen auf volle Tage" },
  ],
  "/arbeitsrecht/urlaubsabgeltung-rechner": [
    { label: "Grundlage", value: "Durchschnittsverdienst der letzten 13 Wochen" },
    { label: "Ergebnis", value: "brutto vor Steuer und Sozialabgaben" },
    { label: "Voraussetzung", value: "Urlaub kann wegen Beendigung nicht genommen werden" },
  ],
  "/aufhebungsvertrag-muster": [
    { label: "Form", value: "schriftlich mit Originalunterschriften (§ 623 BGB)" },
    { label: "Arbeitslosengeld", value: "Sperrzeit bis zu 12 Wochen möglich" },
    { label: "Abfindung", value: "kein automatischer Anspruch" },
  ],
  "/kuendigung-minijob": [
    { label: "Grundfrist", value: "4 Wochen zum 15. oder Monatsende" },
    { label: "Probezeit", value: "2 Wochen, wenn vereinbart" },
    { label: "Form", value: "schriftlich (§ 623 BGB)" },
  ],
  "/fitnessstudio-kuendigen": [
    { label: "Frist", value: "Vertrag und AGB entscheiden" },
    { label: "Online-Vertrag", value: "Kündigungsbutton nach § 312k BGB prüfen" },
    { label: "Wichtig", value: "Zugang und Endtermin bestätigen lassen" },
  ],
  "/handyvertrag-kuendigen": [
    { label: "Mindestlaufzeit", value: "höchstens 24 Monate (§ 56 TKG)" },
    { label: "Nach Verlängerung", value: "jederzeit mit 1 Monat kündbar" },
    { label: "Nummer", value: "Portierung endet den Altvertrag nicht" },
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
