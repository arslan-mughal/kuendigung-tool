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
  ["/mietkuendigung-muster", "/wohnen/mietkuendigung-muster"],
  // Gewerbe (aus /wohnen ausgegliedert)
  ["/gewerbemietkuendigungsfrist-rechner", "/gewerbe/gewerbemietkuendigungsfrist-rechner"],
  ["/wohnen/gewerbemietvertrag-kuendigen", "/gewerbe/gewerbemietkuendigungsfrist-rechner"],
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  // Don't advertise the framework in the Server/X-Powered-By header.
  poweredByHeader: false,
  // Strip console.* from the production client bundle (less JS to parse).
  compiler: {
    removeConsole: true,
  },

  async headers() {
    // Global security headers for the public site. The frontend loads
    // scripts only from Google (Analytics via gtag + AdSense), so the CSP
    // cannot be script-src 'self' alone; 'unsafe-inline' is required for
    // the inline GA init snippet and AdSense's injected styles. Ad slots
    // load iframes from Google's ad domains (frame-src).
    const globalCsp = [
      "default-src 'self'",
      "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://pagead2.googlesyndication.com",
      "style-src 'self' 'unsafe-inline'",
      "img-src 'self' data: https://www.google-analytics.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://tpc.googlesyndication.com https://googleads.g.doubleclick.net",
      "connect-src 'self' https://www.google-analytics.com https://www.googletagmanager.com https://pagead2.googlesyndication.com https://googleads.g.doubleclick.net",
      "font-src 'self'",
      "frame-src 'self' https://googleads.g.doubleclick.net https://tpc.googlesyndication.com https://pagead2.googlesyndication.com",
      "object-src 'none'",
      "base-uri 'self'",
      "form-action 'self'",
      "frame-ancestors 'none'",
      "upgrade-insecure-requests",
    ].join("; ");
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Content-Security-Policy", value: globalCsp },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          {
            key: "Permissions-Policy",
            value:
              "camera=(), microphone=(), geolocation=(), payment=(), usb=(), magnetometer=(), gyroscope=(), accelerometer=()",
          },
          // No `preload`: we cannot verify every subdomain is HTTPS-only.
          // Submit to hstspreload.org only after confirming that.
          {
            key: "Strict-Transport-Security",
            value: "max-age=63072000; includeSubDomains",
          },
        ],
      },
      // The admin area is private: never cached by browsers/proxies, never
      // framed (clickjacking), never indexed, no referrer leakage.
      // Listed after the global block so its stricter Referrer-Policy and
      // Cache-Control win for /admin/* (Next.js merges matching rules,
      // later entries override earlier ones for the same header key).
      {
        source: "/admin/:path*",
        headers: [
          { key: "Cache-Control", value: "no-store, max-age=0" },
          { key: "X-Frame-Options", value: "DENY" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "Referrer-Policy", value: "same-origin" },
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
        ],
      },
    ];
  },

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
