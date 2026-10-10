"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Icon, type IconName } from "@/components/admin/icons";
import PillTabs from "@/components/admin/PillTabs";
import {
  Badge,
  Card,
  CardHeader,
  Field,
  INPUT_CLASS,
  Notice,
  buttonClass,
  cx,
  describedBy,
} from "@/components/admin/ui";
import {
  AD_FORMATS,
  AD_FORMAT_LABEL,
  AD_PLACEMENTS,
  AD_SCOPES,
  PUBLISHER_ID_RE,
  SLOT_ID_RE,
  buildAdsTxt,
  type AdFormat,
  type AdPlacementDef,
  type AdScope,
  type AdsConfig,
  type PlacementConfig,
} from "@/lib/ads-shared";
import { saveMonetization, type MonetizationState } from "./actions";

const IDLE: MonetizationState = { status: "idle" };

function SaveButton() {
  const { pending } = useFormStatus();
  return (
    <button type="submit" disabled={pending} className={buttonClass("primary")}>
      <Icon name="save" size={16} />
      {pending ? "Speichern…" : "Speichern"}
    </button>
  );
}

function Toggle({
  name,
  checked,
  onChange,
  label,
}: {
  name: string;
  checked: boolean;
  onChange: (value: boolean) => void;
  label: string;
}) {
  return (
    <label className="relative inline-flex shrink-0 cursor-pointer items-center">
      <input
        type="checkbox"
        name={name}
        checked={checked}
        onChange={(event) => onChange(event.target.checked)}
        className="peer sr-only"
        aria-label={label}
      />
      <span className="h-6 w-11 rounded-full bg-ink-300 transition-colors peer-checked:bg-accent-600 peer-focus-visible:ring-2 peer-focus-visible:ring-accent-500 peer-focus-visible:ring-offset-2" />
      <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform peer-checked:translate-x-5" />
    </label>
  );
}

/** Tiny schematic of a page with the position highlighted. */
function Wireframe({ scope, area }: { scope: AdScope; area: AdPlacementDef["area"] }) {
  const bar = "rounded bg-ink-200";
  const ad = (on: boolean) =>
    cx(
      "flex items-center justify-center rounded text-[8px] font-bold uppercase tracking-wider",
      on ? "bg-amber-400 text-ink-900" : "border border-dashed border-ink-300 text-transparent",
    );
  return (
    <div aria-hidden="true" className="hidden w-28 shrink-0 space-y-1 self-start rounded-lg border border-ink-200 bg-white p-1.5 sm:block">
      <div className={cx(bar, "h-1.5 w-full bg-ink-300")} />
      <div className={cx(bar, "h-2 w-2/3")} />
      <div className={cx(ad(area === "top"), "h-3.5")}>{area === "top" ? "Ad" : "."}</div>
      {scope === "home" ? (
        <>
          <div className="grid grid-cols-2 gap-1">
            <div className={cx(bar, "h-4")} />
            <div className={cx(bar, "h-4")} />
          </div>
          <div className={cx(ad(area === "middle"), "h-3.5")}>{area === "middle" ? "Ad" : "."}</div>
          <div className="grid grid-cols-2 gap-1">
            <div className={cx(bar, "h-4")} />
            <div className={cx(bar, "h-4")} />
          </div>
        </>
      ) : (
        <>
          <div className={cx(bar, "h-6 bg-accent-100")} />
          <div className={cx(ad(area === "middle"), "h-3")}>{area === "middle" ? "Ad" : "."}</div>
          <div className="grid grid-cols-[1fr_0.55fr] gap-1">
            <div className="space-y-1">
              <div className={cx(bar, "h-1.5")} />
              <div className={cx(bar, "h-1.5 w-4/5")} />
              <div className={cx(bar, "h-1.5")} />
            </div>
            <div className={cx(ad(area === "sidebar"), "h-8")}>{area === "sidebar" ? "Ad" : "."}</div>
          </div>
        </>
      )}
      <div className={cx(ad(area === "bottom"), "h-3.5")}>{area === "bottom" ? "Ad" : "."}</div>
      <div className={cx(bar, "h-2 bg-ink-300")} />
    </div>
  );
}

function CheckRow({ ok, label, hint }: { ok: boolean; label: string; hint?: string }) {
  const icon: IconName = ok ? "check-circle" : "alert-circle";
  return (
    <li className="flex gap-2.5 text-sm">
      <Icon name={icon} size={17} className={cx("mt-0.5 shrink-0", ok ? "text-accent-600" : "text-amber-500")} />
      <div>
        <p className={cx("font-medium", ok ? "text-ink-800" : "text-ink-900")}>{label}</p>
        {hint ? <p className="text-xs text-ink-500">{hint}</p> : null}
      </div>
    </li>
  );
}

export default function MonetizationForm({ initial }: { initial: AdsConfig }) {
  // Controlled state: React 19 resets uncontrolled fields after a form action.
  const [enabled, setEnabled] = useState(initial.enabled);
  const [publisherId, setPublisherId] = useState(initial.publisherId);
  const [consentRequired, setConsentRequired] = useState(initial.consentRequired);
  const [adsTxtExtra, setAdsTxtExtra] = useState(initial.adsTxtExtra);
  const [placements, setPlacements] = useState<Record<string, PlacementConfig>>(() => {
    const map: Record<string, PlacementConfig> = {};
    for (const def of AD_PLACEMENTS) {
      map[def.key] = initial.placements[def.key] ?? { enabled: false, slotId: "", format: def.recommendedFormat };
    }
    return map;
  });
  const [state, formAction] = useActionState(saveMonetization, IDLE);

  const err = (key: string): string | undefined => state.fieldErrors?.[key];
  const patch = (key: string, change: Partial<PlacementConfig>): void =>
    setPlacements((prev) => ({ ...prev, [key]: { ...prev[key], ...change } }));

  const idValid = PUBLISHER_ID_RE.test(publisherId.trim());
  const activeCount = AD_PLACEMENTS.filter(
    (def) => placements[def.key].enabled && SLOT_ID_RE.test(placements[def.key].slotId.trim()),
  ).length;
  const adsTxtPreview = buildAdsTxt({
    enabled,
    publisherId: publisherId.trim(),
    consentRequired,
    adsTxtExtra,
    placements: {},
  });
  const live = enabled && idValid && activeCount > 0;

  const connectTab = (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,22rem)]">
      <Card>
        <CardHeader icon="dollar" title="Google AdSense" description="Verbindung zu deinem AdSense-Konto." />
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4 rounded-xl border border-ink-200 bg-ink-50 p-4">
            <div>
              <p className="font-medium text-ink-900">Werbung auf der Website anzeigen</p>
              <p className="text-sm text-ink-500">Globaler Schalter. Aus = auf keiner Seite wird Werbung geladen.</p>
            </div>
            <Toggle name="enabled" checked={enabled} onChange={setEnabled} label="Werbung aktivieren" />
          </div>

          <Field
            id="publisherId"
            label="Publisher-ID"
            error={err("publisherId")}
            hint="Zu finden in AdSense unter Konto → Kontoinformationen. Format: ca-pub-1234567890123456."
          >
            <input
              id="publisherId"
              name="publisherId"
              value={publisherId}
              onChange={(event) => setPublisherId(event.target.value)}
              placeholder="ca-pub-1234567890123456"
              autoComplete="off"
              spellCheck={false}
              aria-invalid={err("publisherId") ? true : undefined}
              aria-describedby={describedBy("publisherId", true, Boolean(err("publisherId")))}
              className={cx(INPUT_CLASS, "font-mono")}
            />
          </Field>

          <div className="flex items-start justify-between gap-4 rounded-xl border border-ink-200 p-4">
            <div>
              <p className="font-medium text-ink-900">Einwilligung vor dem Laden einholen</p>
              <p className="mt-0.5 text-sm text-ink-500">
                Zeigt ein Banner. Werbung und AdSense-Skript laden erst nach „Akzeptieren“. Für Besucher aus
                Deutschland und der EU dringend empfohlen.
              </p>
            </div>
            <Toggle
              name="consentRequired"
              checked={consentRequired}
              onChange={setConsentRequired}
              label="Einwilligung einholen"
            />
          </div>
          {!consentRequired ? (
            <Notice tone="warning" title="Ohne Einwilligung">
              Werbe-Cookies würden ohne vorherige Zustimmung gesetzt. Das ist nach TDDDG und DSGVO in der Regel nicht
              zulässig, außer du setzt eine eigene, von Google zertifizierte Consent-Lösung ein.
            </Notice>
          ) : null}
        </div>
      </Card>

      <Card>
        <CardHeader title="Status" />
        <ul className="space-y-3">
          <CheckRow
            ok={idValid}
            label="Publisher-ID gültig"
            hint={idValid ? undefined : "Noch nicht eingetragen oder fehlerhaft."}
          />
          <CheckRow ok={enabled} label="Werbung aktiviert" />
          <CheckRow
            ok={activeCount > 0}
            label={`${activeCount} Platzierung${activeCount === 1 ? "" : "en"} aktiv`}
            hint={
              activeCount > 0
                ? undefined
                : "Aktiviere unter „Platzierungen“ mindestens eine Position mit Anzeigenblock-ID."
            }
          />
          <CheckRow ok={consentRequired} label="Einwilligungs-Banner aktiv" />
        </ul>
        <div className="mt-5 rounded-xl bg-ink-50 p-3">
          {live ? (
            <Badge tone="green" dot>
              Werbung ist live (nach dem Speichern)
            </Badge>
          ) : (
            <Badge tone="amber" dot>
              Aktuell wird keine Werbung ausgespielt
            </Badge>
          )}
        </div>
        <p className="mt-3 text-xs text-ink-500">
          Neue AdSense-Konten und Websites werden von Google erst geprüft. Bis zur Freigabe bleiben die Blöcke leer.
        </p>
      </Card>
    </div>
  );

  const placementsTab = (
    <div className="space-y-8">
      {AD_SCOPES.map((scope) => (
        <section key={scope.id} aria-labelledby={`scope-${scope.id}`}>
          <div className="mb-3">
            <h2 id={`scope-${scope.id}`} className="text-base font-semibold text-ink-900">
              {scope.label}
            </h2>
            <p className="text-sm text-ink-500">{scope.description}</p>
          </div>
          <div className="grid gap-4 xl:grid-cols-2">
            {AD_PLACEMENTS.filter((def) => def.scope === scope.id).map((def) => {
              const value = placements[def.key];
              const slotError = err(`slot:${def.key}`);
              return (
                <Card key={def.key} className={cx(value.enabled && "border-accent-300 ring-1 ring-accent-100")}>
                  <div className="flex gap-4">
                    <Wireframe scope={def.scope} area={def.area} />
                    <div className="min-w-0 flex-1 space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <h3 className="font-semibold text-ink-900">{def.label}</h3>
                          <p className="text-xs leading-relaxed text-ink-500">{def.description}</p>
                        </div>
                        <Toggle
                          name={`enabled:${def.key}`}
                          checked={value.enabled}
                          onChange={(on) => patch(def.key, { enabled: on })}
                          label={`${def.label} aktivieren`}
                        />
                      </div>
                      <Field id={`slot-${def.key}`} label="Anzeigenblock-ID" error={slotError}>
                        <input
                          id={`slot-${def.key}`}
                          name={`slot:${def.key}`}
                          value={value.slotId}
                          onChange={(event) => patch(def.key, { slotId: event.target.value })}
                          inputMode="numeric"
                          placeholder="z. B. 1234567890"
                          autoComplete="off"
                          aria-invalid={slotError ? true : undefined}
                          aria-describedby={describedBy(`slot-${def.key}`, false, Boolean(slotError))}
                          className={cx(INPUT_CLASS, "py-2 font-mono")}
                        />
                      </Field>
                      <Field id={`format-${def.key}`} label="Format">
                        <select
                          id={`format-${def.key}`}
                          name={`format:${def.key}`}
                          value={value.format}
                          onChange={(event) => patch(def.key, { format: event.target.value as AdFormat })}
                          className={cx(INPUT_CLASS, "py-2")}
                        >
                          {AD_FORMATS.map((format) => (
                            <option key={format} value={format}>
                              {AD_FORMAT_LABEL[format]}
                              {format === def.recommendedFormat ? " (empfohlen)" : ""}
                            </option>
                          ))}
                        </select>
                      </Field>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );

  const adsTxtTab = (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader icon="file-text" title="ads.txt" description="Wird automatisch unter /ads.txt ausgeliefert." />
        <p className="mb-3 text-sm text-ink-600">
          Die Zeile für Google AdSense wird aus der Publisher-ID erzeugt. Weitere Werbepartner kannst du hier
          zeilenweise ergänzen.
        </p>
        <Field id="adsTxtExtra" label="Zusätzliche Zeilen" optional error={err("adsTxtExtra")}>
          <textarea
            id="adsTxtExtra"
            name="adsTxtExtra"
            rows={6}
            value={adsTxtExtra}
            onChange={(event) => setAdsTxtExtra(event.target.value)}
            placeholder="example-ssp.com, 12345, DIRECT"
            spellCheck={false}
            className={cx(INPUT_CLASS, "font-mono text-xs")}
          />
        </Field>
      </Card>
      <Card>
        <CardHeader
          title="Vorschau"
          action={
            <a href="/ads.txt" target="_blank" rel="noopener noreferrer" className={buttonClass("secondary", "sm")}>
              Live öffnen
              <Icon name="external-link" size={13} />
            </a>
          }
        />
        <pre className="overflow-x-auto rounded-xl bg-ink-900 p-4 text-xs leading-relaxed text-ink-100">
          {adsTxtPreview ?? "# Noch nichts zu veröffentlichen: Publisher-ID eintragen."}
        </pre>
        <p className="mt-3 text-xs text-ink-500">
          Die Datei erscheint erst nach dem Speichern. Google prüft sie nach einigen Tagen.
        </p>
      </Card>
    </div>
  );

  const helpTab = (
    <div className="grid items-start gap-6 lg:grid-cols-2">
      <Card>
        <CardHeader icon="info" title="So richtest du AdSense ein" />
        <ol className="list-decimal space-y-3 pl-5 text-sm leading-relaxed text-ink-700">
          <li>
            Bei <strong>adsense.google.com</strong> anmelden und die Domain als Website hinzufügen.
          </li>
          <li>
            Die Publisher-ID (<code className="rounded bg-ink-100 px-1">ca-pub-…</code>) unter „Konto“ kopieren und im
            Tab „Verbindung“ eintragen.
          </li>
          <li>In AdSense unter „Werbung → Nach Anzeigenblock“ je Position einen Display-Anzeigenblock anlegen.</li>
          <li>
            Aus dem Code des Blocks die Zahl bei <code className="rounded bg-ink-100 px-1">data-ad-slot</code>{" "}
            kopieren und beim passenden Platz eintragen. Auch der ganze Code darf eingefügt werden.
          </li>
          <li>Platzierung einschalten, oben „Werbung anzeigen“ aktivieren, speichern.</li>
          <li>
            <strong>/ads.txt</strong> öffnen und prüfen, dass die Zeile erscheint.
          </li>
        </ol>
      </Card>
      <Card>
        <CardHeader icon="shield" title="Wichtig für Deutschland / EU" />
        <ul className="list-disc space-y-3 pl-5 text-sm leading-relaxed text-ink-700">
          <li>
            Ergänze die <strong>Datenschutzerklärung</strong> um Google AdSense (Cookies, Datenübermittlung,
            Widerruf). Der Platzhalter dafür steht in deiner Datenschutz-Seite.
          </li>
          <li>
            Das eingebaute Banner lädt Werbung erst nach Zustimmung. Es ist{" "}
            <strong>keine von Google zertifizierte Consent-Plattform (TCF)</strong>. Für personalisierte Werbung im
            EWR und UK verlangt Google eine solche. Richte dafür in AdSense unter „Datenschutz &amp; Mitteilungen“
            die kostenlose Google-Lösung ein oder nutze einen zertifizierten Anbieter.
          </li>
          <li>Klicke nie selbst auf deine Anzeigen und bitte niemanden darum. Das führt zur Sperrung.</li>
          <li>Weniger ist mehr: Zu viele Blöcke senken Nutzererlebnis und Rankings. Starte mit 2 bis 3 Positionen.</li>
          <li>Das ist keine Rechtsberatung. Lass die Umsetzung bei Bedarf prüfen.</li>
        </ul>
      </Card>
    </div>
  );

  return (
    <form action={formAction} noValidate>
      <div className="sticky top-16 z-10 -mx-4 mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-ink-200 bg-white/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex items-center gap-3">
          {live ? (
            <Badge tone="green" dot>
              Aktiv
            </Badge>
          ) : (
            <Badge tone="amber" dot>
              Inaktiv
            </Badge>
          )}
          <span className="text-sm text-ink-500">
            {activeCount} von {AD_PLACEMENTS.length} Positionen aktiv
          </span>
        </div>
        <SaveButton />
      </div>

      {state.status === "success" && state.message ? (
        <div className="mb-4">
          <Notice tone="success">{state.message}</Notice>
        </div>
      ) : null}
      {state.status === "error" && state.message ? (
        <div className="mb-4">
          <Notice tone="error">{state.message}</Notice>
        </div>
      ) : null}

      <PillTabs
        label="Monetarisierung"
        tabs={[
          { id: "connect", label: "Verbindung", icon: "key", content: connectTab },
          { id: "placements", label: "Platzierungen", icon: "target", badge: activeCount, content: placementsTab },
          { id: "adstxt", label: "ads.txt", icon: "file-text", content: adsTxtTab },
          { id: "help", label: "Anleitung", icon: "info", content: helpTab },
        ]}
      />
    </form>
  );
}
