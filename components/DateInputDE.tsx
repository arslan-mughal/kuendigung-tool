"use client";

import { useEffect, useState } from "react";
import { deToISO, isoToDE, normalizeDateInput } from "@/lib/date-de";

interface Props {
  /** Wert als JJJJ-MM-TT ("" = leer/ungültig). */
  value: string;
  onChange: (iso: string) => void;
  id?: string;
  required?: boolean;
  className?: string;
  /** "de" = TT.MM.JJJJ (Standard), "en" = DD.MM.YYYY für die englischen Seiten. */
  locale?: "de" | "en";
  "aria-label"?: string;
}

/**
 * Datumsfeld im deutschen Format TT.MM.JJJJ (statt <input type="date">, dessen
 * Anzeige vom Browser-Locale abhängt und oft US-Format MM/DD/YYYY zeigt).
 * Für das Elternformular bleibt die Schnittstelle ein ISO-String.
 */
export default function DateInputDE({
  value,
  onChange,
  id,
  required,
  className,
  locale = "de",
  "aria-label": ariaLabel,
}: Props) {
  const [text, setText] = useState(() => isoToDE(value));
  const [touched, setTouched] = useState(false);

  // Externe Änderungen (z. B. Vorbelegung aus der URL) in den Text übernehmen —
  // aber nicht überschreiben, was der Nutzer gerade tippt.
  useEffect(() => {
    if (value !== deToISO(text)) setText(isoToDE(value));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);

  const invalid = text !== "" && deToISO(text) === "";
  const message =
    locale === "en"
      ? "Please enter a valid date as DD.MM.YYYY, e.g. 15.03.2026."
      : "Bitte ein gültiges Datum im Format TT.MM.JJJJ eingeben, z. B. 15.03.2026.";

  return (
    <>
      <input
        id={id}
        type="text"
        inputMode="numeric"
        autoComplete="off"
        placeholder={locale === "en" ? "DD.MM.YYYY" : "TT.MM.JJJJ"}
        maxLength={10}
        required={required}
        aria-label={ariaLabel}
        aria-invalid={invalid && touched ? true : undefined}
        value={text}
        suppressHydrationWarning
        ref={(el) => el?.setCustomValidity(invalid ? message : "")}
        onChange={(e) => {
          const next = normalizeDateInput(e.target.value);
          setText(next);
          onChange(deToISO(next));
        }}
        onBlur={() => setTouched(true)}
        className={className ?? "w-full rounded-lg border border-ink-300 px-3 py-2 text-ink-900"}
      />
      {invalid && touched && (
        <p role="alert" className="mt-1 text-xs text-danger-700">
          {message}
        </p>
      )}
    </>
  );
}
