"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import type { AufhebungsvertragData } from "@/lib/pdf/AufhebungsvertragDocument";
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
  inputClass,
} from "@/components/tool/form";
import { ClockIcon, DocumentIcon, ScaleIcon } from "@/components/icons";

const AufhebungsvertragPdfButton = dynamic(
  () => import("@/components/pdf/AufhebungsvertragPdfButton"),
  {
    ssr: false,
    loading: () => <PdfLoading />,
  }
);

export default function AufhebungsvertragForm() {
  const [form, setForm] = useState({
    arbeitgeberName: "",
    arbeitgeberAdresse: "",
    arbeitnehmerName: "",
    arbeitnehmerAdresse: "",
    beendigungsdatum: "",
    freistellung: true,
    abfindungBetrag: "",
    zeugnisGewuenscht: true,
    ort: "",
    datum: "",
  });

  // Heutiges Datum erst nach dem Mount setzen — vermeidet Hydration-Abweichungen
  // zwischen Server- und Browser-Zeitzone.
  useEffect(() => {
    setForm((f) => (f.datum ? f : { ...f, datum: todayISO() }));
  }, []);

  const update = (field: keyof typeof form, value: string | boolean) =>
    setForm((f) => ({ ...f, [field]: value }));

  const requiredFilled =
    form.arbeitgeberName &&
    form.arbeitnehmerName &&
    parseISODate(form.beendigungsdatum) &&
    parseISODate(form.datum) &&
    form.ort;

  const requiredChecks = [
    form.arbeitgeberName,
    form.arbeitnehmerName,
    parseISODate(form.beendigungsdatum),
    parseISODate(form.datum),
    form.ort,
  ];
  const filledCount = requiredChecks.filter(Boolean).length;

  const data: AufhebungsvertragData = {
    arbeitgeberName: form.arbeitgeberName,
    arbeitgeberAdresse: form.arbeitgeberAdresse,
    arbeitnehmerName: form.arbeitnehmerName,
    arbeitnehmerAdresse: form.arbeitnehmerAdresse,
    beendigungsdatum: parseISODate(form.beendigungsdatum),
    freistellung: form.freistellung,
    abfindungBetrag: form.abfindungBetrag,
    zeugnisGewuenscht: form.zeugnisGewuenscht,
    ort: form.ort,
    datum: parseISODate(form.datum) ?? new Date(),
  };

  return (
    <div className="space-y-6">
      <Callout tone="danger" title="Bevor Sie unterschreiben:">
        <div className="space-y-2">
          <p>
            <strong>Sperrzeit-Risiko:</strong> Ein Aufhebungsvertrag kann bei der Agentur für Arbeit zu einer Sperrzeit
            beim Arbeitslosengeld von bis zu 12 Wochen führen (§ 159 SGB III), wenn kein wichtiger Grund für die
            einvernehmliche Beendigung vorliegt.
          </p>
          <p>
            <strong>Kein automatisches Widerrufsrecht:</strong> Anders als bei Verbraucherverträgen gibt es für einen
            einmal unterschriebenen Aufhebungsvertrag grundsätzlich keine gesetzliche 14-tägige Bedenkzeit. Prüfen Sie
            den Entwurf sorgfältig, bevor Sie unterschreiben.
          </p>
          <p>
            Lassen Sie sich vor der Unterschrift von der Agentur für Arbeit zur Sperrzeit-Frage und im Zweifel
            anwaltlich beraten.
          </p>
        </div>
      </Callout>

      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] lg:gap-8">
        <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
          <FieldGroup legend="Arbeitgeber" description="Vertragspartei 1." icon={<DocumentIcon size={18} className="text-current" />}>
            <Field label="Firmenname" htmlFor="av-agname">
              <input id="av-agname" value={form.arbeitgeberName} onChange={(e) => update("arbeitgeberName", e.target.value)} className={inputClass} />
            </Field>
            <Field label="Adresse" htmlFor="av-agadresse" optional>
              <input id="av-agadresse" value={form.arbeitgeberAdresse} onChange={(e) => update("arbeitgeberAdresse", e.target.value)} className={inputClass} />
            </Field>
          </FieldGroup>

          <FieldGroup legend="Arbeitnehmer" description="Vertragspartei 2." icon={<ScaleIcon size={18} className="text-current" />}>
            <Field label="Vor- und Nachname" htmlFor="av-anname">
              <input id="av-anname" autoComplete="name" value={form.arbeitnehmerName} onChange={(e) => update("arbeitnehmerName", e.target.value)} className={inputClass} />
            </Field>
            <Field label="Adresse" htmlFor="av-anadresse" optional>
              <input id="av-anadresse" autoComplete="street-address" value={form.arbeitnehmerAdresse} onChange={(e) => update("arbeitnehmerAdresse", e.target.value)} className={inputClass} />
            </Field>
          </FieldGroup>

          <FieldGroup legend="Vertragsdetails" description="Beendigung, Abfindung und Nebenabreden." icon={<ClockIcon size={18} className="text-current" />}>
            <Field label="Beendigungsdatum (TT.MM.JJJJ)" htmlFor="aufhebung-ende">
              <DateInputDE id="aufhebung-ende" value={form.beendigungsdatum} onChange={(iso) => update("beendigungsdatum", iso)} className={inputClass} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Ort (für Unterschrift)" htmlFor="av-ort">
                <input id="av-ort" value={form.ort} onChange={(e) => update("ort", e.target.value)} className={inputClass} />
              </Field>
              <Field label="Datum der Unterschrift" htmlFor="av-datum">
                <DateInputDE id="av-datum" value={form.datum} onChange={(iso) => update("datum", iso)} className={inputClass} />
              </Field>
            </div>
            <Field label="Abfindung in EUR" htmlFor="av-abfindung" optional>
              <input id="av-abfindung" inputMode="decimal" placeholder="z. B. 8.000" value={form.abfindungBetrag} onChange={(e) => update("abfindungBetrag", e.target.value)} className={inputClass} />
            </Field>
            <div className="space-y-2.5">
              <CheckRow checked={form.freistellung} onChange={(c) => update("freistellung", c)}>
                Unwiderrufliche Freistellung bis Beendigungsdatum
              </CheckRow>
              <CheckRow checked={form.zeugnisGewuenscht} onChange={(c) => update("zeugnisGewuenscht", c)}>
                Wohlwollendes qualifiziertes Arbeitszeugnis vereinbaren
              </CheckRow>
            </div>
          </FieldGroup>
        </form>

        <div className="space-y-5 lg:sticky lg:top-6">
          <PaperPreview>
            <p className="mb-3 text-center text-base font-bold text-ink-900">Aufhebungsvertrag</p>
            <p>zwischen</p>
            <p className="font-semibold">{data.arbeitgeberName || <Placeholder>[Arbeitgeber]</Placeholder>}</p>
            <p className="my-1">und</p>
            <p className="mb-3 font-semibold">{data.arbeitnehmerName || <Placeholder>[Arbeitnehmer]</Placeholder>}</p>
            <p>
              Beendigung zum:{" "}
              {data.beendigungsdatum ? data.beendigungsdatum.toLocaleDateString("de-DE") : <Placeholder>[Datum]</Placeholder>}
            </p>
            {data.abfindungBetrag && <p>Abfindung: {data.abfindungBetrag} EUR</p>}
          </PaperPreview>

          <DownloadPanel
            ready={Boolean(requiredFilled)}
            filled={filledCount}
            total={requiredChecks.length}
            disclaimer="Dieser Entwurf ist eine unverbindliche Verhandlungsgrundlage, keine Rechtsberatung und kein fertiger, geprüfter Vertrag. Lassen Sie den finalen Text vor Unterschrift prüfen."
          >
            <AufhebungsvertragPdfButton data={data} />
          </DownloadPanel>
          <LocalNote />
        </div>
      </div>
    </div>
  );
}
