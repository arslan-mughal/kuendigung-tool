"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import type { Kuendigungsart } from "@/lib/kuendigungsfrist";
import type { LetterData } from "@/lib/pdf/KuendigungsschreibenDocument";
import { parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";

const KuendigungsschreibenPdfButton = dynamic(
  () => import("@/components/pdf/KuendigungsschreibenPdfButton"),
  {
    ssr: false,
    loading: () => (
      <p className="text-center text-sm text-ink-500 py-3">
        PDF-Modul wird geladen…
      </p>
    ),
  }
);

export interface LetterGeneratorFormProps {
  /** Pre-fills the recipient block (e.g. from a Provider row). */
  defaultRecipient?: {
    name: string;
    street: string;
    /** "PLZ Ort", e.g. "10115 Berlin" */
    postalCodeCity: string;
  };
  /**
   * "arbeitsverhaeltnis" (default) is the original employment-resignation
   * form. "vertrag" adapts labels and hides employment-only options for
   * cancelling a consumer contract with a provider.
   */
  variant?: "arbeitsverhaeltnis" | "vertrag";
}

export default function LetterGeneratorForm({
  defaultRecipient,
  variant = "arbeitsverhaeltnis",
}: LetterGeneratorFormProps = {}) {
  const istVertrag = variant === "vertrag";
  const searchParams = useSearchParams();
  const terminParam = searchParams.get("kuendigungstermin") ?? "";
  const kuendigungstermin = parseISODate(terminParam) ? terminParam : "";
  const kuendigungsartParam: Kuendigungsart = istVertrag
    ? "ordentlich" // fristlos is an employment-law flow; not offered for provider contracts
    : ((searchParams.get("kuendigungsart") as Kuendigungsart | null) ?? "ordentlich");

  const [form, setForm] = useState({
    absenderName: "",
    absenderStrasse: "",
    absenderPlzOrt: "",
    empfaengerFirma: defaultRecipient?.name ?? "",
    empfaengerStrasse: defaultRecipient?.street ?? "",
    empfaengerPlzOrt: defaultRecipient?.postalCodeCity ?? "",
    vertragsnummer: "",
    ort: "",
    datum: todayISO(),
    kuendigungstermin,
    kuendigungsart: kuendigungsartParam,
    grundFristlos: "",
    bestaetigungGewuenscht: true,
    zeugnisGewuenscht: true,
  });

  const update = (
    field: keyof typeof form,
    value: string | boolean | Kuendigungsart
  ) => setForm((f) => ({ ...f, [field]: value }));

  const istFristlos = form.kuendigungsart === "fristlos";

  const requiredFilled =
    form.absenderName &&
    form.absenderStrasse &&
    form.absenderPlzOrt &&
    form.empfaengerFirma &&
    form.empfaengerStrasse &&
    form.empfaengerPlzOrt &&
    form.ort &&
    parseISODate(form.datum);

  const letterData: LetterData = {
    absenderName: form.absenderName,
    absenderStrasse: form.absenderStrasse,
    absenderPlzOrt: form.absenderPlzOrt,
    empfaengerFirma: form.empfaengerFirma,
    empfaengerStrasse: form.empfaengerStrasse,
    empfaengerPlzOrt: form.empfaengerPlzOrt,
    ort: form.ort,
    datum: parseISODate(form.datum) ?? new Date(),
    kuendigungstermin: parseISODate(form.kuendigungstermin),
    freitextTermin: "",
    kuendigungsart: form.kuendigungsart,
    grundFristlos: form.grundFristlos,
    bestaetigungGewuenscht: form.bestaetigungGewuenscht,
    zeugnisGewuenscht: istVertrag ? false : form.zeugnisGewuenscht,
    vertragsart: variant,
    vertragsnummer: istVertrag ? form.vertragsnummer : undefined,
  };

  return (
    <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-10">
      <form className="space-y-4 bg-white rounded-xl border border-ink-200 p-6">
        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-ink-900 mb-1">
            Ihre Angaben (Absender)
          </legend>
          <input
            placeholder="Vor- und Nachname"
            value={form.absenderName}
            onChange={(e) => update("absenderName", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <input
            placeholder="Straße und Hausnummer"
            value={form.absenderStrasse}
            onChange={(e) => update("absenderStrasse", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <input
            placeholder="PLZ und Ort"
            value={form.absenderPlzOrt}
            onChange={(e) => update("absenderPlzOrt", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-ink-900 mb-1">
            {istVertrag ? "Anbieter (Empfänger)" : "Ihr Arbeitgeber (Empfänger)"}
          </legend>
          <input
            placeholder={istVertrag ? "Name des Anbieters" : "Firmenname"}
            value={form.empfaengerFirma}
            onChange={(e) => update("empfaengerFirma", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <input
            placeholder="Straße und Hausnummer"
            value={form.empfaengerStrasse}
            onChange={(e) => update("empfaengerStrasse", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
          <input
            placeholder="PLZ und Ort"
            value={form.empfaengerPlzOrt}
            onChange={(e) => update("empfaengerPlzOrt", e.target.value)}
            className="w-full rounded-lg border border-ink-300 px-3 py-2"
          />
        </fieldset>

        <fieldset className="space-y-3">
          <legend className="text-sm font-semibold text-ink-900 mb-1">
            Brief-Details
          </legend>

          {!istVertrag && (
          <div>
            <label className="block text-xs text-ink-600 mb-1">Art der Kündigung</label>
            <div className="flex gap-4">
              {(["ordentlich", "fristlos"] as const).map((art) => (
                <label key={art} className="flex items-center gap-2 text-sm text-ink-700">
                  <input
                    type="radio"
                    name="kuendigungsart-brief"
                    checked={form.kuendigungsart === art}
                    onChange={() => update("kuendigungsart", art)}
                  />
                  {art === "ordentlich" ? "Ordentlich" : "Fristlos"}
                </label>
              ))}
            </div>
          </div>
          )}

          {istVertrag && (
            <div>
              <label className="block text-xs text-ink-600 mb-1">
                Kunden- bzw. Vertragsnummer (optional)
              </label>
              <input
                placeholder="z. B. 123456789"
                value={form.vertragsnummer}
                onChange={(e) => update("vertragsnummer", e.target.value)}
                className="w-full rounded-lg border border-ink-300 px-3 py-2"
              />
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              placeholder="Ort (für Datumszeile)"
              value={form.ort}
              onChange={(e) => update("ort", e.target.value)}
              className="rounded-lg border border-ink-300 px-3 py-2"
            />
            <div>
              <DateInputDE
                aria-label="Datum des Schreibens"
                value={form.datum}
                onChange={(iso) => update("datum", iso)}
                className="w-full rounded-lg border border-ink-300 px-3 py-2"
              />
            </div>
          </div>

          {istFristlos ? (
            <div>
              <label className="block text-xs text-ink-600 mb-1">
                Wichtiger Grund (optional, wird in Klammern ergänzt)
              </label>
              <input
                placeholder="z. B. mehrfach ausbleibende Gehaltszahlung"
                value={form.grundFristlos}
                onChange={(e) => update("grundFristlos", e.target.value)}
                className="w-full rounded-lg border border-ink-300 px-3 py-2"
              />
            </div>
          ) : (
            <div>
              <label htmlFor="brief-termin" className="block text-xs text-ink-600 mb-1">
                Kündigungstermin (TT.MM.JJJJ)
              </label>
              <DateInputDE
                id="brief-termin"
                value={form.kuendigungstermin}
                onChange={(iso) => update("kuendigungstermin", iso)}
                className="w-full rounded-lg border border-ink-300 px-3 py-2"
              />
              {!form.kuendigungstermin && !istVertrag && (
                <p className="mt-1 text-xs text-ink-500">
                  Noch nicht berechnet?{" "}
                  <a href="/arbeitsrecht/kuendigungsfrist-rechner" className="text-accent-600 underline">
                    Jetzt Frist berechnen
                  </a>
                </p>
              )}
              {!form.kuendigungstermin && istVertrag && (
                <p className="mt-1 text-xs text-ink-500">
                  Leer lassen, um zum nächstmöglichen Zeitpunkt zu kündigen.
                </p>
              )}
            </div>
          )}

          <label className="flex items-center gap-2 text-sm text-ink-700">
            <input
              type="checkbox"
              checked={form.bestaetigungGewuenscht}
              onChange={(e) => update("bestaetigungGewuenscht", e.target.checked)}
            />
            Schriftliche Empfangsbestätigung erbitten
          </label>
          {!istVertrag && (
          <label className="flex items-center gap-2 text-sm text-ink-700">
            <input
              type="checkbox"
              checked={form.zeugnisGewuenscht}
              onChange={(e) => update("zeugnisGewuenscht", e.target.checked)}
            />
            Qualifiziertes Arbeitszeugnis &amp; Resturlaubsabgeltung erbitten
          </label>
          )}
        </fieldset>
      </form>

      <div className="space-y-4 lg:sticky lg:top-6">
        <div className="rounded-xl border border-ink-200 bg-white p-6 text-sm text-ink-600 min-h-[300px]">
          <p className="font-medium text-ink-900 mb-2">Vorschau</p>
          <p>{letterData.absenderName || "Ihr Name"}</p>
          <p>{letterData.absenderStrasse || "Ihre Adresse"}</p>
          <p className="mb-4">{letterData.absenderPlzOrt}</p>
          <p>{letterData.empfaengerFirma || (istVertrag ? "Anbieter" : "Arbeitgeber")}</p>
          <p className="mb-4">{letterData.empfaengerStrasse}</p>
          <p className="mb-4">
            {letterData.ort || "Ort"}, den{" "}
            {letterData.datum.toLocaleDateString("de-DE")}
          </p>
          {istVertrag ? (
            <p className="italic">
              &bdquo;Hiermit kündige ich den zwischen uns bestehenden Vertrag
              ordentlich und fristgerecht{" "}
              {letterData.kuendigungstermin
                ? `zum ${letterData.kuendigungstermin.toLocaleDateString("de-DE")}`
                : "zum nächstmöglichen Zeitpunkt"}
              .&ldquo;
            </p>
          ) : istFristlos ? (
            <p className="italic">
              &bdquo;Hiermit kündige ich mein Arbeitsverhältnis außerordentlich
              und fristlos aus wichtigem Grund
              {form.grundFristlos ? ` (${form.grundFristlos})` : ""} mit
              sofortiger Wirkung.&ldquo;
            </p>
          ) : (
            <p className="italic">
              &bdquo;Hiermit kündige ich mein Arbeitsverhältnis ordentlich und
              fristgerecht zum{" "}
              {letterData.kuendigungstermin
                ? letterData.kuendigungstermin.toLocaleDateString("de-DE")
                : "[Termin]"}
              .&ldquo;
            </p>
          )}
        </div>

        {istFristlos && (
          <p className="text-xs text-amber-800 bg-amber-100 rounded-lg p-3">
            Eine fristlose Kündigung ist rechtlich riskant, wenn der wichtige
            Grund im Streitfall nicht anerkannt wird, und muss innerhalb von 2
            Wochen ab Kenntnis des Grundes erklärt werden (§ 626 Abs. 2 BGB).
            Nutzen Sie bei Unsicherheit den{" "}
            <a href="/arbeitsrecht/kuendigungsfrist-rechner" className="underline">
              Fristrechner
            </a>{" "}
            und lassen Sie sich anwaltlich beraten.
          </p>
        )}

        {requiredFilled ? (
          <KuendigungsschreibenPdfButton data={letterData} />
        ) : (
          <p className="text-center text-sm text-ink-500">
            Bitte füllen Sie alle Pflichtfelder aus, um das PDF herunterzuladen.
          </p>
        )}

        <p className="text-xs text-ink-500">
          Diese Seite bietet keine Rechtsberatung. Prüfen Sie insbesondere die
          Kündigungsfrist und lassen Sie sich bei Unsicherheiten anwaltlich
          beraten.
        </p>
      </div>
    </div>
  );
}
