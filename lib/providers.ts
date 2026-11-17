/**
 * Static directory data for the /kuendigung index page.
 *
 * The provider guide pages themselves live in the PageSetting table (admin);
 * this file only holds the per-provider metadata the index shows — postal
 * cancellation address and the provider's own website. Addresses are the
 * ones verified from official sources during the provider batches
 * (pilot 2026-11-09, internet 2026-11-10, streaming 2026-11-12).
 *
 * Rules for this file:
 * - `address: null` means the provider publishes NO postal cancellation
 *   address (all streaming providers) — the index says so instead of
 *   inventing one. Never substitute a HQ address.
 * - The Vodafone mobile address is third-party-reported (no address on
 *   vodafone.de itself); the 1&1 address is the company address, because
 *   1&1 publishes no dedicated cancellation address. Both caveats are
 *   spelled out on the respective guide pages and in the index footnote.
 * - Allianz / AXA addresses are third-party- / second-hand-sourced too
 *   (see the guide pages); ERGO's is officially verified from ergo.de,
 *   DEVK's from DEVK's own May 2026 PDF.
 * - E.ON / EWE addresses are third-party-sourced too (see the guide
 *   pages and the index footnote); Vattenfall's is the company HQ
 *   address — no dedicated cancellation postal address was verified;
 *   EnBW's is officially verified from its own § 41 EnWG sheet.
 * - When a new provider page is added, add one entry here; the index only
 *   lists entries whose /kuendigung/<slug> page exists in the admin.
 */

export type ProviderCategory =
  | "Mobilfunk"
  | "Internet"
  | "Streaming"
  | "Fitness"
  | "Versicherung"
  | "Energie";

export interface ProviderDirectoryEntry {
  slug: string;
  name: string;
  category: ProviderCategory;
  /** Postal cancellation address; null = none published (online only). */
  address: string | null;
  /** Provider's own website. */
  website: string;
}

export const PROVIDER_CATEGORIES: readonly ProviderCategory[] = [
  "Mobilfunk",
  "Internet",
  "Streaming",
  "Fitness",
  "Versicherung",
  "Energie",
];

export const PROVIDER_DIRECTORY: readonly ProviderDirectoryEntry[] = [
  // --- Mobilfunk (pilot, 2026-11-09) ---
  {
    slug: "telekom",
    name: "Telekom",
    category: "Mobilfunk",
    address: "Telekom Deutschland GmbH, Kundenservice, 53171 Bonn",
    website: "https://www.telekom.de",
  },
  {
    slug: "vodafone",
    name: "Vodafone",
    category: "Mobilfunk",
    address: "Vodafone GmbH, Kundenbetreuung, 40875 Ratingen",
    website: "https://www.vodafone.de",
  },
  {
    slug: "o2",
    name: "O2",
    category: "Mobilfunk",
    address: "Telefónica Germany GmbH & Co. OHG, Kundenbetreuung, 90345 Nürnberg",
    website: "https://www.o2online.de",
  },
  {
    slug: "1und1",
    name: "1&1",
    category: "Mobilfunk",
    address: "1&1 Telecom GmbH, Elgendorfer Str. 57, 56410 Montabaur",
    website: "https://www.1und1.de",
  },
  {
    slug: "congstar",
    name: "Congstar",
    category: "Mobilfunk",
    address: "congstar GmbH, Postfach 1165, 61466 Kronberg",
    website: "https://www.congstar.de",
  },
  // --- Internet (batch 2, 2026-11-12) ---
  {
    slug: "vodafone-kabel",
    name: "Vodafone Kabel",
    category: "Internet",
    address:
      "Vodafone Deutschland GmbH, Betastraße 6–8, 85774 Unterföhring (andere Bundesländer); Vodafone West GmbH, Ferdinand-Braun-Platz 1, 40549 Düsseldorf (Baden-Württemberg, Nordrhein-Westfalen, Hessen)",
    website: "https://www.vodafone.de",
  },
  {
    slug: "o2-dsl",
    name: "O2 DSL",
    category: "Internet",
    address: "Telefónica Germany GmbH & Co. OHG, Kundenbetreuung, 90345 Nürnberg",
    website: "https://www.o2online.de",
  },
  {
    slug: "deutsche-glasfaser",
    name: "Deutsche Glasfaser",
    category: "Internet",
    address: "Deutsche Glasfaser Holding GmbH, Am Kuhm 31, 46325 Borken",
    website: "https://www.deutsche-glasfaser.de",
  },
  {
    slug: "pyur",
    name: "PYUR",
    category: "Internet",
    address: "Tele Columbus AG, Postfach 11 06 08, 10836 Berlin",
    website: "https://www.pyur.com",
  },
  {
    slug: "netcologne",
    name: "NetCologne",
    category: "Internet",
    address:
      "NetCologne Gesellschaft für Telekommunikation mbH, Kundenservice, Am Coloneum 9, 50829 Köln",
    website: "https://www.netcologne.de",
  },
  // --- Streaming (batch 3, 2026-11-12) — no postal address, online only ---
  {
    slug: "netflix",
    name: "Netflix",
    category: "Streaming",
    address: null,
    website: "https://www.netflix.com",
  },
  {
    slug: "disney-plus",
    name: "Disney+",
    category: "Streaming",
    address: null,
    website: "https://www.disneyplus.com",
  },
  {
    slug: "prime-video",
    name: "Prime Video",
    category: "Streaming",
    address: null,
    website: "https://www.amazon.de",
  },
  {
    slug: "dazn",
    name: "DAZN",
    category: "Streaming",
    address: null,
    website: "https://www.dazn.com",
  },
  {
    slug: "wow",
    name: "WOW",
    category: "Streaming",
    address: null,
    website: "https://www.wowtv.de",
  },
  // --- Fitness (batch 4, 2026-11-12) ---
  // McFit / John Reed addresses are third-party-sourced only (no German AGB
  // read directly); FitX, Clever Fit and Fitness First publish no central
  // postal cancellation address — cancellation runs via the app, the online
  // process or the member's own studio/home club.
  {
    slug: "mcfit",
    name: "McFit",
    category: "Fitness",
    address: "RSG Group, Tannenberg 4, Schlüsselfeld",
    website: "https://www.mcfit.com",
  },
  {
    slug: "fitx",
    name: "FitX",
    category: "Fitness",
    address: null,
    website: "https://www.fitx.de",
  },
  {
    slug: "clever-fit",
    name: "Clever Fit",
    category: "Fitness",
    address: null,
    website: "https://www.clever-fit.com",
  },
  {
    slug: "fitness-first",
    name: "Fitness First",
    category: "Fitness",
    address: null,
    website: "https://www.fitnessfirst.de",
  },
  {
    slug: "john-reed",
    name: "John Reed Fitness",
    category: "Fitness",
    address: "RSG Group, Tannenberg 4, Schlüsselfeld",
    website: "https://www.johnreed.fitness",
  },
  // --- Versicherung (batch 5, 2026-11-14) ---
  // Allianz / AXA addresses are third-party- / second-hand-sourced only
  // (flagged on the guide pages and in the index footnote); ERGO's is
  // officially verified from ergo.de, DEVK's from DEVK's own May 2026 PDF.
  {
    slug: "allianz",
    name: "Allianz",
    category: "Versicherung",
    address: "Allianz Versicherungs-AG, Kundenbetreuung, Postfach 10900 Berlin",
    website: "https://www.allianz.de",
  },
  {
    slug: "huk-coburg",
    name: "HUK-COBURG",
    category: "Versicherung",
    address:
      "HUK-COBURG-Allgemeine Versicherung AG, Kontakt-Center, Postanschrift 96444 Coburg",
    website: "https://www.huk-coburg.de",
  },
  {
    slug: "axa",
    name: "AXA",
    category: "Versicherung",
    address: "AXA Versicherung AG, Colonia-Allee 10–20, 51067 Köln",
    website: "https://www.axa.de",
  },
  {
    slug: "ergo",
    name: "ERGO",
    category: "Versicherung",
    address: "ERGO Versicherung AG, ERGO-Platz 1, 40477 Düsseldorf",
    website: "https://www.ergo.de",
  },
  {
    slug: "devk",
    name: "DEVK",
    category: "Versicherung",
    address: "DEVK Allgemeine Versicherungs-AG, Riehler Straße 190, 50735 Köln",
    website: "https://www.devk.de",
  },
  // --- Energie (batch 6, 2026-11-17) ---
  // E.ON / EWE addresses are third-party-sourced only (flagged on the
  // guide pages and in the index footnote); Vattenfall's is the company
  // HQ address — no dedicated cancellation postal address was verified;
  // EnBW's is officially verified from its own § 41 EnWG sheet;
  // LichtBlick's from the Lobbyregister + its own Kontaktdatenblatt.
  {
    slug: "e-on",
    name: "E.ON",
    category: "Energie",
    address: "E.ON Energie Deutschland GmbH, Arnulfstraße 203, 80634 München",
    website: "https://www.eon.de",
  },
  {
    slug: "vattenfall",
    name: "Vattenfall",
    category: "Energie",
    address: "Vattenfall GmbH, Hildegard-Knef-Platz 2, 10829 Berlin",
    website: "https://www.vattenfall.de",
  },
  {
    slug: "enbw",
    name: "EnBW",
    category: "Energie",
    address: "EnBW Energie Baden-Württemberg AG, Durlacher Allee 93, 76131 Karlsruhe",
    website: "https://www.enbw.com",
  },
  {
    slug: "ewe",
    name: "EWE",
    category: "Energie",
    address: "EWE VERTRIEB GmbH, Cloppenburger Straße 310, 26133 Oldenburg",
    website: "https://www.ewe.de",
  },
  {
    slug: "lichtblick",
    name: "LichtBlick",
    category: "Energie",
    address: "LichtBlick SE, Klostertor 1, 20097 Hamburg",
    website: "https://www.lichtblick.de",
  },
];
