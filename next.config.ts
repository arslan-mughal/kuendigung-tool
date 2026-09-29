import type { NextConfig } from "next";

/**
 * Old flat URL -> new SEO-silo URL. Single source of truth for the 301
 * redirects below; add a row here whenever a page moves.
 *
 * Old URLs are kept indefinitely (don't remove rows later) — external
 * backlinks and Google's index can reference them for years.
 */
const siloRedirects: ReadonlyArray<readonly [string, string]> = [
  // Arbeitsrecht
  ["/kuendigungsfristrechner", "/arbeitsrecht/kuendigungsfrist-rechner"],
  ["/kuendigungsschreiben-generator", "/arbeitsrecht/kuendigungsschreiben-generator"],
  ["/stundenlohnrechner", "/arbeitsrecht/stundenlohn-rechner"],
  ["/ueberstunden-rechner", "/arbeitsrecht/ueberstunden-rechner"],
  ["/kuendigungsschreiben-muster", "/arbeitsrecht/kuendigungsschreiben-muster"],
  ["/aufhebungsvertrag-generator", "/arbeitsrecht/aufhebungsvertrag-generator"],
  // Wohnen
  ["/mietkuendigungsfristrechner", "/wohnen/mietkuendigung-rechner"],
  ["/mietkuendigungsschreiben-generator", "/wohnen/mietkuendigung-generator"],
  ["/gewerbemietkuendigungsfrist-rechner", "/wohnen/gewerbemietvertrag-kuendigen"],
  ["/mietkuendigung-muster", "/wohnen/mietkuendigung-muster"],
];

const nextConfig: NextConfig = {
  reactStrictMode: true,

  async redirects() {
    // statusCode: 301 rather than `permanent: true` — the latter makes
    // Next.js emit 308, which Google treats the same for ranking, but 301
    // is what was specified and is what most SEO tooling audits for.
    return siloRedirects.map(([source, destination]) => ({
      source,
      destination,
      statusCode: 301,
    }));
  },
};

export default nextConfig;
