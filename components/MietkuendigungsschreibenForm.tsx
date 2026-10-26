"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { useSearchParams } from "next/navigation";
import type { MietkuendigungLetterData } from "@/lib/pdf/MietkuendigungsschreibenDocument";
import { parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";
import {
  CheckRow,
  DownloadPanel,
  Field,
  FieldGroup,
  LocalNote,
  PaperPreview,
  PdfLoading,
  Placeholder,
  inputClass,
} from "@/components/tool/form";
import { DocumentIcon, KeyIcon, MailIcon } from "@/components/icons";

const MietkuendigungsschreibenPdfButton = dynamic(
  () => import("@/components/pdf/MietkuendigungsschreibenPdfButton"),
  {
    ssr: false,
    loading: () => <PdfLoading />,
  }
);

export default function MietkuendigungsschreibenForm() {
  const searchParams = useSearchParams();
  const terminParam = searchParams.get("kuendigungstermin") ?? "";
  const kuendigungstermin = parseISODate(terminParam) ? terminParam : "";
  const gewerbe = searchParams.get("objektart") === "gewerbe";

  const [form, setForm] = useState({
    absenderName: "",
    absenderStrasse: "",
    absenderPlzOrt: "",
    vermieterName: "",
    vermieterStrasse: "",
    vermieterPlzOrt: "",
    mietobjektAdresse: "",
    ort: "",
    datum: "",
    kuendigungstermin,
    bestaetigungGewuenscht: true,
    uebergabeterminVorschlag: true,
  });

  const update = (field: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [field]: value }));

  // Heutiges Datum erst nach dem Mount setzen — vermeidet Hydration-Abweichungen
  // zwischen Server- und Browser-Zeitzone.
  useEffect(() => {
    setForm((f) => (f.datum ? f : { ...f, datum: todayISO() }));
  }, []);

  const requiredFilled =
    form.absenderName &&
    form.absenderStrasse &&
    form.absenderPlzOrt &&
    form.vermieterName &&
    form.vermieterStrasse &&
    form.vermieterPlzOrt &&
    form.ort &&
    parseISODate(form.datum);

  const requiredChecks = [
    form.absenderName,
    form.absenderStrasse,
    form.absenderPlzOrt,
    form.vermieterName,
    form.vermieterStrasse,
    form.vermieterPlzOrt,
    form.ort,
    parseISODate(form.datum),
  ];
  const filledCount = requiredChecks.filter(Boolean).length;

  const letterData: MietkuendigungLetterData = {
    absenderName: form.absenderName,
    absenderStrasse: form.absenderStrasse,
    absenderPlzOrt: form.absenderPlzOrt,
    vermieterName: form.vermieterName,
    vermieterStrasse: form.vermieterStrasse,
    vermieterPlzOrt: form.vermieterPlzOrt,
    mietobjektAdresse: form.mietobjektAdresse,
    ort: form.ort,
    datum: parseISODate(form.datum) ?? new Date(),
    kuendigungstermin: parseISODate(form.kuendigungstermin),
    bestaetigungGewuenscht: form.bestaetigungGewuenscht,
    uebergabeterminVorschlag: form.uebergabeterminVorschlag,
    gewerbe,
  };

  const g = "miete" as const;

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-8">
      <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
        <FieldGroup legend="Ihre Angaben (Absender)" description="So erscheinen Sie im Briefkopf." icon={<DocumentIcon size={18} className="text-current" />} group={g}>
          <Field label="Vor- und Nachname" htmlFor="mk-name">
            <input id="mk-name" autoComplete="name" value={form.absenderName} onChange={(e) => update("absenderName", e.target.value)} className={inputClass} />
          </Field>
          <Field label="Straße und Hausnummer" htmlFor="mk-strasse">
            <input id="mk-strasse" autoComplete="street-address" value={form.absenderStrasse} onChange={(e) => update("absenderStrasse", e.target.value)} className={inputClass} />
          </Field>
          <Field label="PLZ und Ort" htmlFor="mk-plz">
            <input id="mk-plz" autoComplete="postal-code" value={form.absenderPlzOrt} onChange={(e) => update("absenderPlzOrt", e.target.value)} className={inputClass} />
          </Field>
        </FieldGroup>

        <FieldGroup legend="Ihr Vermieter (Empfänger)" description="Wohin das Schreiben geht." icon={<MailIcon size={18} className="text-current" />} group={g}>
          <Field label="Name / Firma des Vermieters" htmlFor="mk-vname">
            <input id="mk-vname" value={form.vermieterName} onChange={(e) => update("vermieterName", e.target.value)} className={inputClass} />
          </Field>
          <Field label="Straße und Hausnummer" htmlFor="mk-vstrasse">
            <input id="mk-vstrasse" value={form.vermieterStrasse} onChange={(e) => update("vermieterStrasse", e.target.value)} className={inputClass} />
          </Field>
          <Field label="PLZ und Ort" htmlFor="mk-vplz">
            <input id="mk-vplz" value={form.vermieterPlzOrt} onChange={(e) => update("vermieterPlzOrt", e.target.value)} className={inputClass} />
          </Field>
        </FieldGroup>

        <FieldGroup legend="Mietobjekt & Termin" description="Adresse, Ort, Datum und Kündigungstermin." icon={<KeyIcon size={18} className="text-current" />} group={g}>
          <Field label={gewerbe ? "Adresse der Geschäftsräume" : "Adresse der Mietwohnung"} htmlFor="mk-objekt" optional hint="Nur ausfüllen, wenn sie von Ihrer Absenderadresse abweicht.">
            <input id="mk-objekt" value={form.mietobjektAdresse} onChange={(e) => update("mietobjektAdresse", e.target.value)} className={inputClass} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Ort (für Datumszeile)" htmlFor="mk-ort">
              <input id="mk-ort" value={form.ort} onChange={(e) => update("ort", e.target.value)} className={inputClass} />
            </Field>
            <Field label="Datum des Schreibens" htmlFor="mk-datum">
              <DateInputDE id="mk-datum" value={form.datum} onChange={(iso) => update("datum", iso)} className={inputClass} />
            </Field>
          </div>
          <Field
            label="Kündigungstermin (TT.MM.JJJJ)"
            htmlFor="miet-termin"
            hint={
              !form.kuendigungstermin ? (
                <>
                  Noch nicht berechnet?{" "}
                  <a
                    href={gewerbe ? "/gewerbe/gewerbemietkuendigungsfrist-rechner" : "/wohnen/mietkuendigung-rechner"}
                    className="font-medium text-accent-800 underline underline-offset-2"
                  >
                    Jetzt Frist berechnen
                  </a>
                </>
              ) : undefined
            }
          >
            <DateInputDE id="miet-termin" value={form.kuendigungstermin} onChange={(iso) => update("kuendigungstermin", iso)} className={inputClass} />
          </Field>
          <div className="space-y-2.5">
            <CheckRow checked={form.bestaetigungGewuenscht} onChange={(c) => update("bestaetigungGewuenscht", c)}>
              Schriftliche Empfangsbestätigung erbitten
            </CheckRow>
            <CheckRow checked={form.uebergabeterminVorschlag} onChange={(c) => update("uebergabeterminVorschlag", c)}>
              {gewerbe ? "Rückgabetermin vorschlagen" : "Übergabetermin vorschlagen"}
            </CheckRow>
          </div>
        </FieldGroup>
      </form>

      <div className="space-y-5 lg:sticky lg:top-6">
        <PaperPreview>
          <p>{letterData.absenderName || <Placeholder>Ihr Name</Placeholder>}</p>
          <p className="mb-4">{letterData.absenderStrasse}</p>
          <p>{letterData.vermieterName || <Placeholder>Vermieter</Placeholder>}</p>
          <p className="mb-4">{letterData.vermieterStrasse}</p>
          <p className="italic">
            &bdquo;Hiermit kündige ich das mit Ihnen bestehende Mietverhältnis ordentlich und fristgerecht zum{" "}
            {letterData.kuendigungstermin ? letterData.kuendigungstermin.toLocaleDateString("de-DE") : "[Termin]"}
            .&ldquo;
          </p>
        </PaperPreview>

        <DownloadPanel
          ready={Boolean(requiredFilled)}
          filled={filledCount}
          total={requiredChecks.length}
          group={g}
          disclaimer={
            <>
              Diese Seite bietet keine Rechtsberatung. Prüfen Sie insbesondere die Kündigungsfrist und — bei mehreren
              Mietern im Vertrag — dass alle Mieter das Schreiben unterschreiben, bevor Sie es versenden.
              {gewerbe &&
                " Bei Gewerbemietverträgen gehen Kündigungsfrist und Formvorgaben Ihres Vertrags dem Gesetz vor — prüfen Sie diese vor dem Versand."}
            </>
          }
        >
          <MietkuendigungsschreibenPdfButton data={letterData} />
        </DownloadPanel>
        <LocalNote />
      </div>
    </div>
  );
}
