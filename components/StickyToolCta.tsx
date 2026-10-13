"use client";

import { useEffect, useState } from "react";
import { ArrowRightIcon } from "@/components/icons";

/**
 * Sticky CTA-Leiste für Werkzeugseiten (nur Mobil/Tablet).
 *
 * Beobachtet den Werkzeug-Block (`#werkzeug`): Solange das Werkzeug sichtbar
 * ist, bleibt die Leiste versteckt; sobald der Nutzer zu den weiterführenden
 * Inhalten scrollt, erscheint unten eine kompakte Leiste mit Sprunganker
 * zurück zum Werkzeug. Auf Desktop (lg+) nie sichtbar — dort ist die
 * Seitenleiste bzw. das breite Layout ausreichend.
 */
export default function StickyToolCta({
  label,
  sub,
}: {
  /** z. B. "Zum Rechner" / "Zum Generator" */
  label: string;
  /** Kleine Vertrauenszeile unter dem Button-Text, z. B. "Kostenlos · ohne Anmeldung" */
  sub: string;
}) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const target = document.getElementById("werkzeug");
    if (!target) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Leiste nur zeigen, wenn das Werkzeug NICHT im Viewport ist und der
        // Nutzer bereits ein Stück gescrollt hat (nicht direkt beim Laden).
        setVisible(!entry.isIntersecting && window.scrollY > 240);
      },
      { rootMargin: "-64px 0px 0px 0px" }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 bottom-0 z-40 px-4 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-2 lg:hidden ${
        visible ? "" : "pointer-events-none"
      }`}
    >
      <a
        href="#werkzeug"
        tabIndex={visible ? 0 : -1}
        className={`mx-auto flex min-h-[56px] max-w-xl items-center justify-center gap-2.5 rounded-2xl bg-accent-700 px-5 text-white shadow-[0_12px_32px_rgba(11,44,38,0.45)] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-300 focus-visible:ring-offset-2 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <span className="min-w-0 text-left">
          <span className="block text-[15px] font-bold leading-tight">{label}</span>
          <span className="block text-xs leading-tight text-accent-100">{sub}</span>
        </span>
        <ArrowRightIcon size={18} className="shrink-0 -rotate-90" />
      </a>
    </div>
  );
}

/** Anker-ID des Werkzeug-Blocks, auf den die sticky Leiste verweist. */
export const TOOL_ANCHOR_ID = "werkzeug";
