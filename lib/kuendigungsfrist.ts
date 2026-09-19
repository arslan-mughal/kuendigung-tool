/**
 * Kündigungsfrist-Berechnung nach § 622 BGB — Arbeitnehmerseitige, ordentliche Kündigung.
 *
 * WICHTIG (siehe auch build-plan): Diese Logik bildet die gesetzliche Regel ab,
 * nicht jeden Einzelfall. Tarifverträge, Betriebsvereinbarungen oder individuelle
 * Vertragsklauseln können abweichende (auch kürzere oder längere) Fristen vorsehen
 * und gehen der gesetzlichen Regel vor. Vor Produktivsetzung von einer Person mit
 * arbeitsrechtlicher Fachkenntnis gegenprüfen lassen.
 *
 * Rechtliche Grundlagen:
 * - § 622 Abs. 1 BGB: Grundfrist für Arbeitnehmer UND Arbeitgeber = 4 Wochen
 *   zum 15. oder zum Ende eines Kalendermonats. Diese Frist gilt für den
 *   Arbeitnehmer unabhängig von der Beschäftigungsdauer, sofern der
 *   Arbeitsvertrag nichts anderes regelt.
 * - § 622 Abs. 2 BGB: Die gestaffelten, längeren Fristen (1–7 Monate je nach
 *   Betriebszugehörigkeit) gelten kraft Gesetz NUR für Kündigungen durch den
 *   ARBEITGEBER. Für den Arbeitnehmer gelten sie nur, wenn der Arbeitsvertrag
 *   dies ausdrücklich so vorsieht (§ 622 Abs. 6 BGB verbietet dann aber eine
 *   längere Frist für den Arbeitnehmer als für den Arbeitgeber).
 * - § 622 Abs. 3 BGB: Während einer vereinbarten Probezeit (max. 6 Monate)
 *   beträgt die Kündigungsfrist 2 Wochen, kündbar zu jedem beliebigen Tag
 *   (nicht nur zum 15. oder Monatsende).
 * - § 622 Abs. 5 BGB: Bei Kleinbetrieben (i.d.R. nicht mehr als 20 Arbeitnehmer)
 *   kann einzelvertraglich eine Frist von mindestens 4 Wochen vereinbart werden,
 *   auch ohne Bindung an den 15./Monatsende-Termin.
 * - Befristete Verträge sind grundsätzlich NICHT ordentlich kündbar, es sei denn,
 *   die ordentliche Kündigung wurde im Vertrag ausdrücklich vereinbart.
 */

export type Vertragsart = "unbefristet" | "befristet";

export interface KuendigungsfristInput {
  /** Datum, an dem das Beschäftigungsverhältnis begonnen hat. */
  beschaeftigungsbeginn: Date;
  /** Unbefristeter oder befristeter Arbeitsvertrag. */
  vertragsart: Vertragsart;
  /** Gilt aktuell noch eine vereinbarte Probezeit? */
  inProbezeit: boolean;
  /** Unterliegt das Arbeitsverhältnis einem Tarifvertrag? */
  tarifvertrag: boolean;
  /**
   * Datum, an dem die Kündigung dem Arbeitgeber zugehen soll (Zugangsdatum,
   * nicht das Datum, an dem der Brief geschrieben wird). Default: heute.
   */
  kuendigungsDatum?: Date;
}

export interface KuendigungsfristResult {
  /** Ob überhaupt ein berechenbares Datum ausgegeben werden kann. */
  berechenbar: boolean;
  /** Frühestmögliches Datum, zu dem die Kündigung wirksam wird. */
  fruehesterTermin?: Date;
  /** Kurze, für Laien verständliche Beschreibung der angewandten Frist. */
  fristText: string;
  /** Zitierte gesetzliche Grundlage. */
  rechtsgrundlage: string;
  /** Zusätzlicher Hinweis/Warnung, falls die automatische Berechnung nicht greift. */
  hinweis?: string;
}

const DAY_MS = 24 * 60 * 60 * 1000;

function addDays(date: Date, days: number): Date {
  const result = new Date(date);
  result.setDate(result.getDate() + days);
  return result;
}

function isMonthEnd(date: Date): boolean {
  const next = new Date(date);
  next.setDate(date.getDate() + 1);
  return next.getMonth() !== date.getMonth();
}

function endOfMonth(year: number, month: number): Date {
  // month is 0-indexed; day 0 of next month = last day of this month
  return new Date(year, month + 1, 0);
}

/**
 * Findet das früheste Datum >= minDate, das entweder der 15. eines Monats
 * oder der letzte Tag eines Monats ist ("zum 15. oder zum Monatsende").
 */
function nextFifteenthOrMonthEnd(minDate: Date): Date {
  const year = minDate.getFullYear();
  const month = minDate.getMonth();
  const fifteenth = new Date(year, month, 15);
  const lastDay = endOfMonth(year, month);

  if (minDate.getDate() <= 15) {
    return fifteenth >= minDate ? fifteenth : lastDay;
  }
  if (minDate <= lastDay) {
    return lastDay;
  }
  // minDate liegt nach dem Monatsende (sollte durch endOfMonth nicht vorkommen),
  // Fallback: nächster Monat, 15.
  return new Date(year, month + 1, 15);
}

export function berechneKuendigungsfrist(
  input: KuendigungsfristInput
): KuendigungsfristResult {
  const heute = input.kuendigungsDatum ?? new Date();
  heute.setHours(0, 0, 0, 0);

  if (input.vertragsart === "befristet") {
    return {
      berechenbar: false,
      fristText:
        "Befristete Arbeitsverträge sind in der Regel nicht ordentlich kündbar.",
      rechtsgrundlage: "§ 15 Abs. 3 TzBfG",
      hinweis:
        "Eine ordentliche Kündigung ist bei befristeten Verträgen nur möglich, wenn dies im Arbeitsvertrag ausdrücklich vereinbart wurde. Prüfen Sie Ihren Vertrag auf eine entsprechende Klausel — ist keine vorhanden, ist eine vorzeitige Beendigung nur einvernehmlich (Aufhebungsvertrag) oder außerordentlich (fristlos, aus wichtigem Grund) möglich.",
    };
  }

  if (input.tarifvertrag) {
    return {
      berechenbar: false,
      fristText:
        "Für tarifgebundene Arbeitsverhältnisse können abweichende Kündigungsfristen gelten.",
      rechtsgrundlage: "§ 622 Abs. 4 BGB",
      hinweis:
        "Tarifverträge können sowohl kürzere als auch längere Fristen als das Gesetz vorsehen, auch ohne Bindung an den 15. oder das Monatsende. Bitte prüfen Sie den für Sie geltenden Tarifvertrag oder fragen Sie beim Betriebs-/Personalrat nach.",
    };
  }

  if (input.inProbezeit) {
    const fruehesterTermin = addDays(heute, 14);
    return {
      berechenbar: true,
      fruehesterTermin,
      fristText:
        "In der Probezeit gilt eine verkürzte Frist von 2 Wochen — kündbar zu jedem beliebigen Kalendertag, nicht nur zum 15. oder Monatsende.",
      rechtsgrundlage: "§ 622 Abs. 3 BGB",
    };
  }

  // Gesetzliche Grundfrist für den Arbeitnehmer: 4 Wochen zum 15. oder Monatsende,
  // unabhängig von der Betriebszugehörigkeit (die gestaffelten längeren Fristen aus
  // § 622 Abs. 2 BGB gelten nur für den Arbeitgeber, sofern der Vertrag nichts anderes regelt).
  const minDate = addDays(heute, 28);
  const fruehesterTermin = nextFifteenthOrMonthEnd(minDate);

  return {
    berechenbar: true,
    fruehesterTermin,
    fristText:
      "Gesetzliche Grundfrist: 4 Wochen zum 15. oder zum Ende eines Kalendermonats.",
    rechtsgrundlage: "§ 622 Abs. 1 BGB",
    hinweis:
      "Diese Frist gilt für Arbeitnehmer unabhängig von der Beschäftigungsdauer. Enthält Ihr Arbeitsvertrag eine Klausel, wonach für Sie dieselben verlängerten Fristen wie für den Arbeitgeber gelten (§ 622 Abs. 6 BGB), kann sich Ihre Frist verlängern — prüfen Sie Ihren Arbeitsvertrag.",
  };
}

export function formatDateDE(date: Date): string {
  return date.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
