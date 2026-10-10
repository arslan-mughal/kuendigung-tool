import AdSenseLoader from "@/components/ads/AdSenseLoader";
import { AdConsentBanner } from "@/components/ads/AdConsentBanner";
import { adsActive, getAdsConfig } from "@/lib/ads";

/** Mounted once in the public layout: library loader + consent banner. */
export default async function AdsRoot() {
  const config = await getAdsConfig();
  if (!adsActive(config)) return null;
  return (
    <>
      <AdSenseLoader publisherId={config.publisherId} consentRequired={config.consentRequired} />
      {config.consentRequired ? <AdConsentBanner /> : null}
    </>
  );
}
