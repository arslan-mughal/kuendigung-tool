import type { Metadata } from "next";
import { getStaticPageDef } from "@/lib/static-pages";
import { getStaticPageOverride } from "@/lib/static-page-settings";

/** The title/description that will actually be rendered (override, else default). */
export interface ResolvedSeo {
  title?: string;
  description?: string;
}

/**
 * Metadata for a public page whose title/description are admin-editable.
 *
 *   export async function generateMetadata(): Promise<Metadata> {
 *     return buildPageMetadata("/kuendigung-probezeit", {
 *       alternates: { canonical: "/kuendigung-probezeit" },
 *     });
 *   }
 *
 * `rest` carries everything else (canonical, hreflang, robots, ...). Pass a
 * function instead when it needs the resolved values, e.g. for openGraph.
 */
export async function buildPageMetadata(
  path: string,
  rest: Metadata | ((seo: ResolvedSeo) => Metadata) = {},
): Promise<Metadata> {
  const def = getStaticPageDef(path);
  const override = await getStaticPageOverride(path);

  const title = override?.metaTitle?.trim() || def?.title;
  const description = override?.metaDescription?.trim() || def?.description;

  const extra = typeof rest === "function" ? rest({ title, description }) : rest;

  return {
    ...(title ? { title: def?.titleAbsolute ? { absolute: title } : title } : {}),
    ...(description ? { description } : {}),
    ...extra,
  };
}
