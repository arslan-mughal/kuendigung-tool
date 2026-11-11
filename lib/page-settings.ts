import { cache } from "react";
import { unstable_cache } from "next/cache";
import { prisma } from "@/lib/prisma";

/** Attached to every cached PageSetting query; purge to refresh all pages. */
export const PAGE_SETTINGS_TAG = "page-settings";
/** Per-page tag, so saving one page does not evict the cache of all others. */
export const pageSettingTag = (slug: string) => `${PAGE_SETTINGS_TAG}:${slug}`;

/** Safety net if a purge is ever missed (e.g. multi-instance self-hosting). */
const CACHE_TTL_SECONDS = 3600;

const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
export const MAX_SLUG_LENGTH = 100;

export function isValidSlug(slug: string): boolean {
  return slug.length <= MAX_SLUG_LENGTH && SLUG_PATTERN.test(slug);
}

/**
 * Plain, JSON-serialisable shape. unstable_cache stores values as JSON, so
 * no Date objects here (they would come back as strings).
 */
export interface PageSettingData {
  slug: string;
  pageName: string;
  metaTitle: string;
  metaDescription: string;
  h1Heading: string;
  /** Direct link to the provider's own online cancellation, or null. */
  onlineCancelUrl: string | null;
  /** Raw JSON column; run it through parseFaqSchema() before use. */
  schemaFaqJson: unknown;
}

function loadPageSetting(slug: string): Promise<PageSettingData | null> {
  // Tags depend on the slug, so the cache wrapper is built per call.
  // The key (["page-setting", slug]) is stable, so every call for the same
  // slug hits the same cache entry.
  return unstable_cache(
    async () =>
      prisma.pageSetting.findUnique({
        where: { slug },
        select: {
          slug: true,
          pageName: true,
          metaTitle: true,
          metaDescription: true,
          h1Heading: true,
          onlineCancelUrl: true,
          schemaFaqJson: true,
        },
      }),
    ["page-setting", slug],
    { tags: [PAGE_SETTINGS_TAG, pageSettingTag(slug)], revalidate: CACHE_TTL_SECONDS },
  )();
}

/**
 * Cached read used by generateMetadata() and the page component.
 *
 * - unstable_cache: the database is hit at most once per slug until the tag
 *   is purged (or the TTL runs out).
 * - React cache(): generateMetadata() and the page share one lookup per render.
 * - Database errors are NOT swallowed here: unstable_cache never stores a
 *   thrown error, so an outage cannot get cached as "page does not exist".
 *   A missing row, by contrast, resolves to null and is cached until the
 *   admin creates it (saving purges the tag).
 */
export const getPageSetting = cache(
  (slug: string): Promise<PageSettingData | null> => loadPageSetting(slug),
);
