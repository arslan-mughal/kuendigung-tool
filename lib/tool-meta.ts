import type { ToolGroup } from "@/lib/tools";

/**
 * Seitenspezifische Metadaten für das gemeinsame Seitengerüst (PageShell):
 * Art der Seite, Themenfarbe und die Rechtsquellen, die unter dem Inhalt als
 * "Rechtsgrundlagen & Quellen" erscheinen (E-E-A-T).
 *
 * Es stehen nur Links auf amtliche Gesetzestexte (gesetze-im-internet.de) drin.
 */

export type ToolKind = "rechner" | "generator" | "ratgeber";

export interface SourceLink {
  label: string;
  url: string;
}

export interface ToolMeta {
  kind: ToolKind;
  group: ToolGroup;
  /** Kurzer Hinweis zum Rechtsstand, z. B. "§ 622 BGB". */
  basis?: string;
  sources: SourceLink[];
}

const G = "https://www.gesetze-im-internet.de";

const bgb = (para: string, label?: string): SourceLink => ({
  label: label ?? `§ ${para} BGB`,
  url: `${G}/bgb/__${para}.html`,
});

export const sourceLinks = {
  bgb622: bgb("622", "§ 622 BGB – Kündigungsfristen bei Arbeitsverhältnissen"),
  bgb623: bgb("623", "§ 623 BGB – Schriftform der Kündigung"),
  bgb626: bgb("626", "§ 626 BGB – Fristlose Kündigung aus wichtigem Grund"),
  bgb568: bgb("568", "§ 568 BGB – Form der Kündigung (Miete)"),
  bgb573c: bgb("573c", "§ 573c BGB – Fristen der ordentlichen Kündigung (Wohnraum)"),
  bgb580a: bgb("580a", "§ 580a BGB – Kündigungsfristen (Gewerbe- und andere Räume)"),
  bgb578: bgb("578", "§ 578 BGB – Mietverhältnisse über Räume (Geschäftsräume)"),
  bgb612: bgb("612", "§ 612 BGB – Vergütung"),
  milog: { label: "Mindestlohngesetz (MiLoG)", url: `${G}/milog/` },
  arbzg: { label: "Arbeitszeitgesetz (ArbZG)", url: `${G}/arbzg/` },
  bbig22: { label: "§ 22 BBiG – Kündigung des Berufsausbildungsverhältnisses", url: `${G}/bbig_2005/__22.html` },
  sgb3159: { label: "§ 159 SGB III – Ruhen bei Sperrzeit", url: `${G}/sgb_3/__159.html` },
  sgb48: { label: "§ 8 SGB IV – Geringfügige Beschäftigung", url: `${G}/sgb_4/__8.html` },
} satisfies Record<string, SourceLink>;

const s = sourceLinks;

export const toolMeta: Record<string, ToolMeta> = {
  "/arbeitsrecht/kuendigungsfrist-rechner": {
    kind: "rechner",
    group: "arbeit",
    basis: "§ 622 BGB",
    sources: [s.bgb622, s.bgb626, s.bbig22],
  },
  "/arbeitsrecht/kuendigungsschreiben-generator": {
    kind: "generator",
    group: "arbeit",
    basis: "§ 623 BGB",
    sources: [s.bgb623, s.bgb622],
  },
  "/arbeitsrecht/aufhebungsvertrag-generator": {
    kind: "generator",
    group: "arbeit",
    basis: "§ 623 BGB",
    sources: [s.bgb623, s.sgb3159],
  },
  "/wohnen/mietkuendigung-rechner": {
    kind: "rechner",
    group: "miete",
    basis: "§ 573c BGB",
    sources: [s.bgb573c, s.bgb568],
  },
  "/wohnen/mietkuendigung-generator": {
    kind: "generator",
    group: "miete",
    basis: "§ 568 BGB",
    sources: [s.bgb568, s.bgb573c],
  },
  "/gewerbe/gewerbemietkuendigungsfrist-rechner": {
    kind: "rechner",
    group: "miete",
    basis: "§ 580a BGB",
    sources: [s.bgb580a, s.bgb578],
  },
  "/arbeitsrecht/stundenlohn-rechner": {
    kind: "rechner",
    group: "gehalt",
    basis: "MiLoG",
    sources: [s.milog],
  },
  "/arbeitsrecht/ueberstunden-rechner": {
    kind: "rechner",
    group: "gehalt",
    basis: "§ 612 BGB",
    sources: [s.bgb612, s.arbzg],
  },
  "/arbeitsrecht/kuendigungsschreiben-muster": {
    kind: "ratgeber",
    group: "arbeit",
    basis: "§ 623 BGB",
    sources: [s.bgb623, s.bgb622],
  },
  "/kuendigung-probezeit": {
    kind: "ratgeber",
    group: "arbeit",
    basis: "§ 622 Abs. 3 BGB",
    sources: [s.bgb622],
  },
  "/kuendigung-minijob": {
    kind: "ratgeber",
    group: "arbeit",
    basis: "§ 622 BGB",
    sources: [s.bgb622, s.sgb48],
  },
  "/fristlose-kuendigung": {
    kind: "ratgeber",
    group: "arbeit",
    basis: "§ 626 BGB",
    sources: [s.bgb626],
  },
  "/aufhebungsvertrag-muster": {
    kind: "ratgeber",
    group: "arbeit",
    basis: "§ 623 BGB",
    sources: [s.bgb623, s.sgb3159],
  },
  "/wohnen/mietkuendigung-muster": {
    kind: "ratgeber",
    group: "miete",
    basis: "§ 568 BGB",
    sources: [s.bgb568, s.bgb573c],
  },
  "/en/notice-period-calculator": {
    kind: "rechner",
    group: "arbeit",
    basis: "§ 622 BGB",
    sources: [
      { label: "German Civil Code, English translation – § 622 (gesetze-im-internet.de)", url: `${G}/englisch_bgb/` },
      s.bgb626,
    ],
  },
  "/en/resignation-letter-generator": {
    kind: "generator",
    group: "arbeit",
    basis: "§ 623 BGB",
    sources: [
      { label: "German Civil Code, English translation (gesetze-im-internet.de)", url: `${G}/englisch_bgb/` },
    ],
  },
};

export function getToolMeta(path: string | undefined): ToolMeta | undefined {
  return path ? toolMeta[path] : undefined;
}

export interface TopicStyle {
  label: string;
  labelEn: string;
  /** Anker auf der Startseite. */
  anchor: string;
  /** Hero-Hintergrund (Verlauf). */
  hero: string;
  /** Linke Akzentlinie / Balken. */
  bar: string;
  /** Kleines Etikett (Text + Hintergrund, AA). */
  badge: string;
  /** Icon-Kachel. */
  icon: string;
  /** Hintergrund der Werkzeug-Bühne. */
  stage: string;
  /** Rahmenfarbe. */
  border: string;
  /** Link-Farbe. */
  link: string;
  /** Hover-Rahmen für Karten. */
  hover: string;
  /** Primärer Button. */
  button: string;
  /** Ergebnisfläche. */
  result: string;
  /** Kennzahl im Ergebnis. */
  resultValue: string;
  /** Aktive Auswahl-Karte. */
  choice: string;
}

/** Eine Palette für alle Themengruppen (globals.css). Bereiche unterscheiden sich durch Icon und Label, nicht durch Farbe.
 *  Alle Text/Hintergrund-Paare >= 4.5:1. */
const accentStyle = {
  hero: "bg-accent-50",
  bar: "bg-accent-600",
  badge: "bg-accent-700 text-white",
  icon: "bg-accent-100 text-accent-800",
  stage: "bg-accent-50/70 border-accent-200",
  border: "border-accent-200",
  link: "text-accent-800 hover:text-accent-900",
  hover: "hover:border-accent-600",
  button: "bg-accent-700 hover:bg-accent-800 text-white",
  result: "border-accent-200 bg-gradient-to-br from-accent-50 to-white",
  resultValue: "text-accent-900",
  choice: "peer-checked:border-accent-600 peer-checked:bg-accent-50 peer-checked:text-accent-900",
} satisfies Omit<TopicStyle, "label" | "labelEn" | "anchor">;

export const topicStyles: Record<ToolGroup, TopicStyle> = {
  arbeit: { label: "Arbeitsrecht", labelEn: "Employment law", anchor: "/#arbeitsvertrag", ...accentStyle },
  miete: { label: "Mietrecht", labelEn: "Tenancy law", anchor: "/#wohnen", ...accentStyle },
  gehalt: { label: "Gehalt", labelEn: "Salary", anchor: "/#gehalt", ...accentStyle },
};

export const kindLabels: Record<ToolKind, { de: string; en: string }> = {
  rechner: { de: "Rechner", en: "Calculator" },
  generator: { de: "Generator", en: "Generator" },
  ratgeber: { de: "Ratgeber", en: "Guide" },
};

export const kindSteps: Record<ToolKind, { de: string[]; en: string[] } | undefined> = {
  rechner: {
    de: ["Angaben eintragen", "Ergebnis sofort sehen", "Nächsten Schritt wählen"],
    en: ["Enter your details", "See the result instantly", "Pick the next step"],
  },
  generator: {
    de: ["Formular ausfüllen", "Vorschau prüfen", "PDF laden & unterschreiben"],
    en: ["Fill in the form", "Check the preview", "Download, print & sign"],
  },
  ratgeber: undefined,
};
