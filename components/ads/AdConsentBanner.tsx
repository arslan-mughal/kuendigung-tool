"use client";

import { setAdConsent, useAdConsent } from "@/components/ads/consent";

/** Consent banner for advertising. Only mounted when ads are active and consent is required. */
export function AdConsentBanner() {
  const consent = useAdConsent();
  if (consent !== null) return null;
  return (
    <div
      role="dialog"
      aria-label="Einwilligung für Werbung"
      className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-2xl border border-ink-200 bg-white p-5 shadow-2xl"
    >
      <p className="font-semibold text-ink-900">Werbung &amp; Cookies</p>
      <p className="mt-1.5 text-sm leading-relaxed text-ink-600">
        Wir finanzieren dieses kostenlose Angebot mit Werbung von Google AdSense. Dafür werden Cookies und ähnliche
        Technologien eingesetzt. Ohne Ihre Einwilligung laden wir keine Werbung. Details in der{" "}
        <a href="/datenschutz" className="text-accent-700 underline">
          Datenschutzerklärung
        </a>
        .
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => setAdConsent("granted")}
          className="rounded-lg bg-accent-600 px-4 py-2 text-sm font-medium text-white hover:bg-accent-700"
        >
          Akzeptieren
        </button>
        <button
          type="button"
          onClick={() => setAdConsent("denied")}
          className="rounded-lg border border-ink-300 bg-white px-4 py-2 text-sm font-medium text-ink-800 hover:border-ink-400"
        >
          Ablehnen
        </button>
      </div>
    </div>
  );
}

/** Footer link to change the choice later. */
export function AdConsentLink({ className }: { className?: string }) {
  return (
    <button type="button" onClick={() => setAdConsent(null)} className={className}>
      Werbe-Einstellungen
    </button>
  );
}
