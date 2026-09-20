"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { isValidSessionToken, SESSION_COOKIE } from "@/lib/auth";
import { slugify } from "@/lib/slugify";

async function assertAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!isValidSessionToken(token)) {
    redirect("/admin/login");
  }
}

export async function createPost(formData: FormData) {
  await assertAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const metaDescription = String(formData.get("metaDescription") ?? "").trim();
  const contentMarkdown = String(formData.get("contentMarkdown") ?? "").trim();
  const published = formData.get("published") === "on";

  if (!title || !contentMarkdown) {
    throw new Error("Titel und Inhalt sind Pflichtfelder.");
  }

  const baseSlug = slugify(title);
  let slug = baseSlug;
  let suffix = 1;
  while (await prisma.blogPost.findUnique({ where: { slug } })) {
    suffix += 1;
    slug = `${baseSlug}-${suffix}`;
  }

  await prisma.blogPost.create({
    data: { title, slug, metaDescription, contentMarkdown, published },
  });

  revalidatePath("/blog");
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function updatePost(id: string, formData: FormData) {
  await assertAdmin();

  const title = String(formData.get("title") ?? "").trim();
  const metaDescription = String(formData.get("metaDescription") ?? "").trim();
  const contentMarkdown = String(formData.get("contentMarkdown") ?? "").trim();
  const published = formData.get("published") === "on";

  if (!title || !contentMarkdown) {
    throw new Error("Titel und Inhalt sind Pflichtfelder.");
  }

  const existing = await prisma.blogPost.findUnique({ where: { id } });
  if (!existing) {
    throw new Error("Beitrag nicht gefunden.");
  }

  await prisma.blogPost.update({
    where: { id },
    data: { title, metaDescription, contentMarkdown, published },
  });

  revalidatePath("/blog");
  revalidatePath(`/blog/${existing.slug}`);
  revalidatePath("/admin/blog");
  redirect("/admin/blog");
}

export async function deletePost(id: string) {
  await assertAdmin();
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  await prisma.blogPost.delete({ where: { id } });
  revalidatePath("/blog");
  if (existing) revalidatePath(`/blog/${existing.slug}`);
  revalidatePath("/admin/blog");
}

export async function togglePublish(id: string) {
  await assertAdmin();
  const existing = await prisma.blogPost.findUnique({ where: { id } });
  if (!existing) return;
  await prisma.blogPost.update({
    where: { id },
    data: { published: !existing.published },
  });
  revalidatePath("/blog");
  revalidatePath(`/blog/${existing.slug}`);
  revalidatePath("/admin/blog");
}
