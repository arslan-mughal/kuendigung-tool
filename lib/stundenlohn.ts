/**
 * Stundenlohn ↔ Monatsgehalt Umrechnung, plus Überstundenvergütung.
 *
 * Umrechnungsfaktor: 52 Wochen / 12 Monate ≈ 4,33 Wochen pro Monat — die
 * gängige Konvention in deutschen Gehaltsrechnern (statt der theoretisch
 * exakteren 52,14, die in der Praxis kaum verwendet wird und eine
 * Scheingenauigkeit vorgäuschen würde).
 *
 * WICHTIG zu Überstunden: Es gibt in Deutschland KEINEN allgemeinen
 * gesetzlichen Anspruch auf einen Überstundenzuschlag (anders als z. B. in
 * den USA). Ob und in welcher Höhe Überstunden zusätzlich vergütet werden,
 * regelt ausschließlich der Arbeits- oder Tarifvertrag. Viele Verträge
 * enthalten Abgeltungsklauseln ("Überstunden sind mit dem Gehalt
 * abgegolten") — nach BAG-Rechtsprechung sind solche Klauseln nur wirksam,
 * wenn sie eine maximale Stundenzahl konkret benennen. Dieser Rechner
 * berechnet nur die Vergütung nach den von Ihnen eingegebenen Werten, nicht
 * ob Ihnen überhaupt ein Zuschlag zusteht.
 */

const WOCHEN_PRO_MONAT = 52 / 12; // ≈ 4,33

/**
 * Gesetzlicher Mindestlohn nach MiLoG. Ändert sich per Verordnung, zuletzt
 * zum 01.01.2026 — bei einer Aktualisierung dieser Datei prüfen, ob ein
 * neuer Wert der Mindestlohnkommission vorliegt.
 */
export const AKTUELLER_MINDESTLOHN = 13.9; // ab 01.01.2026; ab 01.01.2027 geplant: 14,60 €

export function monatsgehaltZuStundenlohn(
  monatsgehalt: number,
  wochenstunden: number
): number {
  if (wochenstunden <= 0) return 0;
  return monatsgehalt / (wochenstunden * WOCHEN_PRO_MONAT);
}

export function stundenlohnZuMonatsgehalt(
  stundenlohn: number,
  wochenstunden: number
): number {
  return stundenlohn * wochenstunden * WOCHEN_PRO_MONAT;
}

export interface UeberstundenResult {
  grundverguetung: number;
  zuschlag: number;
  gesamt: number;
}

export function berechneUeberstundenverguetung(
  stundenlohn: number,
  anzahlStunden: number,
  zuschlagProzent: number
): UeberstundenResult {
  const grundverguetung = stundenlohn * anzahlStunden;
  const zuschlag = grundverguetung * (zuschlagProzent / 100);
  return {
    grundverguetung,
    zuschlag,
    gesamt: grundverguetung + zuschlag,
  };
}

export function formatEUR(value: number): string {
  return value.toLocaleString("de-DE", {
    style: "currency",
    currency: "EUR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}
