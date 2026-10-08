"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import { isMailConfigured, sendMail } from "@/lib/mailer";

export interface ReplyState {
  status: "idle" | "success" | "error";
  message?: string;
  fieldErrors?: { subject?: string; body?: string };
}

const SUBJECT_MAX = 200;
const BODY_MAX = 10_000;

function str(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === "string" ? value : "";
}

/** The sidebar badge lives in the admin layout, so refresh the whole layout. */
function refresh(): void {
  revalidatePath("/admin", "layout");
}

export async function markRead(id: string, read: boolean): Promise<void> {
  await requireAdmin();
  await prisma.contactMessage.updateMany({ where: { id }, data: { read } });
  refresh();
}

export async function markReadForm(formData: FormData): Promise<void> {
  await markRead(str(formData, "id"), str(formData, "read") === "true");
}

export async function toggleStarForm(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id");
  const message = await prisma.contactMessage.findUnique({ where: { id }, select: { starred: true } });
  if (!message) return;
  await prisma.contactMessage.update({ where: { id }, data: { starred: !message.starred } });
  refresh();
}

export async function toggleArchiveForm(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id");
  const message = await prisma.contactMessage.findUnique({ where: { id }, select: { archived: true } });
  if (!message) return;
  await prisma.contactMessage.update({
    where: { id },
    data: { archived: !message.archived, ...(message.archived ? {} : { read: true }) },
  });
  refresh();
}

export async function deleteMessageForm(formData: FormData): Promise<void> {
  await requireAdmin();
  const id = str(formData, "id");
  await prisma.contactMessage.deleteMany({ where: { id } });
  refresh();
  redirect("/admin/contact");
}

/**
 * Sends an answer by e-mail. The recipient is ALWAYS the address stored with
 * the message, never a value from the form, so the endpoint cannot be abused
 * as a mail relay. A reply is only stored if the mail was really sent.
 */
export async function sendReply(_prev: ReplyState, formData: FormData): Promise<ReplyState> {
  await requireAdmin();

  const id = str(formData, "id");
  const subject = str(formData, "subject").replace(/[\r\n]+/g, " ").trim();
  const body = str(formData, "body").replace(/\r\n/g, "\n").trim();

  const fieldErrors: NonNullable<ReplyState["fieldErrors"]> = {};
  if (!subject) fieldErrors.subject = "Bitte einen Betreff eingeben.";
  else if (subject.length > SUBJECT_MAX) fieldErrors.subject = `Maximal ${SUBJECT_MAX} Zeichen.`;
  if (!body) fieldErrors.body = "Bitte eine Antwort schreiben.";
  else if (body.length > BODY_MAX) fieldErrors.body = `Maximal ${BODY_MAX} Zeichen.`;
  if (fieldErrors.subject || fieldErrors.body) {
    return { status: "error", message: "Bitte die markierten Felder prüfen.", fieldErrors };
  }

  const message = await prisma.contactMessage.findUnique({
    where: { id },
    select: { id: true, email: true },
  });
  if (!message) return { status: "error", message: "Die Nachricht existiert nicht mehr." };

  if (!isMailConfigured()) {
    return {
      status: "error",
      message: "E-Mail-Versand ist nicht eingerichtet. Hinterlege RESEND_API_KEY und MAIL_FROM in der .env.",
    };
  }

  const result = await sendMail({ to: message.email, subject, text: body });
  if (!result.ok) return { status: "error", message: result.error };

  await prisma.$transaction([
    prisma.contactReply.create({
      data: { messageId: message.id, toEmail: message.email, subject, body },
    }),
    prisma.contactMessage.update({
      where: { id: message.id },
      data: { repliedAt: new Date(), read: true },
    }),
  ]);
  refresh();
  return { status: "success", message: `Antwort an ${message.email} gesendet.` };
}
