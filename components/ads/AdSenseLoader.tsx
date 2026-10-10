"use client";

import Script from "next/script";
import { useAdConsent } from "@/components/ads/consent";

/** Loads the AdSense library, after consent if consent is required. */
export default function AdSenseLoader({
  publisherId,
  consentRequired,
}: {
  publisherId: string;
  consentRequired: boolean;
}) {
  const consent = useAdConsent();
  if (consentRequired && consent !== "granted") return null;
  return (
    <Script
      id="adsense-lib"
      async
      strategy="afterInteractive"
      crossOrigin="anonymous"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${encodeURIComponent(publisherId)}`}
    />
  );
}
