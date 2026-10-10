import AdUnit from "@/components/ads/AdUnit";
import { adsActive, getAdsConfig, SLOT_ID_RE, type AdPlacementKey } from "@/lib/ads";

/**
 * Place this anywhere on a public page. Renders nothing unless ads are on,
 * the publisher id is valid and this placement is enabled with a slot id.
 */
export default async function AdSlot({ placement }: { placement: AdPlacementKey }) {
  const config = await getAdsConfig();
  if (!adsActive(config)) return null;
  const slot = config.placements[placement];
  if (!slot || !slot.enabled || !SLOT_ID_RE.test(slot.slotId)) return null;
  return (
    <AdUnit
      publisherId={config.publisherId}
      slotId={slot.slotId}
      format={slot.format}
      consentRequired={config.consentRequired}
    />
  );
}
