"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { parseFaqSchema } from "@/lib/faq-schema";
import PillTabs from "@/components/admin/PillTabs";
import { Icon } from "@/components/admin/icons";
import { SerpPreview } from "@/components/admin/SerpPreview";
import {
  Card,
  CardHeader,
  Field,
  INPUT_CLASS,
  LengthMeter,
  Notice,
  buttonClass,
  describedBy as describedByIds,
} from "@/components/admin/ui";
import type { PageSettingField, PageSettingFormState } from "../actions";

/** Row shape handed over from the server component (all JSON-serialisable). */
export interface PageSettingInitialData {
  slug: string;
  pageName: string;
  metaTitle: string;
  metaDescription: string;
  h1Heading: string;
  /** Direct link to the provider's own online cancellation, or null. */
  onlineCancelUrl: string | null;
  /** Raw JSON column: a FAQPage object, or null. */
  schemaFaqJson: unknown;
}

type SaveAction = (
  prevState: PageSettingFormState,
  formData: FormData,
) => Promise<PageSettingFormState>;

interface AdminPageFormProps {
  /** null = "new" mode. */
  initialData: PageSettingInitialData | null;
  action: SaveAction;
}

const IDLE_STATE: PageSettingFormState = { status: "idle" };
// /admin/pages/new is the create route, /admin/pages/static/... edits existing pages.
const RESERVED_SLUGS: readonly string[] = ["new", "static"];

/* ------------------------------------------------------------------ */
/* FAQ editor format  <->  schema.org FAQPage                          */
/* ------------------------------------------------------------------ */

type FaqEditorItem = { question: string; answer: string };

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/** Stored FAQPage -> the simple `[{question, answer}]` text shown in the editor. */
function faqToEditorText(stored: unknown): string {
  if (stored === null || stored === undefined) return "";
  const schema = parseFaqSchema(stored);
  if (!schema) {
    // Stored value is not a valid FAQPage: show it untouched so nothing is lost.
    return JSON.stringify(stored, null, 2);
  }
  const items: FaqEditorItem[] = schema.mainEntity.map((entry) => ({
    question: entry.name,
    answer: entry.acceptedAnswer.text,
  }));
  return JSON.stringify(items, null, 2);
}

/**
 * Editor text -> the string the server action expects in `schemaFaqJson`.
 * - empty                       -> "" (action stores NULL)
 * - `[{question, answer}, ...]` -> wrapped into a full FAQPage object
 * - anything else (e.g. a pasted FAQPage object, or broken JSON) is passed
 *   through unchanged; the server validates it and reports a readable error.
 */
function editorTextToSchemaJson(
  text: string,
): { ok: true; value: string } | { ok: false; error: string } {
  const trimmed = text.trim();
  if (!trimmed) return { ok: true, value: "" };

  let parsed: unknown;
  try {
    parsed = JSON.parse(trimmed);
  } catch {
    return { ok: true, value: text }; // server reports the syntax error
  }
  if (!Array.isArray(parsed)) return { ok: true, value: text };

  const mainEntity: unknown[] = [];
  for (const [index, item] of parsed.entries()) {
    if (
      !isRecord(item) ||
      typeof item.question !== "string" ||
      typeof item.answer !== "string"
    ) {
      return {
        ok: false,
        error: `Eintrag ${index + 1}: "question" und "answer" müssen Texte sein.`,
      };
    }
    mainEntity.push({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    });
  }

  return {
    ok: true,
    value: JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity,
    }),
  };
}

/** How many questions the editor text currently holds (for the live counter). */
function countFaqItems(text: string): number | null {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  try {
    const parsed: unknown = JSON.parse(trimmed);
    if (Array.isArray(parsed)) return parsed.length;
    if (isRecord(parsed) && Array.isArray(parsed.mainEntity)) return parsed.mainEntity.length;
    return null;
  } catch {
    return null; // invalid JSON
  }
}

/* ------------------------------------------------------------------ */
/* UI                                                                  */
/* ------------------------------------------------------------------ */

function SubmitButton({ isNew }: { isNew: boolean }) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClass("primary", "md")}>
      <Icon name="save" size={16} />
      {pending ? "Speichern…" : isNew ? "Seite anlegen" : "Speichern"}
    </button>
  );
}

export default function AdminPageForm({ initialData, action }: AdminPageFormProps) {
  // Controlled inputs: React resets uncontrolled fields after a form action
  // finishes, which would wipe the user's text on a validation error.
  const [slug, setSlug] = useState(initialData?.slug ?? "");
  const [pageName, setPageName] = useState(initialData?.pageName ?? "");
  const [metaTitle, setMetaTitle] = useState(initialData?.metaTitle ?? "");
  const [metaDescription, setMetaDescription] = useState(initialData?.metaDescription ?? "");
  const [h1Heading, setH1Heading] = useState(initialData?.h1Heading ?? "");
  const [onlineCancelUrl, setOnlineCancelUrl] = useState(initialData?.onlineCancelUrl ?? "");
  const [faqText, setFaqText] = useState(() => faqToEditorText(initialData?.schemaFaqJson));

  // Slug is read-only for existing pages, and also right after a successful
  // create, so a second save cannot spawn an orphan row under a new slug.
  const [slugLocked, setSlugLocked] = useState(initialData !== null);

  async function submitAction(
    prevState: PageSettingFormState,
    formData: FormData,
  ): Promise<PageSettingFormState> {
    const submittedSlug = String(formData.get("slug") ?? "").trim().toLowerCase();

    if (!slugLocked && RESERVED_SLUGS.includes(submittedSlug)) {
      return {
        status: "error",
        message: "Bitte korrigiere die markierten Felder.",
        fieldErrors: { slug: `„${submittedSlug}“ ist reserviert. Bitte einen anderen Slug wählen.` },
      };
    }

    const faq = editorTextToSchemaJson(String(formData.get("faqEditor") ?? ""));
    if (!faq.ok) {
      return {
        status: "error",
        message: "Bitte korrigiere die markierten Felder.",
        fieldErrors: { schemaFaqJson: faq.error },
      };
    }
    formData.delete("faqEditor");
    formData.set("schemaFaqJson", faq.value);

    const result = await action(prevState, formData);

    if (result.status === "success" && !slugLocked) {
      setSlugLocked(true);
      // Make a reload land on the edit page instead of an empty "new" form.
      window.history.replaceState(null, "", `/admin/pages/${encodeURIComponent(submittedSlug)}`);
    }
    return result;
  }

  const [state, formAction] = useActionState(submitAction, IDLE_STATE);

  const errorFor = (field: PageSettingField): string | undefined => state.fieldErrors?.[field];
  const ids = (id: string, field: PageSettingField, hasHint: boolean) =>
    describedByIds(id, hasHint, Boolean(errorFor(field)));

  const faqCount = countFaqItems(faqText);
  const mainTabHasError = (["slug", "pageName", "h1Heading", "metaTitle", "metaDescription"] as const).some((field) =>
    Boolean(errorFor(field)),
  );
  const faqTabHasError = Boolean(errorFor("schemaFaqJson"));

  const mainTab = (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
      <Card>
        <CardHeader icon="file-text" title="Seite & Meta-Daten" description="Adresse, Überschrift und das, was Google anzeigt." />
        <div className="space-y-6">
          <Field
            id="slug"
            label="Slug"
            error={errorFor("slug")}
            hint={
              slugLocked
                ? "Der Slug ist der Schlüssel der Seite und kann nicht geändert werden."
                : "Nur Kleinbuchstaben, Ziffern und einzelne Bindestriche, z. B. arbeitsvertrag-kuendigen."
            }
          >
            <div className="flex items-stretch overflow-hidden rounded-xl border border-ink-300 bg-white focus-within:border-accent-600 aria-[invalid=true]:border-red-400" aria-invalid={errorFor("slug") ? true : undefined}>
              <span className="flex items-center border-r border-ink-200 bg-ink-50 px-3 font-mono text-sm text-ink-500">
                /kuendigung/
              </span>
              <input
                id="slug"
                name="slug"
                type="text"
                required
                maxLength={100}
                readOnly={slugLocked}
                value={slug}
                onChange={(e) => setSlug(e.target.value)}
                autoCapitalize="none"
                autoCorrect="off"
                spellCheck={false}
                placeholder="arbeitsvertrag-kuendigen"
                aria-invalid={errorFor("slug") ? true : undefined}
                aria-describedby={ids("slug", "slug", true)}
                className="min-w-0 flex-1 bg-white px-3 py-2.5 font-mono text-sm text-ink-900 outline-none read-only:cursor-not-allowed read-only:bg-ink-50 read-only:text-ink-500"
              />
            </div>
          </Field>

          <div className="grid gap-6 md:grid-cols-2">
            <Field id="pageName" label="Interner Seitenname" error={errorFor("pageName")} hint="Nur im Admin sichtbar.">
              <input
                id="pageName"
                name="pageName"
                type="text"
                required
                maxLength={120}
                value={pageName}
                onChange={(e) => setPageName(e.target.value)}
                aria-invalid={errorFor("pageName") ? true : undefined}
                aria-describedby={ids("pageName", "pageName", true)}
                className={INPUT_CLASS}
              />
            </Field>
            <Field id="h1Heading" label="H1-Überschrift" error={errorFor("h1Heading")} hint="Die sichtbare Hauptüberschrift.">
              <input
                id="h1Heading"
                name="h1Heading"
                type="text"
                required
                maxLength={200}
                value={h1Heading}
                onChange={(e) => setH1Heading(e.target.value)}
                aria-invalid={errorFor("h1Heading") ? true : undefined}
                aria-describedby={ids("h1Heading", "h1Heading", true)}
                className={INPUT_CLASS}
              />
            </Field>
          </div>

          <Field id="metaTitle" label="Meta Title" error={errorFor("metaTitle")} hint="Wird exakt so als Seitentitel ausgegeben.">
            <input
              id="metaTitle"
              name="metaTitle"
              type="text"
              required
              maxLength={120}
              value={metaTitle}
              onChange={(e) => setMetaTitle(e.target.value)}
              aria-invalid={errorFor("metaTitle") ? true : undefined}
              aria-describedby={ids("metaTitle", "metaTitle", true)}
              className={INPUT_CLASS}
            />
            <LengthMeter length={metaTitle.length} min={30} max={60} hardMax={120} />
          </Field>

          <Field id="metaDescription" label="Meta Description" error={errorFor("metaDescription")} hint="Ideal sind 120–160 Zeichen.">
            <textarea
              id="metaDescription"
              name="metaDescription"
              required
              rows={3}
              maxLength={320}
              value={metaDescription}
              onChange={(e) => setMetaDescription(e.target.value)}
              aria-invalid={errorFor("metaDescription") ? true : undefined}
              aria-describedby={ids("metaDescription", "metaDescription", true)}
              className={INPUT_CLASS}
            />
            <LengthMeter length={metaDescription.length} min={120} max={160} hardMax={320} />
          </Field>

          <Field
            id="onlineCancelUrl"
            label="Online-Kündigung (optional)"
            error={errorFor("onlineCancelUrl")}
            hint="Direkter Link zur Online-Kündigung beim Anbieter, z. B. https://www.netflix.com/cancelplan. Leer lassen, wenn es keinen gibt — dann zeigt die Seite nur den Generator-Link. Für Streaming-Anbieter ist das die Hauptaktion, weil es keine Kündigungsadresse per Post gibt."
          >
            <input
              id="onlineCancelUrl"
              name="onlineCancelUrl"
              type="url"
              maxLength={500}
              value={onlineCancelUrl}
              onChange={(e) => setOnlineCancelUrl(e.target.value)}
              placeholder="https://…"
              autoCapitalize="none"
              autoCorrect="off"
              spellCheck={false}
              aria-invalid={errorFor("onlineCancelUrl") ? true : undefined}
              aria-describedby={ids("onlineCancelUrl", "onlineCancelUrl", true)}
              className={INPUT_CLASS}
            />
          </Field>
        </div>
      </Card>

      <div className="space-y-4 lg:sticky lg:top-24">
        <p className="text-sm font-medium text-ink-700">Vorschau in Google</p>
        <SerpPreview
          title={metaTitle}
          path={`/kuendigung/${slug || "…"}`}
          description={metaDescription}
        />
        <p className="text-xs leading-relaxed text-ink-500">
          Die Vorschau ist eine Annäherung. Google kann Titel und Beschreibung selbst umschreiben.
        </p>
      </div>
    </div>
  );

  const faqTab = (
    <Card className="max-w-4xl">
      <CardHeader
        icon="info"
        title="FAQ-Schema (JSON-LD)"
        description="Optional. Erzeugt die sichtbare FAQ-Liste und das schema.org-FAQPage-Markup."
        action={
          faqCount === null ? (
            <span className="rounded-full bg-red-50 px-2.5 py-0.5 text-xs font-medium text-red-700">Ungültiges JSON</span>
          ) : (
            <span className="rounded-full bg-ink-100 px-2.5 py-0.5 text-xs font-medium text-ink-700">
              {faqCount} {faqCount === 1 ? "Frage" : "Fragen"}
            </span>
          )
        }
      />
      <Field
        id="faqEditor"
        label="Fragen und Antworten"
        error={errorFor("schemaFaqJson")}
        hint={
          <>
            Array aus Fragen und Antworten:{" "}
            <code className="rounded bg-ink-100 px-1 py-0.5 text-ink-700">
              {`[{"question": "...", "answer": "..."}]`}
            </code>
            . Beim Speichern wird daraus automatisch ein schema.org-FAQPage-Objekt gebaut. Leer lassen, um kein
            FAQ-Schema auszugeben.
          </>
        }
      >
        <textarea
          id="faqEditor"
          name="faqEditor"
          rows={16}
          value={faqText}
          onChange={(e) => setFaqText(e.target.value)}
          spellCheck={false}
          placeholder={`[\n  {\n    "question": "Wie lang ist die Kündigungsfrist?",\n    "answer": "..."\n  }\n]`}
          aria-invalid={errorFor("schemaFaqJson") ? true : undefined}
          aria-describedby={ids("faqEditor", "schemaFaqJson", true)}
          className={`${INPUT_CLASS} font-mono`}
        />
      </Field>
    </Card>
  );

  return (
    <form action={formAction} noValidate className="space-y-6">
      <PillTabs
        label="Seiteneinstellungen"
        tabs={[
          { id: "main", label: "Seite & Meta", icon: "file-text", badge: mainTabHasError ? "!" : undefined, content: mainTab },
          { id: "faq", label: "FAQ-Schema", icon: "info", badge: faqTabHasError ? "!" : faqCount ?? undefined, content: faqTab },
        ]}
      />

      <div className="flex flex-wrap items-center gap-4 rounded-2xl border border-ink-200/80 bg-white p-4 shadow-[0_1px_2px_rgba(23,27,21,0.04)]">
        <SubmitButton isNew={!slugLocked} />
        <div className="min-w-0 flex-1">
          {state.status === "success" && state.message ? <Notice tone="success">{state.message}</Notice> : null}
          {state.status === "error" && state.message ? <Notice tone="error">{state.message}</Notice> : null}
        </div>
      </div>
    </form>
  );
}
