"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Icon } from "@/components/admin/icons";
import { Field, INPUT_CLASS, Notice, buttonClass, describedBy } from "@/components/admin/ui";
import { sendReply, type ReplyState } from "./actions";

const IDLE: ReplyState = { status: "idle" };

const TEMPLATES: Array<{ id: string; label: string; body: string }> = [
  {
    id: "thanks",
    label: "Danke",
    body: "vielen Dank für Ihre Nachricht. Wir haben sie erhalten und melden uns zeitnah bei Ihnen.",
  },
  {
    id: "help",
    label: "Hilfe",
    body: "vielen Dank für Ihre Nachricht. Gerne helfen wir Ihnen weiter.\n\n[Antwort hier einfügen]\n\nFalls noch etwas unklar ist, antworten Sie einfach auf diese E-Mail.",
  },
  {
    id: "legal",
    label: "Hinweis Rechtsberatung",
    body: "vielen Dank für Ihre Nachricht. Bitte beachten Sie, dass wir keine Rechtsberatung anbieten. Unsere Vorlagen und Rechner dienen der Information. Bei rechtlichen Fragen im Einzelfall wenden Sie sich bitte an eine Rechtsanwältin oder einen Rechtsanwalt oder eine Verbraucherzentrale.",
  },
];

function SendButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClass("primary")}>
      <Icon name="send" size={16} />
      {pending ? "Wird gesendet…" : "Antwort senden"}
    </button>
  );
}

export default function ReplyComposer({
  messageId,
  name,
  email,
  originalMessage,
  mailConfigured,
}: {
  messageId: string;
  name: string;
  email: string;
  originalMessage: string;
  mailConfigured: boolean;
}) {
  const [subject, setSubject] = useState("Re: Ihre Nachricht an MeinKündigungsschreiben");
  const [body, setBody] = useState(`Hallo ${name},\n\n\n\nMit freundlichen Grüßen\nIhr Team von MeinKündigungsschreiben`);
  const [state, action] = useActionState(sendReply, IDLE);

  const quoted = originalMessage
    .split("\n")
    .map((line) => `> ${line}`)
    .join("\n");
  const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(`${body}\n\n${quoted}`)}`;

  function applyTemplate(text: string): void {
    setBody(`Hallo ${name},\n\n${text}\n\nMit freundlichen Grüßen\nIhr Team von MeinKündigungsschreiben`);
  }

  const subjectError = state.fieldErrors?.subject;
  const bodyError = state.fieldErrors?.body;

  return (
    <form action={action} noValidate className="space-y-4">
      <input type="hidden" name="id" value={messageId} />

      {!mailConfigured ? (
        <Notice tone="warning">
          Der Mailversand ist noch nicht eingerichtet (RESEND_API_KEY, MAIL_FROM). Du kannst die Antwort trotzdem
          schreiben und über dein Mailprogramm senden.
        </Notice>
      ) : null}

      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium uppercase tracking-wide text-ink-500">Vorlagen</span>
        {TEMPLATES.map((template) => (
          <button
            key={template.id}
            type="button"
            onClick={() => applyTemplate(template.body)}
            className="rounded-full border border-ink-200 bg-white px-3 py-1 text-xs font-medium text-ink-700 transition-colors hover:border-accent-300 hover:bg-accent-50 hover:text-accent-800"
          >
            {template.label}
          </button>
        ))}
      </div>

      <Field id="reply-to" label="An">
        <input id="reply-to" type="text" value={email} readOnly className={INPUT_CLASS} />
      </Field>

      <Field id="reply-subject" label="Betreff" error={subjectError}>
        <input
          id="reply-subject"
          name="subject"
          type="text"
          value={subject}
          maxLength={200}
          onChange={(event) => setSubject(event.target.value)}
          aria-invalid={subjectError ? true : undefined}
          aria-describedby={describedBy("reply-subject", false, Boolean(subjectError))}
          className={INPUT_CLASS}
        />
      </Field>

      <Field id="reply-body" label="Nachricht" error={bodyError}>
        <textarea
          id="reply-body"
          name="body"
          rows={10}
          value={body}
          onChange={(event) => setBody(event.target.value)}
          aria-invalid={bodyError ? true : undefined}
          aria-describedby={describedBy("reply-body", false, Boolean(bodyError))}
          className={INPUT_CLASS}
        />
      </Field>

      {state.status === "success" && state.message ? <Notice tone="success">{state.message}</Notice> : null}
      {state.status === "error" && state.message ? <Notice tone="error">{state.message}</Notice> : null}

      <div className="flex flex-wrap items-center gap-3">
        {mailConfigured ? <SendButton /> : null}
        <a href={mailto} className={buttonClass(mailConfigured ? "secondary" : "primary")}>
          <Icon name="mail" size={16} />
          Im Mailprogramm öffnen
        </a>
      </div>
    </form>
  );
}
