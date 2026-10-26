"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import type { Kuendigungsart } from "@/lib/kuendigungsfrist";
import type { LetterData } from "@/lib/pdf/KuendigungsschreibenDocument";
import { parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";
import {
  Callout,
  CheckRow,
  DownloadPanel,
  Field,
  FieldGroup,
  LocalNote,
  PaperPreview,
  PdfLoading,
  Placeholder,
  RadioCards,
  inputClass,
} from "@/components/tool/form";
import { DocumentIcon, MailIcon, ClockIcon } from "@/components/icons";

const KuendigungsschreibenPdfButton = dynamic(
  () => import("@/components/pdf/KuendigungsschreibenPdfButton"),
  {
    ssr: false,
    loading: () => <PdfLoading />,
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
    datum: "",
    kuendigungstermin,
    kuendigungsart: kuendigungsartParam,
    grundFristlos: "",
    bestaetigungGewuenscht: true,
    zeugnisGewuenscht: true,
  });

  // Heutiges Datum erst nach dem Mount setzen — vermeidet Hydration-Abweichungen
  // zwischen Server- und Browser-Zeitzone. Die Vorschau zeigt bis dahin "[Datum]".
  useEffect(() => {
    setForm((f) => (f.datum ? f : { ...f, datum: todayISO() }));
  }, []);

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

  const requiredChecks = [
    form.absenderName,
    form.absenderStrasse,
    form.absenderPlzOrt,
    form.empfaengerFirma,
    form.empfaengerStrasse,
    form.empfaengerPlzOrt,
    form.ort,
    parseISODate(form.datum),
  ];
  const filledCount = requiredChecks.filter(Boolean).length;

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

  const g = "arbeit" as const;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-8">
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <FieldGroup legend="Ihre Angaben (Absender)" description="So erscheinen Sie im Briefkopf." icon={<DocumentIcon size={18} className="text-current" />} group={g}>
          <Field label="Vor- und Nachname" htmlFor="lg-name">
            <input id="lg-name" autoComplete="name" value={form.absenderName} onChange={(e) => update("absenderName", e.target.value)} className={inputClass} />
          </Field>
          <Field label="Straße und Hausnummer" htmlFor="lg-strasse">
            <input id="lg-strasse" autoComplete="street-address" value={form.absenderStrasse} onChange={(e) => update("absenderStrasse", e.target.value)} className={inputClass} />
          </Field>
          <Field label="PLZ und Ort" htmlFor="lg-plz">
            <input id="lg-plz" autoComplete="postal-code" value={form.absenderPlzOrt} onChange={(e) => update("absenderPlzOrt", e.target.value)} className={inputClass} />
          </Field>
        </FieldGroup>

        <FieldGroup legend={istVertrag ? "Anbieter (Empfänger)" : "Ihr Arbeitgeber (Empfänger)"} description="Wohin das Schreiben geht." icon={<MailIcon size={18} className="text-current" />} group={g}>
          <Field label={istVertrag ? "Name des Anbieters" : "Firmenname"} htmlFor="lg-firma">
            <input id="lg-firma" value={form.empfaengerFirma} onChange={(e) => update("empfaengerFirma", e.target.value)} className={inputClass} />
          </Field>
          <Field label="Straße und Hausnummer" htmlFor="lg-estrasse">
            <input id="lg-estrasse" value={form.empfaengerStrasse} onChange={(e) => update("empfaengerStrasse", e.target.value)} className={inputClass} />
          </Field>
          <Field label="PLZ und Ort" htmlFor="lg-eplz">
            <input id="lg-eplz" value={form.empfaengerPlzOrt} onChange={(e) => update("empfaengerPlzOrt", e.target.value)} className={inputClass} />
          </Field>
        </FieldGroup>

        <FieldGroup legend="Brief-Details" description="Termin, Ort und Datum des Schreibens." icon={<ClockIcon size={18} className="text-current" />} group={g}>
          {!istVertrag && (
            <RadioCards
              name="kuendigungsart-brief"
              legend="Art der Kündigung"
              value={form.kuendigungsart}
              onChange={(art) => update("kuendigungsart", art)}
              options={[
                { value: "ordentlich", label: "Ordentlich", hint: "mit Frist" },
                { value: "fristlos", label: "Fristlos", hint: "aus wichtigem Grund" },
              ]}
            />
          )}

          {istVertrag && (
            <Field label="Kunden- bzw. Vertragsnummer" htmlFor="lg-vertragsnr" optional>
              <input id="lg-vertragsnr" placeholder="z. B. 123456789" value={form.vertragsnummer} onChange={(e) => update("vertragsnummer", e.target.value)} className={inputClass} />
            </Field>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Ort (für Datumszeile)" htmlFor="lg-ort">
              <input id="lg-ort" value={form.ort} onChange={(e) => update("ort", e.target.value)} className={inputClass} />
            </Field>
            <Field label="Datum des Schreibens" htmlFor="lg-datum">
              <DateInputDE id="lg-datum" value={form.datum} onChange={(iso) => update("datum", iso)} className={inputClass} />
            </Field>
          </div>

          {istFristlos ? (
            <Field label="Wichtiger Grund" htmlFor="lg-grund" optional hint="Wird in Klammern im Schreiben ergänzt.">
              <input id="lg-grund" placeholder="z. B. mehrfach ausbleibende Gehaltszahlung" value={form.grundFristlos} onChange={(e) => update("grundFristlos", e.target.value)} className={inputClass} />
            </Field>
          ) : (
            <Field
              label="Kündigungstermin (TT.MM.JJJJ)"
              htmlFor="brief-termin"
              hint={
                !form.kuendigungstermin ? (
                  istVertrag ? (
                    "Leer lassen, um zum nächstmöglichen Zeitpunkt zu kündigen."
                  ) : (
                    <>
                      Noch nicht berechnet?{" "}
                      <a href="/arbeitsrecht/kuendigungsfrist-rechner" className="font-medium text-accent-800 underline underline-offset-2">
                        Jetzt Frist berechnen
                      </a>
                    </>
                  )
                ) : undefined
              }
            >
              <DateInputDE id="brief-termin" value={form.kuendigungstermin} onChange={(iso) => update("kuendigungstermin", iso)} className={inputClass} />
            </Field>
          )}

          <div className="space-y-2.5">
            <CheckRow checked={form.bestaetigungGewuenscht} onChange={(c) => update("bestaetigungGewuenscht", c)}>
              Schriftliche Empfangsbestätigung erbitten
            </CheckRow>
            {!istVertrag && (
              <CheckRow checked={form.zeugnisGewuenscht} onChange={(c) => update("zeugnisGewuenscht", c)}>
                Qualifiziertes Arbeitszeugnis &amp; Resturlaubsabgeltung erbitten
              </CheckRow>
            )}
          </div>
        </FieldGroup>
      </form>

      <div className="space-y-5 lg:sticky lg:top-6">
        <PaperPreview>
          <p>{letterData.absenderName || <Placeholder>Ihr Name</Placeholder>}</p>
          <p>{letterData.absenderStrasse || <Placeholder>Ihre Adresse</Placeholder>}</p>
          <p className="mb-4">{letterData.absenderPlzOrt}</p>
          <p>{letterData.empfaengerFirma || <Placeholder>{istVertrag ? "Anbieter" : "Arbeitgeber"}</Placeholder>}</p>
          <p className="mb-4">{letterData.empfaengerStrasse}</p>
          <p className="mb-4 text-right">
            {letterData.ort || <Placeholder>Ort</Placeholder>}, den {form.datum ? letterData.datum.toLocaleDateString("de-DE") : "[Datum]"}
          </p>
          {istVertrag ? (
            <p className="italic">
              &bdquo;Hiermit kündige ich den zwischen uns bestehenden Vertrag ordentlich und fristgerecht{" "}
              {letterData.kuendigungstermin ? `zum ${letterData.kuendigungstermin.toLocaleDateString("de-DE")}` : "zum nächstmöglichen Zeitpunkt"}
              .&ldquo;
            </p>
          ) : istFristlos ? (
            <p className="italic">
              &bdquo;Hiermit kündige ich mein Arbeitsverhältnis außerordentlich und fristlos aus wichtigem Grund
              {form.grundFristlos ? ` (${form.grundFristlos})` : ""} mit sofortiger Wirkung.&ldquo;
            </p>
          ) : (
            <p className="italic">
              &bdquo;Hiermit kündige ich mein Arbeitsverhältnis ordentlich und fristgerecht zum{" "}
              {letterData.kuendigungstermin ? letterData.kuendigungstermin.toLocaleDateString("de-DE") : "[Termin]"}
              .&ldquo;
            </p>
          )}
        </PaperPreview>

        {istFristlos && (
          <Callout tone="warning" title="Fristlose Kündigung: Vorsicht">
            Sie ist rechtlich riskant, wenn der wichtige Grund im Streitfall nicht anerkannt wird, und muss innerhalb
            von 2 Wochen ab Kenntnis des Grundes erklärt werden (§ 626 Abs. 2 BGB). Nutzen Sie bei Unsicherheit den{" "}
            <a href="/arbeitsrecht/kuendigungsfrist-rechner" className="font-medium underline">
              Fristrechner
            </a>{" "}
            und lassen Sie sich anwaltlich beraten.
          </Callout>
        )}

        <DownloadPanel
          ready={Boolean(requiredFilled)}
          filled={filledCount}
          total={requiredChecks.length}
          group={g}
          disclaimer="Diese Seite bietet keine Rechtsberatung. Prüfen Sie insbesondere die Kündigungsfrist und lassen Sie sich bei Unsicherheiten anwaltlich beraten."
        >
          <KuendigungsschreibenPdfButton data={letterData} />
        </DownloadPanel>
        <LocalNote />
      </div>
    </div>
  );
}
