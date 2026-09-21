"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/prisma";
import { isValidSessionToken, SESSION_COOKIE } from "@/lib/auth";

async function assertAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(SESSION_COOKIE)?.value;
  if (!isValidSessionToken(token)) {
    redirect("/admin/login");
  }
}

export async function updateSettings(formData: FormData) {
  await assertAdmin();

  const data = {
    siteName: String(formData.get("siteName") ?? "").trim(),
    tagline: String(formData.get("tagline") ?? "").trim(),
    metaDescription: String(formData.get("metaDescription") ?? "").trim(),
    metaKeywords: String(formData.get("metaKeywords") ?? "").trim(),
    contactEmail: String(formData.get("contactEmail") ?? "").trim(),
    googleAnalyticsId: String(formData.get("googleAnalyticsId") ?? "").trim(),
    googleSiteVerification: String(formData.get("googleSiteVerification") ?? "").trim(),
  };

  if (!data.siteName) {
    throw new Error("Der Site-Name darf nicht leer sein.");
  }

  await prisma.siteSettings.upsert({
    where: { id: "singleton" },
    create: { id: "singleton", ...data },
    update: data,
  });

  // Settings affect the header/footer/metadata on every page
  revalidatePath("/", "layout");
  redirect("/admin/settings?saved=1");
}
