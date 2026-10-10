import { buildAdsTxt, getAdsConfig } from "@/lib/ads";

/** /ads.txt generated from the Monetarisierung settings. */
export async function GET(): Promise<Response> {
  const text = buildAdsTxt(await getAdsConfig());
  if (!text) return new Response("Not found", { status: 404 });
  return new Response(text, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=3600",
    },
  });
}
