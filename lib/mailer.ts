/**
 * Outgoing mail through the Resend HTTP API (no extra dependency).
 *
 *   RESEND_API_KEY=re_...                       (https://resend.com/api-keys)
 *   MAIL_FROM="MeinKündigungsschreiben <kontakt@meinkuendigungsschreiben.de>"
 *
 * The sender domain must be verified in Resend, otherwise it rejects the mail.
 */

export function isMailConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY && process.env.MAIL_FROM);
}

export type SendMailResult = { ok: true; id: string | null } | { ok: false; error: string };

export async function sendMail(input: {
  to: string;
  subject: string;
  text: string;
  replyTo?: string;
}): Promise<SendMailResult> {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.MAIL_FROM;
  if (!apiKey || !from) {
    return {
      ok: false,
      error: "E-Mail-Versand ist nicht eingerichtet (RESEND_API_KEY und MAIL_FROM fehlen).",
    };
  }

  // Header-injection guard: single-line subject, no stray CR/LF anywhere.
  const subject = input.subject.replace(/[\r\n]+/g, " ").trim().slice(0, 200);

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [input.to],
        subject,
        text: input.text,
        ...(input.replyTo ? { reply_to: input.replyTo } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });

    const payload: unknown = await response.json().catch(() => null);
    const record =
      typeof payload === "object" && payload !== null ? (payload as Record<string, unknown>) : {};

    if (!response.ok) {
      const detail = typeof record.message === "string" ? record.message : `HTTP ${response.status}`;
      return { ok: false, error: `Der Mail-Dienst hat die Nachricht abgelehnt: ${detail}` };
    }
    return { ok: true, id: typeof record.id === "string" ? record.id : null };
  } catch (error) {
    console.error("[sendMail] request failed", error);
    return { ok: false, error: "Der Mail-Dienst ist gerade nicht erreichbar. Bitte erneut versuchen." };
  }
}
