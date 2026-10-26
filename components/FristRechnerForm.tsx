"use client";

import { useEffect, useMemo, useState } from "react";
import {
  berechneKuendigungsfrist,
  formatDateDE,
  type KuendigungsfristResult,
  type Kuendigungsart,
  type Vertragsart,
} from "@/lib/kuendigungsfrist";
import { formatDateISO, parseISODate, todayISO } from "@/lib/date-de";
import DateInputDE from "@/components/DateInputDE";
import {
  CheckRow,
  Callout,
  Field,
  LocalNote,
  NextStepLink,
  RadioCards,
  ResultMeta,
  ResultPanel,
  ToolCard,
  inputClass,
  primaryButtonClass,
} from "@/components/tool/form";


export interface FristRechnerValues {
  beschaeftigungsbeginn: string;
  vertragsart: Vertragsart;
  kuendigungsart: Kuendigungsart;
  inProbezeit: boolean;
  tarifvertrag: boolean;
  kuendigungsDatum: string;
  kenntnisDatum: string;
}

interface Props {
  /** Wird aufgerufen, wenn sich ein gültiges Ergebnis ergibt — z.B. um das Datum in den Brief-Generator zu übernehmen. */
  onResult?: (result: KuendigungsfristResult, values: FristRechnerValues) => void;
  /** Wenn true, wird kein "Weiter zum Kündigungsschreiben"-Link angezeigt (z.B. wenn schon eingebettet). */
  hideCallToAction?: boolean;
}

const vertragsartLabels: Record<Vertragsart, string> = {
  unbefristet: "Unbefristet",
  befristet: "Befristet",
  ausbildung: "Ausbildungsverhältnis",
};

export default function FristRechnerForm({ onResult, hideCallToAction }: Props) {
  const [values, setValues] = useState<FristRechnerValues>({
    beschaeftigungsbeginn: "",
    vertragsart: "unbefristet",
    kuendigungsart: "ordentlich",
    inProbezeit: false,
    tarifvertrag: false,
    kuendigungsDatum: "",
    kenntnisDatum: "",
  });
  // Heutiges Datum erst nach dem Mount setzen — vermeidet Hydration-Abweichungen
  // zwischen Server- und Browser-Zeitzone.
  useEffect(() => {
    setValues((v) => (v.kuendigungsDatum ? v : { ...v, kuendigungsDatum: todayISO() }));
  }, []);
  const [submitted, setSubmitted] = useState(false);

  const istFristlos = values.kuendigungsart === "fristlos";

  const result = useMemo(() => {
    if (!submitted) return null;
    if (!istFristlos && !values.beschaeftigungsbeginn) return null;
    const kuendigungsDatum = parseISODate(values.kuendigungsDatum);
    if (!kuendigungsDatum) return null;
    const r = berechneKuendigungsfrist({
      beschaeftigungsbeginn: parseISODate(values.beschaeftigungsbeginn) ?? new Date(),
      vertragsart: values.vertragsart,
      kuendigungsart: values.kuendigungsart,
      inProbezeit: values.inProbezeit,
      tarifvertrag: values.tarifvertrag,
      kuendigungsDatum,
      kenntnisDatum: parseISODate(values.kenntnisDatum) ?? undefined,
    });
    onResult?.(r, values);
    return r;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [submitted, values]);

  return (
    <div className="space-y-6">
      <ToolCard
        step={1}
        title="Ihre Angaben"
        description="Nur die Felder, die für Ihre Kündigungsart nötig sind."
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSubmitted(true);
          }}
          className="space-y-5"
        >
          <RadioCards
            name="kuendigungsart"
            legend="Art der Kündigung"
            value={values.kuendigungsart}
            onChange={(art) => setValues((v) => ({ ...v, kuendigungsart: art }))}
            options={[
              { value: "ordentlich", label: "Ordentlich (regulär)", hint: "mit gesetzlicher Frist" },
              { value: "fristlos", label: "Fristlos (aus wichtigem Grund)", hint: "mit sofortiger Wirkung" },
            ]}
          />

          {!istFristlos && (
            <>
              <Field label="Beschäftigt seit" htmlFor="frist-beginn">
                <DateInputDE
                  id="frist-beginn"
                  required
                  className={inputClass}
                  value={values.beschaeftigungsbeginn}
                  onChange={(iso) => setValues((v) => ({ ...v, beschaeftigungsbeginn: iso }))}
                />
              </Field>

              <RadioCards
                name="vertragsart"
                legend="Vertragsart"
                columns={3}
                value={values.vertragsart}
                onChange={(art) => setValues((v) => ({ ...v, vertragsart: art }))}
                options={(Object.keys(vertragsartLabels) as Vertragsart[]).map((art) => ({
                  value: art,
                  label: vertragsartLabels[art],
                }))}
              />

              <div className="space-y-2.5">
                <CheckRow
                  checked={values.inProbezeit}
                  onChange={(checked) => setValues((v) => ({ ...v, inProbezeit: checked }))}
                >
                  {values.vertragsart === "ausbildung"
                    ? "Ich befinde mich noch in der Probezeit der Ausbildung"
                    : "Ich befinde mich noch in der vereinbarten Probezeit"}
                </CheckRow>

                {values.vertragsart !== "ausbildung" && (
                  <CheckRow
                    checked={values.tarifvertrag}
                    onChange={(checked) => setValues((v) => ({ ...v, tarifvertrag: checked }))}
                  >
                    Für mein Arbeitsverhältnis gilt ein Tarifvertrag
                  </CheckRow>
                )}
              </div>
            </>
          )}

          {istFristlos && (
            <Field
              label="Wann haben Sie vom wichtigen Grund erfahren?"
              htmlFor="frist-kenntnis"
              optional
              hint="Wichtig für die 2-Wochen-Frist nach § 626 Abs. 2 BGB. Leer lassen, wenn nicht relevant."
            >
              <DateInputDE
                id="frist-kenntnis"
                className={inputClass}
                value={values.kenntnisDatum}
                onChange={(iso) => setValues((v) => ({ ...v, kenntnisDatum: iso }))}
              />
            </Field>
          )}

          <Field
            label={istFristlos ? "Datum der Kündigung" : "Geplantes Kündigungsdatum (Zugang beim Arbeitgeber)"}
            htmlFor="frist-datum"
            hint={
              istFristlos
                ? undefined
                : "Gemeint ist das Datum, an dem der Arbeitgeber die Kündigung erhält — nicht das Datum, an dem Sie sie schreiben oder abschicken."
            }
          >
            <DateInputDE
              id="frist-datum"
              required
              className={inputClass}
              value={values.kuendigungsDatum}
              onChange={(iso) => setValues((v) => ({ ...v, kuendigungsDatum: iso }))}
            />
          </Field>

          <button type="submit" className={primaryButtonClass("arbeit")}>
            Kündigungsfrist berechnen
          </button>
          <LocalNote />
        </form>
      </ToolCard>

      {result && (
        <ResultPanel
          group="arbeit"
          label={result.berechenbar ? (istFristlos ? "Wirksam ab" : "Frühestmöglicher Termin") : "Ergebnis"}
          value={
            result.berechenbar ? formatDateDE(result.fruehesterTermin!) : "Automatische Berechnung nicht möglich"
          }
        >
          <ResultMeta>{result.fristText}</ResultMeta>
          <p className="text-sm text-ink-600">Rechtsgrundlage: {result.rechtsgrundlage}</p>
          {result.hinweis && <Callout tone="warning">{result.hinweis}</Callout>}
          {result.berechenbar && !hideCallToAction && (
            <NextStepLink
              href={`/arbeitsrecht/kuendigungsschreiben-generator?beschaeftigungsbeginn=${values.beschaeftigungsbeginn}&kuendigungstermin=${formatDateISO(result.fruehesterTermin!)}&kuendigungsart=${values.kuendigungsart}`}
            >
              Weiter zum Kündigungsschreiben
            </NextStepLink>
          )}
        </ResultPanel>
      )}
    </div>
  );
}
