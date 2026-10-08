"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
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
  describedBy,
} from "@/components/admin/ui";
import type { StaticPageField, StaticPageFormState } from "../../static-actions";

type SaveAction = (
  prevState: StaticPageFormState,
  formData: FormData,
) => Promise<StaticPageFormState>;

interface StaticPageFormProps {
  path: string;
  /** Code defaults from lib/static-pages.ts ("" = none, the layout's value applies). */
  defaults: { title: string; description: string };
  /** true = the title is printed exactly as typed, without "| Seitenname". */
  titleAbsolute: boolean;
  siteName: string;
  /** Saved override ("" = none). */
  initial: { metaTitle: string; metaDescription: string };
  action: SaveAction;
}

const IDLE_STATE: StaticPageFormState = { status: "idle" };
const TITLE_MAX = 120;
const DESCRIPTION_MAX = 320;

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClass("primary", "md")}>
      <Icon name="save" size={16} />
      {pending ? "Speichern…" : "Speichern"}
    </button>
  );
}

export default function StaticPageForm({
  path,
  defaults,
  titleAbsolute,
  siteName,
  initial,
  action,
}: StaticPageFormProps) {
  // Controlled inputs: React resets uncontrolled fields after a form action,
  // which would wipe the typed text on a validation error.
  const [metaTitle, setMetaTitle] = useState(initial.metaTitle);
  const [metaDescription, setMetaDescription] = useState(initial.metaDescription);

  const [state, formAction] = useActionState(action, IDLE_STATE);

  const errorFor = (field: StaticPageField): string | undefined => state.fieldErrors?.[field];

  const isCustom = metaTitle.trim() !== "" || metaDescription.trim() !== "";
  const effectiveTitle = metaTitle.trim() || defaults.title;
  const effectiveDescription = metaDescription.trim() || defaults.description;
  const previewTitle = effectiveTitle && !titleAbsolute ? `${effectiveTitle} | ${siteName}` : effectiveTitle;

  return (
    <form action={formAction} noValidate className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
      <input type="hidden" name="path" value={path} />

      <Card>
        <CardHeader
          icon="search"
          title="Meta-Daten"
          description="Leere Felder verwenden den Standardwert. Sind beide leer, wird die Anpassung beim Speichern entfernt."
          action={
            isCustom ? (
              <button
                type="button"
                onClick={() => {
                  setMetaTitle("");
                  setMetaDescription("");
                }}
                className={buttonClass("ghost", "sm")}
              >
                <Icon name="refresh" size={14} />
                Standard
              </button>
            ) : null
          }
        />

        <div className="space-y-6">
          <Field
            id="metaTitle"
            label="Meta Title"
            error={errorFor("metaTitle")}
            hint={
              <>
                {titleAbsolute
                  ? "Wird exakt so ausgegeben."
                  : `Der Seitenname wird automatisch angehängt: „… | ${siteName}“.`}
                <span className="mt-1 block">
                  Standard:{" "}
                  {defaults.title ? (
                    <span className="text-ink-700">{defaults.title}</span>
                  ) : (
                    <em>Titel aus dem Layout</em>
                  )}
                </span>
              </>
            }
          >
            <input
              id="metaTitle"
              name="metaTitle"
              type="text"
              maxLength={TITLE_MAX}
              value={metaTitle}
              onChange={(event) => setMetaTitle(event.target.value)}
              placeholder={defaults.title || "Standard verwenden"}
              aria-invalid={errorFor("metaTitle") ? true : undefined}
              aria-describedby={describedBy("metaTitle", true, Boolean(errorFor("metaTitle")))}
              className={INPUT_CLASS}
            />
            <LengthMeter length={metaTitle.length} min={30} max={60} hardMax={TITLE_MAX} />
          </Field>

          <Field
            id="metaDescription"
            label="Meta Description"
            error={errorFor("metaDescription")}
            hint={
              <>
                Ideal sind 120–160 Zeichen.
                <span className="mt-1 block">
                  Standard:{" "}
                  {defaults.description ? (
                    <span className="text-ink-700">{defaults.description}</span>
                  ) : (
                    <em>Beschreibung aus dem Layout</em>
                  )}
                </span>
              </>
            }
          >
            <textarea
              id="metaDescription"
              name="metaDescription"
              rows={4}
              maxLength={DESCRIPTION_MAX}
              value={metaDescription}
              onChange={(event) => setMetaDescription(event.target.value)}
              placeholder={defaults.description || "Standard verwenden"}
              aria-invalid={errorFor("metaDescription") ? true : undefined}
              aria-describedby={describedBy("metaDescription", true, Boolean(errorFor("metaDescription")))}
              className={INPUT_CLASS}
            />
            <LengthMeter length={metaDescription.length} min={120} max={160} hardMax={DESCRIPTION_MAX} />
          </Field>

          {state.status === "success" && state.message ? <Notice tone="success">{state.message}</Notice> : null}
          {state.status === "error" && state.message ? <Notice tone="error">{state.message}</Notice> : null}

          <div className="flex flex-wrap items-center gap-3 border-t border-ink-100 pt-5">
            <SubmitButton />
            <span className="text-sm text-ink-500">{isCustom ? "Eigene Werte aktiv" : "Standardwerte aktiv"}</span>
          </div>
        </div>
      </Card>

      <div className="space-y-4 lg:sticky lg:top-24">
        <p className="text-sm font-medium text-ink-700">Vorschau in Google</p>
        <SerpPreview
          title={previewTitle}
          path={path}
          description={effectiveDescription}
          placeholderTitle={`${siteName}`}
          placeholderDescription="Es wird die Standard-Beschreibung der Website verwendet."
        />
        <p className="text-xs leading-relaxed text-ink-500">
          Die Vorschau ist eine Annäherung. Google kürzt Titel nach ca. 600 Pixeln und kann Titel und Beschreibung
          selbst umschreiben.
        </p>
      </div>
    </form>
  );
}
