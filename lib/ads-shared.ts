/**
 * Browser-safe ad definitions (no database, no next/cache). Client components
 * must import from here, never from "@/lib/ads", which pulls in Prisma.
 */

export const ADS_CONFIG_TAG = "ads-config";

export const PUBLISHER_ID_RE = /^ca-pub-\d{10,20}$/;
export const SLOT_ID_RE = /^\d{6,20}$/;

export const AD_FORMATS = ["auto", "horizontal", "rectangle", "vertical"] as const;
export type AdFormat = (typeof AD_FORMATS)[number];

export const AD_FORMAT_LABEL: Record<AdFormat, string> = {
  auto: "Automatisch (responsiv)",
  horizontal: "Querformat / Banner",
  rectangle: "Rechteck",
  vertical: "Hochformat / Skyscraper",
};

export type AdScope = "home" | "tools" | "blog";

export const AD_SCOPES: Array<{ id: AdScope; label: string; description: string }> = [
  { id: "home", label: "Startseite", description: "Die Landingpage mit allen Rechnern und Ratgebern." },
  { id: "tools", label: "Tool- & Ratgeberseiten", description: "Rechner, Generatoren, Muster und Ratgeber-Seiten." },
  { id: "blog", label: "Blog", description: "Blog-Übersicht und einzelne Beiträge." },
];

export interface AdPlacementDef {
  key: string;
  scope: AdScope;
  label: string;
  description: string;
  /** Where in the schematic page it sits. */
  area: "top" | "middle" | "sidebar" | "bottom";
  recommendedFormat: AdFormat;
}

export const AD_PLACEMENTS = [
  { key: "home-hero-below", scope: "home", area: "top", label: "Unter dem Hero", description: "Direkt unter dem Einstiegsbereich, vor den Rubriken.", recommendedFormat: "horizontal" },
  { key: "home-mid", scope: "home", area: "middle", label: "Zwischen den Rubriken", description: "Zwischen Arbeitsvertrag und Gehalt, mitten im Inhalt.", recommendedFormat: "auto" },
  { key: "home-bottom", scope: "home", area: "bottom", label: "Vor dem Abschluss", description: "Nach den FAQ, vor dem Aufruf zum Handeln.", recommendedFormat: "horizontal" },
  { key: "tools-top", scope: "tools", area: "top", label: "Über dem Werkzeug", description: "Zwischen Überschrift und Rechner/Generator.", recommendedFormat: "horizontal" },
  { key: "tools-middle", scope: "tools", area: "middle", label: "Unter dem Werkzeug", description: "Direkt nach dem Rechner, wenn das Ergebnis gelesen wurde.", recommendedFormat: "auto" },
  { key: "tools-sidebar", scope: "tools", area: "sidebar", label: "Seitenleiste (Desktop)", description: "Rechte Spalte, nur bei Seiten mit Seitenleiste.", recommendedFormat: "rectangle" },
  { key: "tools-bottom", scope: "tools", area: "bottom", label: "Seitenende", description: "Nach dem gesamten Seiteninhalt.", recommendedFormat: "auto" },
  { key: "blog-top", scope: "blog", area: "top", label: "Unter der Überschrift", description: "Zwischen Titel und Artikel bzw. Beitragsliste.", recommendedFormat: "horizontal" },
  { key: "blog-middle", scope: "blog", area: "middle", label: "Nach der Beitragsliste", description: "Unter der Beitragsliste der Blog-Übersicht.", recommendedFormat: "auto" },
  { key: "blog-sidebar", scope: "blog", area: "sidebar", label: "Seitenleiste (Desktop)", description: "Neben dem Artikel, unter dem Inhaltsverzeichnis.", recommendedFormat: "rectangle" },
  { key: "blog-bottom", scope: "blog", area: "bottom", label: "Unter dem Artikel", description: "Nach dem Artikeltext.", recommendedFormat: "auto" },
] as const satisfies readonly AdPlacementDef[];

export type AdPlacementKey = (typeof AD_PLACEMENTS)[number]["key"];

export interface PlacementConfig {
  enabled: boolean;
  slotId: string;
  format: AdFormat;
}

export interface AdsConfig {
  enabled: boolean;
  publisherId: string;
  consentRequired: boolean;
  adsTxtExtra: string;
  placements: Record<string, PlacementConfig>;
}

export const DISABLED_ADS: AdsConfig = {
  enabled: false,
  publisherId: "",
  consentRequired: true,
  adsTxtExtra: "",
  placements: {},
};

export function isAdFormat(value: string): value is AdFormat {
  return (AD_FORMATS as readonly string[]).includes(value);
}

/** true if the global switch is on and the publisher id is valid. */
export function adsActive(config: AdsConfig): boolean {
  return config.enabled && PUBLISHER_ID_RE.test(config.publisherId);
}

/** Text of /ads.txt, or null if there is nothing to publish. */
export function buildAdsTxt(config: AdsConfig): string | null {
  const lines: string[] = [];
  const seen = new Set<string>();
  // Normalise for dedupe only: case, comma spacing and runs of whitespace.
  // The live site served the Google publisher line twice (2026-11-09) because
  // the same line was also pasted into adsTxtExtra in the admin panel.
  // Dedupe here so a pasted duplicate can never reach /ads.txt again,
  // whatever the stored admin value holds.
  const pushUnique = (line: string) => {
    const key = line.toLowerCase().replace(/\s*,\s*/g, ",").replace(/\s+/g, " ").trim();
    if (key && !seen.has(key)) {
      seen.add(key);
      lines.push(line);
    }
  };
  if (PUBLISHER_ID_RE.test(config.publisherId)) {
    pushUnique(`google.com, ${config.publisherId.replace(/^ca-/, "")}, DIRECT, f08c47fec0942fa0`);
  }
  for (const raw of config.adsTxtExtra.split("\n")) {
    const line = raw.replace(/[^\x20-\x7E]/g, "").trim();
    if (line) pushUnique(line);
  }
  return lines.length > 0 ? `${lines.join("\n")}\n` : null;
}
