"use client";

import { useActionState, useState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import PillTabs from "@/components/admin/PillTabs";
import PasswordInput from "@/components/admin/PasswordInput";
import { Icon } from "@/components/admin/icons";
import {
  Badge,
  Card,
  CardHeader,
  Field,
  INPUT_CLASS,
  LengthMeter,
  Notice,
  buttonClass,
  describedBy,
} from "@/components/admin/ui";
import {
  changePassword,
  sendTestMail,
  signOutOtherSessions,
  updateSettings,
  type PasswordField,
  type PasswordState,
  type SettingsField,
  type SettingsState,
  type SimpleState,
} from "./actions";

export interface SettingsValues {
  siteName: string;
  tagline: string;
  contactEmail: string;
  metaDescription: string;
  metaKeywords: string;
  googleAnalyticsId: string;
  googleSiteVerification: string;
}

export interface SessionRow {
  id: string;
  current: boolean;
  device: string;
  ip: string;
  createdAt: string;
  lastSeenAt: string;
}

const SETTINGS_IDLE: SettingsState = { status: "idle" };
const PASSWORD_IDLE: PasswordState = { status: "idle" };
const SIMPLE_IDLE: SimpleState = { status: "idle" };

function SubmitButton({
  children,
  pendingLabel,
  form,
  variant = "primary",
}: {
  children: ReactNode;
  pendingLabel: string;
  form?: string;
  variant?: "primary" | "dark" | "secondary";
}) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" form={form} disabled={pending} className={buttonClass(variant, "md")}>
      {pending ? pendingLabel : children}
    </button>
  );
}

/**
 * The settings fields live on three tabs but belong to ONE form: every
 * input points at <form id="settings-form"> through its `form` attribute.
 * Tabs stay mounted, so nothing is lost when switching.
 */
function SettingsSaveBar({ formId, state, isPending }: { formId: string; state: SettingsState; isPending: boolean }) {
  return (
    <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-ink-100 pt-5">
      <button type="submit" form={formId} disabled={isPending} className={buttonClass("primary", "md")}>
        <Icon name="save" size={16} />
        {isPending ? "Speichern…" : "Änderungen speichern"}
      </button>
      {state.status === "success" && state.message ? (
        <p role="status" className="flex items-center gap-2 text-sm text-accent-800">
          <Icon name="check-circle" size={16} />
          {state.message}
        </p>
      ) : null}
      {state.status === "error" && state.message ? (
        <p role="alert" className="flex items-center gap-2 text-sm text-red-700">
          <Icon name="alert-circle" size={16} />
          {state.message}
        </p>
      ) : null}
    </div>
  );
}

export default function SettingsPanels({
  initial,
  mailConfigured,
  mailFrom,
  sessions,
  adminEmail,
}: {
  initial: SettingsValues;
  mailConfigured: boolean;
  mailFrom: string;
  sessions: SessionRow[];
  adminEmail: string;
}) {
  const [values, setValues] = useState<SettingsValues>(initial);
  const [settingsState, settingsAction, settingsPending] = useActionState(updateSettings, SETTINGS_IDLE);
  const [passwordState, passwordAction] = useActionState(changePassword, PASSWORD_IDLE);
  const [sessionsState, sessionsAction] = useActionState(signOutOtherSessions, SIMPLE_IDLE);
  const [mailState, mailAction] = useActionState(sendTestMail, SIMPLE_IDLE);

  const FORM_ID = "settings-form";
  const setField = (field: keyof SettingsValues) => (value: string) =>
    setValues((previous) => ({ ...previous, [field]: value }));
  const errorFor = (field: SettingsField): string | undefined => settingsState.fieldErrors?.[field];
  const pwError = (field: PasswordField): string | undefined => passwordState.fieldErrors?.[field];
  const otherSessions = sessions.filter((session) => !session.current).length;

  function textField(
    field: SettingsField,
    label: string,
    options: { hint?: ReactNode; placeholder?: string; type?: string; optional?: boolean; max?: number } = {},
  ) {
    const error = errorFor(field);
    return (
      <Field id={field} label={label} hint={options.hint} error={error} optional={options.optional}>
        <input
          id={field}
          name={field}
          form={FORM_ID}
          type={options.type ?? "text"}
          value={values[field]}
          onChange={(event) => setField(field)(event.target.value)}
          placeholder={options.placeholder}
          maxLength={options.max}
          aria-invalid={error ? true : undefined}
          aria-describedby={describedBy(field, Boolean(options.hint), Boolean(error))}
          className={INPUT_CLASS}
        />
      </Field>
    );
  }

  const general = (
    <Card>
      <CardHeader icon="globe" title="Branding" description="Erscheint in Header, Footer und Browser-Titeln der ganzen Seite." />
      <div className="grid gap-5 md:grid-cols-2">
        {textField("siteName", "Site-Name", { hint: "Wird an jeden Seitentitel angehängt: „… | Site-Name“.", max: 80 })}
        {textField("tagline", "Tagline", { max: 160, optional: true })}
        <div className="md:col-span-2">
          {textField("contactEmail", "Kontakt-E-Mail", {
            type: "email",
            optional: true,
            placeholder: "kontakt@beispiel.de",
            hint: "Wird im Footer gezeigt und bei E-Mail-Antworten als Reply-To gesetzt.",
          })}
        </div>
      </div>
      <SettingsSaveBar formId={FORM_ID} state={settingsState} isPending={settingsPending} />
    </Card>
  );

  const seo = (
    <Card>
      <CardHeader
        icon="search"
        title="SEO-Standardwerte"
        description="Gelten für jede Seite, die keine eigene Beschreibung hat."
      />
      <div className="space-y-5">
        <Field
          id="metaDescription"
          label="Standard-Meta-Description"
          error={errorFor("metaDescription")}
          hint="Ideal sind 120–160 Zeichen."
        >
          <textarea
            id="metaDescription"
            name="metaDescription"
            form={FORM_ID}
            rows={3}
            maxLength={320}
            value={values.metaDescription}
            onChange={(event) => setField("metaDescription")(event.target.value)}
            aria-invalid={errorFor("metaDescription") ? true : undefined}
            aria-describedby={describedBy("metaDescription", true, Boolean(errorFor("metaDescription")))}
            className={INPUT_CLASS}
          />
          <LengthMeter length={values.metaDescription.length} min={120} max={160} hardMax={320} />
        </Field>
        {textField("metaKeywords", "Meta-Keywords", {
          optional: true,
          max: 500,
          hint: "Kommagetrennt. Google ignoriert dieses Tag seit Jahren, einige andere Dienste lesen es noch aus. Kein Ersatz für gute Inhalte.",
        })}
      </div>
      <SettingsSaveBar formId={FORM_ID} state={settingsState} isPending={settingsPending} />
    </Card>
  );

  const tracking = (
    <Card>
      <CardHeader icon="bar-chart" title="Tracking & Verifizierung" description="Analytics und Search-Console-Anbindung." />
      <div className="grid gap-5 md:grid-cols-2">
        {textField("googleAnalyticsId", "Google Analytics ID", {
          optional: true,
          placeholder: "G-XXXXXXXXXX",
          max: 40,
          hint: "Leer lassen, um Analytics auszuschalten.",
        })}
        {textField("googleSiteVerification", "Search-Console-Verifizierungscode", {
          optional: true,
          placeholder: "nur der Code",
          max: 200,
          hint: "Du kannst auch das komplette <meta>-Tag einfügen; der Code wird automatisch herausgelöst.",
        })}
      </div>
      <SettingsSaveBar formId={FORM_ID} state={settingsState} isPending={settingsPending} />
    </Card>
  );

  const email = (
    <div className="space-y-6">
      <Card>
        <CardHeader
          icon="mail"
          title="E-Mail-Versand"
          description="Antworten aus dem Kontakt-Postfach werden über Resend verschickt."
          action={
            <Badge tone={mailConfigured ? "green" : "red"} dot>
              {mailConfigured ? "Eingerichtet" : "Nicht eingerichtet"}
            </Badge>
          }
        />
        {mailConfigured ? (
          <dl className="grid gap-4 text-sm sm:grid-cols-2">
            <div>
              <dt className="text-ink-500">Absender</dt>
              <dd className="mt-0.5 break-all font-medium text-ink-900">{mailFrom}</dd>
            </div>
            <div>
              <dt className="text-ink-500">Reply-To</dt>
              <dd className="mt-0.5 break-all font-medium text-ink-900">
                {values.contactEmail || "nicht gesetzt (Tab Allgemein)"}
              </dd>
            </div>
          </dl>
        ) : (
          <div className="space-y-3 text-sm text-ink-700">
            <p>Damit Antworten direkt aus dem Admin-Bereich rausgehen, brauchst du einen Resend-Zugang:</p>
            <ol className="list-decimal space-y-1 pl-5">
              <li>Konto auf resend.com anlegen und deine Domain verifizieren.</li>
              <li>API-Key erzeugen.</li>
              <li>
                In <code className="rounded bg-ink-100 px-1 py-0.5 text-xs">.env</code> (und bei deinem Hoster) eintragen:
                <pre className="mt-2 overflow-x-auto rounded-xl bg-ink-900 p-3 text-xs text-ink-100">{`RESEND_API_KEY="re_..."\nMAIL_FROM="MeinKündigungsschreiben <kontakt@deine-domain.de>"`}</pre>
              </li>
              <li>Neu starten bzw. neu deployen.</li>
            </ol>
          </div>
        )}
      </Card>

      <Card>
        <CardHeader icon="send" title="Verbindung testen" description={`Schickt eine Test-Mail an ${adminEmail}.`} />
        <form action={mailAction} className="flex flex-wrap items-center gap-3">
          <SubmitButton pendingLabel="Sende…" variant="secondary">
            <Icon name="send" size={16} />
            Test-E-Mail senden
          </SubmitButton>
          {mailState.status !== "idle" && mailState.message ? (
            <p
              role={mailState.status === "error" ? "alert" : "status"}
              className={`text-sm ${mailState.status === "error" ? "text-red-700" : "text-accent-800"}`}
            >
              {mailState.message}
            </p>
          ) : null}
        </form>
      </Card>
    </div>
  );

  const security = (
    <div className="grid gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader
          icon="key"
          title="Passwort ändern"
          description="Mindestens 12 Zeichen, gemischt aus Buchstaben, Ziffern oder Sonderzeichen."
        />
        <form action={passwordAction} className="space-y-4" noValidate>
          <Field id="currentPassword" label="Aktuelles Passwort" error={pwError("currentPassword")}>
            <PasswordInput
              id="currentPassword"
              name="currentPassword"
              autoComplete="current-password"
              invalid={Boolean(pwError("currentPassword"))}
              describedBy={describedBy("currentPassword", false, Boolean(pwError("currentPassword")))}
            />
          </Field>
          <Field id="newPassword" label="Neues Passwort" error={pwError("newPassword")}>
            <PasswordInput
              id="newPassword"
              name="newPassword"
              autoComplete="new-password"
              invalid={Boolean(pwError("newPassword"))}
              describedBy={describedBy("newPassword", false, Boolean(pwError("newPassword")))}
            />
          </Field>
          <Field id="confirmPassword" label="Neues Passwort wiederholen" error={pwError("confirmPassword")}>
            <PasswordInput
              id="confirmPassword"
              name="confirmPassword"
              autoComplete="new-password"
              invalid={Boolean(pwError("confirmPassword"))}
              describedBy={describedBy("confirmPassword", false, Boolean(pwError("confirmPassword")))}
            />
          </Field>
          {passwordState.status === "success" && passwordState.message ? (
            <Notice tone="success">{passwordState.message}</Notice>
          ) : null}
          {passwordState.status === "error" && passwordState.message ? (
            <Notice tone="error">{passwordState.message}</Notice>
          ) : null}
          <SubmitButton pendingLabel="Ändere…" variant="dark">
            <Icon name="lock" size={16} />
            Passwort ändern
          </SubmitButton>
        </form>
      </Card>

      <Card>
        <CardHeader
          icon="monitor"
          title="Aktive Sitzungen"
          description="Geräte, auf denen dieses Konto gerade angemeldet ist."
        />
        <ul className="divide-y divide-ink-100">
          {sessions.map((session) => (
            <li key={session.id} className="flex items-start gap-3 py-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-ink-100 text-ink-600">
                <Icon name="monitor" size={17} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="flex flex-wrap items-center gap-2 text-sm font-medium text-ink-900">
                  {session.device}
                  {session.current ? <Badge tone="accent">Dieses Gerät</Badge> : null}
                </p>
                <p className="text-xs text-ink-500">
                  IP {session.ip} · angemeldet {session.createdAt} · zuletzt aktiv {session.lastSeenAt}
                </p>
              </div>
            </li>
          ))}
        </ul>
        <form action={sessionsAction} className="mt-4 flex flex-wrap items-center gap-3">
          <button type="submit" disabled={otherSessions === 0} className={buttonClass("secondary", "md")}>
            <Icon name="log-out" size={16} />
            Alle anderen Sitzungen beenden
          </button>
          {sessionsState.status !== "idle" && sessionsState.message ? (
            <p role="status" className="text-sm text-accent-800">
              {sessionsState.message}
            </p>
          ) : null}
        </form>
        <p className="mt-5 rounded-xl bg-ink-50 p-3 text-xs leading-relaxed text-ink-600">
          Sitzungen enden automatisch nach 2 Stunden Inaktivität, spätestens nach 12 Stunden. Beim Schließen des Browsers
          wirst du ebenfalls abgemeldet. Fehlgeschlagene Anmeldungen werden begrenzt.
        </p>
      </Card>
    </div>
  );

  return (
    <>
      {/* Anchor for every settings field's `form` attribute */}
      <form id={FORM_ID} action={settingsAction} />
      <PillTabs
        label="Einstellungen"
        tabs={[
          { id: "general", label: "Allgemein", icon: "globe", content: general },
          { id: "seo", label: "SEO", icon: "search", content: seo },
          { id: "tracking", label: "Tracking", icon: "bar-chart", content: tracking },
          { id: "email", label: "E-Mail", icon: "mail", content: email },
          { id: "security", label: "Sicherheit", icon: "shield", content: security },
        ]}
      />
    </>
  );
}
