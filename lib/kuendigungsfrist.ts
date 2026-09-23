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
 * - § 626 BGB (fristlose/außerordentliche Kündigung, beide Seiten): möglich aus
 *   wichtigem Grund, wirksam sofort mit Zugang. § 626 Abs. 2 BGB: MUSS innerhalb
 *   von 2 Wochen ab Kenntnis der maßgeblichen Tatsachen erklärt werden
 *   (Ausschlussfrist) — danach ist nur noch eine ordentliche Kündigung möglich.
 * - § 20, § 22 BBiG (Ausbildungsverhältnisse): eigenes Regime, nicht § 622 BGB.
 *   Probezeit (1–4 Monate): jederzeit fristlos und ohne Angabe von Gründen
 *   kündbar. Nach der Probezeit: der Ausbildende kann nur noch außerordentlich
 *   (§ 22 Abs. 2 Nr. 1 BBiG) kündigen; der Azubi kann zusätzlich mit 4 Wochen
 *   Frist kündigen, aber NUR wenn er die Ausbildung aufgeben oder eine andere
 *   Berufsausbildung beginnen will (§ 22 Abs. 2 Nr. 2 BBiG) — keine Bindung an
 *   den 15. oder das Monatsende.
 */

export type Vertragsart = "unbefristet" | "befristet" | "ausbildung";
export type Kuendigungsart = "ordentlich" | "fristlos";

/**
 * Stable, language-independent identifier for which branch of the logic
 * produced a result. Added so non-German UIs (see app/en/) can render
 * their own translated text from structured data instead of depending on
 * the German fristText/hinweis strings below, without needing to touch
 * this calculation logic itself.
 */
export type KuendigungsfristReasonCode =
  | "fristlos_abgelaufen"
  | "fristlos_ok"
  | "ausbildung_probezeit"
  | "ausbildung_regulaer"
  | "befristet"
  | "tarifvertrag"
  | "probezeit"
  | "grundfrist";

export interface KuendigungsfristInput {
  /** Datum, an dem das Beschäftigungsverhältnis begonnen hat. */
  beschaeftigungsbeginn: Date;
  /** Unbefristeter, befristeter Vertrag, oder Ausbildungsverhältnis (eigenes Regime). */
  vertragsart: Vertragsart;
  /** Ordentliche oder fristlose (außerordentliche) Kündigung. */
  kuendigungsart: Kuendigungsart;
  /** Gilt aktuell noch eine vereinbarte Probezeit? */
  inProbezeit: boolean;
  /** Unterliegt das Arbeitsverhältnis einem Tarifvertrag? */
  tarifvertrag: boolean;
  /**
   * Datum, an dem die Kündigung dem Arbeitgeber zugehen soll (Zugangsdatum,
   * nicht das Datum, an dem der Brief geschrieben wird). Default: heute.
   */
  kuendigungsDatum?: Date;
  /**
   * Nur bei kuendigungsart "fristlos": wann wurde von dem wichtigen Grund
   * Kenntnis erlangt? Nötig, um die 2-Wochen-Ausschlussfrist (§ 626 Abs. 2
   * BGB) zu prüfen.
   */
  kenntnisDatum?: Date;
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
  /** Stabiler Code für sprachunabhängige UIs — siehe KuendigungsfristReasonCode. */
  reasonCode: KuendigungsfristReasonCode;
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

  // Fristlose Kündigung gilt unabhängig von der Vertragsart (§ 626 BGB) und
  // wird daher zuerst geprüft.
  if (input.kuendigungsart === "fristlos") {
    let ausschlussfristAbgelaufen = false;
    if (input.kenntnisDatum) {
      const ausschlussfrist = addDays(input.kenntnisDatum, 14);
      if (heute > ausschlussfrist) {
        ausschlussfristAbgelaufen = true;
      }
    }

    if (ausschlussfristAbgelaufen) {
      return {
        berechenbar: false,
        fristText:
          "Die gesetzliche 2-Wochen-Frist zur Erklärung der fristlosen Kündigung ist nach Ihren Angaben bereits abgelaufen.",
        rechtsgrundlage: "§ 626 Abs. 2 BGB",
        hinweis:
          "Eine fristlose Kündigung ist nur innerhalb von 2 Wochen ab Kenntnis der maßgeblichen Tatsachen möglich. Ist diese Frist verstrichen, bleibt nur noch die ordentliche Kündigung mit der regulären Frist — oder ein neuer, aktuellerer wichtiger Grund.",
        reasonCode: "fristlos_abgelaufen",
      };
    }

    return {
      berechenbar: true,
      fruehesterTermin: heute,
      fristText:
        "Eine fristlose Kündigung wird sofort mit Zugang beim Empfänger wirksam — vorausgesetzt, es liegt tatsächlich ein wichtiger Grund vor.",
      rechtsgrundlage: "§ 626 BGB",
      hinweis:
        "Wichtig: Die Kündigung muss innerhalb von 2 Wochen erfolgen, nachdem Sie von dem wichtigen Grund Kenntnis erlangt haben (§ 626 Abs. 2 BGB). Ob im Einzelfall wirklich ein wichtiger Grund vorliegt, ist eine Rechtsfrage mit erheblichem Risiko — hält der Grund im Streitfall nicht stand, kann dies als vertragswidriges Verhalten gewertet werden. Lassen Sie sich vor einer fristlosen Kündigung anwaltlich beraten.",
      reasonCode: "fristlos_ok",
    };
  }

  // Ausbildungsverhältnisse folgen dem BBiG, nicht § 622 BGB — eigener Zweig,
  // vor der allgemeinen befristet/unbefristet-Prüfung.
  if (input.vertragsart === "ausbildung") {
    if (input.inProbezeit) {
      return {
        berechenbar: true,
        fruehesterTermin: heute,
        fristText:
          "Während der Probezeit im Ausbildungsverhältnis kann jederzeit fristlos und ohne Angabe von Gründen gekündigt werden.",
        rechtsgrundlage: "§ 20, § 22 Abs. 1 BBiG",
        reasonCode: "ausbildung_probezeit",
      };
    }

    const fruehesterTermin = addDays(heute, 28);
    return {
      berechenbar: true,
      fruehesterTermin,
      fristText:
        "Nach der Probezeit können Auszubildende nur noch mit 4 Wochen Frist kündigen — und auch das nur, wenn sie die Berufsausbildung aufgeben oder eine andere Berufsausbildung beginnen wollen. Keine Bindung an den 15. oder das Monatsende.",
      rechtsgrundlage: "§ 22 Abs. 2 Nr. 2 BBiG",
      hinweis:
        "Für jeden anderen Grund ist nach der Probezeit nur noch eine fristlose Kündigung aus wichtigem Grund oder ein Aufhebungsvertrag möglich — eine ordentliche Kündigung des Ausbildungsverhältnisses aus sonstigen Gründen sieht das Gesetz nicht vor. Die Kündigung muss außerdem schriftlich erfolgen.",
      reasonCode: "ausbildung_regulaer",
    };
  }

  if (input.vertragsart === "befristet") {
    return {
      berechenbar: false,
      fristText:
        "Befristete Arbeitsverträge sind in der Regel nicht ordentlich kündbar.",
      rechtsgrundlage: "§ 15 Abs. 3 TzBfG",
      hinweis:
        "Eine ordentliche Kündigung ist bei befristeten Verträgen nur möglich, wenn dies im Arbeitsvertrag ausdrücklich vereinbart wurde. Prüfen Sie Ihren Vertrag auf eine entsprechende Klausel — ist keine vorhanden, ist eine vorzeitige Beendigung nur einvernehmlich (Aufhebungsvertrag) oder außerordentlich (fristlos, aus wichtigem Grund) möglich.",
      reasonCode: "befristet",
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
      reasonCode: "tarifvertrag",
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
      reasonCode: "probezeit",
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
    reasonCode: "grundfrist",
  };
}

export function formatDateDE(date: Date): string {
  return date.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
