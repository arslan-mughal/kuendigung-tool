import { cache } from "react";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

/** Attached to every cached StaticPageSetting query; purge to refresh all pages. */
export const STATIC_PAGE_SETTINGS_TAG = "static-page-settings";
/** Per-page tag, so saving one page does not evict the cache of all others. */
export const staticPageSettingTag = (path: string) => `${STATIC_PAGE_SETTINGS_TAG}:${path}`;

/** Safety net if a purge is ever missed (e.g. multi-instance self-hosting). */
const CACHE_TTL_SECONDS = 3600;

/** Plain, JSON-serialisable (unstable_cache stores JSON). null = "use the default". */
export interface StaticPageOverride {
  metaTitle: string | null;
  metaDescription: string | null;
}

function loadOverride(path: string): Promise<StaticPageOverride | null> {
  return unstable_cache(
    async () =>
      prisma.staticPageSetting.findUnique({
        where: { path },
        select: { metaTitle: true, metaDescription: true },
      }),
    ["static-page-setting", path],
    { tags: [STATIC_PAGE_SETTINGS_TAG, staticPageSettingTag(path)], revalidate: CACHE_TTL_SECONDS },
  )();
}

/**
 * Cached override lookup for generateMetadata().
 *
 * A database failure must never take a public page down just because its
 * <title> could not be customised, so errors are logged and the code default
 * is used. (unstable_cache never stores a thrown error, so the failure itself
 * is not cached.)
 */
export const getStaticPageOverride = cache(
  async (path: string): Promise<StaticPageOverride | null> => {
    try {
      return await loadOverride(path);
    } catch (error) {
      console.error(`[getStaticPageOverride] falling back to defaults for ${path}`, error);
      return null;
    }
  },
);
