/**
 * Serialises data for <script type="application/ld+json">.
 *
 * Plain JSON.stringify is NOT safe inside an inline script: a string value
 * containing "</script>" would end the tag early and let the rest run as
 * HTML. Escaping <, >, & and the two JS line separators keeps the output
 * valid JSON (browsers/crawlers decode \u003c back to "<") while making
 * breakout impossible.
 */
export function serializeJsonLd(data: unknown): string {
  return (JSON.stringify(data) ?? "null")
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
