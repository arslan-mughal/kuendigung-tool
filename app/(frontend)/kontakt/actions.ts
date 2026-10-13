"use server";

import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { clientIpFrom } from "@/lib/session";
import { checkContactEmailThrottle, checkContactIpThrottle } from "@/lib/rate-limit";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/** Hard caps: Prisma `String` maps to unbounded text, so cap before insert. */
const MAX_NAME = 100;
const MAX_EMAIL = 254;
const MAX_MESSAGE = 5000;

export async function submitContact(formData: FormData) {
  // Honeypot: real users never fill this hidden field, bots often do.
  const honeypot = String(formData.get("website") ?? "");
  if (honeypot) {
    redirect("/kontakt?sent=1");
  }

  const ip = clientIpFrom(await headers());

  const name = String(formData.get("name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  if (
    !name ||
    !email ||
    !message ||
    name.length > MAX_NAME ||
    email.length > MAX_EMAIL ||
    message.length > MAX_MESSAGE ||
    !EMAIL_RE.test(email)
  ) {
    redirect("/kontakt?error=1");
  }

  // Spam throttling: per-IP (best-effort, in-memory) and per-e-mail (DB-backed).
  const ipThrottle = checkContactIpThrottle(ip);
  if (ipThrottle.blocked) {
    redirect("/kontakt?error=1");
  }
  if (await checkContactEmailThrottle(email)) {
    redirect("/kontakt?error=1");
  }

  await prisma.contactMessage.create({
    data: { name, email, message },
  });

  redirect("/kontakt?sent=1");
}
