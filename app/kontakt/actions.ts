"use server";

import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContact(formData: FormData) {
  // Honeypot: real users never fill this hidden field, bots often do.
  const honeypot = String(formData.get("website") ?? "");
  if (honeypot) {
    redirect("/kontakt?sent=1");
  }

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (!name || !email || !message || !EMAIL_RE.test(email)) {
    redirect("/kontakt?error=1");
  }

  await prisma.contactMessage.create({
    data: { name, email, message },
  });

  redirect("/kontakt?sent=1");
}
