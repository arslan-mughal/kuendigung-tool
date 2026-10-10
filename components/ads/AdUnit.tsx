"use client";

import { useEffect, useRef } from "react";
import { useAdConsent } from "@/components/ads/consent";
import type { AdFormat } from "@/lib/ads-shared";

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

/** One AdSense unit. Renders nothing until the visitor is allowed to see ads. */
export default function AdUnit({
  publisherId,
  slotId,
  format,
  consentRequired,
}: {
  publisherId: string;
  slotId: string;
  format: AdFormat;
  consentRequired: boolean;
}) {
  const consent = useAdConsent();
  const allowed = !consentRequired || consent === "granted";
  const pushed = useRef(false);

  useEffect(() => {
    if (!allowed || pushed.current) return;
    pushed.current = true;
    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (error) {
      console.error("[AdUnit] adsbygoogle push failed", error);
    }
  }, [allowed]);

  if (!allowed) return null;

  return (
    <aside aria-label="Anzeige" className="my-8 overflow-hidden">
      <p className="mb-1 text-center text-[10px] uppercase tracking-widest text-ink-400">Anzeige</p>
      <ins
        className="adsbygoogle block"
        style={{ display: "block", minHeight: 90 }}
        data-ad-client={publisherId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive="true"
      />
    </aside>
  );
}
