"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { slugify } from "@/lib/slugify";

export type PostField =
  | "title"
  | "slug"
  | "metaTitle"
  | "metaDescription"
  | "focusKeyword"
  | "excerpt"
  | "contentMarkdown"
  | "featuredImage"
  | "canonicalUrl";

export interface PostFormState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: Partial<Record<PostField, string>>;
  /** Set after a successful save so the editor can keep its URL/ids in sync. */
  saved?: { id: string; slug: string; published: boolean; at: number };
}

const SLUG_MAX = 90;

function str(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

function isHttpsUrl(value: string): boolean {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
}

function revalidatePublic(slugs: string[]): void {
  revalidatePath("/blog");
  for (const slug of slugs) revalidatePath(`/blog/${slug}`);
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/blog");
}

/**
 * Create or update a post. `intent`:
 *   "draft"   → save as draft (unpublish)
 *   "publish" → save and publish
 *   "save"    → save, keep the current status (new posts start as draft)
 */
export async function savePost(_prev: PostFormState, formData: FormData): Promise<PostFormState> {
  await requireAdmin();

  const id = str(formData, "id");
  const intent = str(formData, "intent");
  const title = str(formData, "title").trim();
  const rawSlug = str(formData, "slug").trim();
  const metaTitle = str(formData, "metaTitle").trim();
  const metaDescription = str(formData, "metaDescription").trim();
  const focusKeyword = str(formData, "focusKeyword").trim();
  const excerpt = str(formData, "excerpt").trim();
  const contentMarkdown = str(formData, "contentMarkdown").replace(/\r\n/g, "\n").trim();
  const featuredImage = str(formData, "featuredImage").trim();
  const featuredImageAlt = str(formData, "featuredImageAlt").trim().slice(0, 200);
  const canonicalUrl = str(formData, "canonicalUrl").trim();
  const noindex = str(formData, "noindex") === "on";

  const errors: NonNullable<PostFormState["fieldErrors"]> = {};
  if (!title) errors.title = "Bitte einen Titel eingeben.";
  else if (title.length > 200) errors.title = "Maximal 200 Zeichen.";

  const slug = slugify(rawSlug || title).slice(0, SLUG_MAX).replace(/-+$/g, "");
  if (!slug) errors.slug = "Aus dem Titel konnte kein gültiger Slug erzeugt werden.";

  if (metaTitle.length > 120) errors.metaTitle = "Maximal 120 Zeichen.";
  if (metaDescription.length > 320) errors.metaDescription = "Maximal 320 Zeichen.";
  if (focusKeyword.length > 100) errors.focusKeyword = "Maximal 100 Zeichen.";
  if (excerpt.length > 400) errors.excerpt = "Maximal 400 Zeichen.";
  if (contentMarkdown.length > 300_000) errors.contentMarkdown = "Der Inhalt ist zu lang.";
  if (intent === "publish" && !contentMarkdown) errors.contentMarkdown = "Zum Veröffentlichen wird Inhalt benötigt.";
  if (featuredImage && !featuredImage.startsWith("/media/") && !isHttpsUrl(featuredImage)) {
    errors.featuredImage = "Nur Bilder aus der Mediathek oder https-URLs sind erlaubt.";
  }
  if (canonicalUrl && !isHttpsUrl(canonicalUrl)) errors.canonicalUrl = "Bitte eine vollständige https-URL angeben.";

  if (Object.keys(errors).length > 0) {
    return { status: "error", message: "Bitte die markierten Felder prüfen.", fieldErrors: errors };
  }

  const existing = id
    ? await prisma.blogPost.findUnique({ where: { id }, select: { id: true, slug: true, published: true } })
    : null;
  if (id && !existing) return { status: "error", message: "Der Beitrag existiert nicht mehr." };

  const clash = await prisma.blogPost.findUnique({ where: { slug }, select: { id: true } });
  if (clash && clash.id !== existing?.id) {
    return {
      status: "error",
      message: "Dieser Slug wird bereits von einem anderen Beitrag verwendet.",
      fieldErrors: { slug: "Slug ist schon vergeben." },
    };
  }

  const published =
    intent === "publish" ? true : intent === "draft" ? false : (existing?.published ?? false);

  const data = {
    title,
    slug,
    metaTitle,
    metaDescription,
    focusKeyword,
    excerpt,
    contentMarkdown,
    featuredImage,
    featuredImageAlt,
    canonicalUrl,
    noindex,
    published,
  };

  if (!existing) {
    const created = await prisma.blogPost.create({ data, select: { id: true } });
    revalidatePublic([slug]);
    redirect(`/admin/blog/${created.id}/edit?created=1`);
  }

  await prisma.blogPost.update({ where: { id: existing.id }, data });
  revalidatePublic([existing.slug, slug]);

  const message =
    intent === "publish"
      ? "Beitrag veröffentlicht."
      : intent === "draft"
        ? "Als Entwurf gespeichert."
        : "Änderungen gespeichert.";
  return { status: "success", message, saved: { id: existing.id, slug, published, at: Date.now() } };
}

export async function deletePostForm(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id");
  const existing = await prisma.blogPost.findUnique({ where: { id }, select: { slug: true } });
  if (!existing) return;
  await prisma.blogPost.delete({ where: { id } });
  revalidatePublic([existing.slug]);
}

export async function togglePublishForm(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id");
  const existing = await prisma.blogPost.findUnique({ where: { id }, select: { slug: true, published: true } });
  if (!existing) return;
  await prisma.blogPost.update({ where: { id }, data: { published: !existing.published } });
  revalidatePublic([existing.slug]);
}
