import type { KuendigungsfristReasonCode } from "@/lib/kuendigungsfrist";

export interface EnResultText {
  text: string;
  note?: string;
  legalBasis: string;
}

/**
 * English text for each branch of berechneKuendigungsfrist, keyed by the
 * reasonCode the calculation returns. The calculation logic itself stays
 * German-only (it's German law); this only translates the explanation
 * shown to an English-reading user. Legal citations (§ numbers) are left
 * as-is — they don't translate, they're what someone would search for or
 * show a lawyer.
 */
export const enFristrechnerText: Record<KuendigungsfristReasonCode, EnResultText> = {
  fristlos_abgelaufen: {
    text: "Based on what you entered, the 2-week statutory deadline to declare an immediate termination has already passed.",
    note: "An immediate termination is only valid within 2 weeks of learning of the relevant facts (§ 626(2) BGB). Once that window has passed, only an ordinary termination with the regular notice period remains — unless a new, more recent important reason arises.",
    legalBasis: "§ 626(2) BGB",
  },
  fristlos_ok: {
    text: "An immediate termination takes effect as soon as it's received by the employer — provided an important reason genuinely exists.",
    note: "Important: it must be declared within 2 weeks of learning of the important reason (§ 626(2) BGB). Whether an important reason actually holds up is a legal question with real risk — if it doesn't, your absence could be treated as a breach of contract. Get legal advice before sending an immediate termination.",
    legalBasis: "§ 626 BGB",
  },
  ausbildung_probezeit: {
    text: "During the probationary period of an apprenticeship (Ausbildung), either side can end it at any time, without notice and without giving a reason.",
    legalBasis: "§ 20, § 22(1) BBiG",
  },
  ausbildung_regulaer: {
    text: "After the probationary period, apprentices can only resign with 4 weeks' notice — and only to give up the apprenticeship entirely or switch to a different trade. Not tied to the 15th or month-end, unlike regular employment.",
    note: "For any other reason, only an immediate termination for cause or a mutually agreed termination is possible after probation — German law doesn't provide for ordinary resignation from an apprenticeship for other reasons. It must also be in writing.",
    legalBasis: "§ 22(2) No. 2 BBiG",
  },
  befristet: {
    text: "Fixed-term employment contracts generally cannot be ended with ordinary notice.",
    note: "Ordinary termination of a fixed-term contract is only possible if your contract explicitly allows it. Check your contract for such a clause — without one, early termination is only possible by mutual agreement or for cause (immediate termination).",
    legalBasis: "§ 15(3) TzBfG",
  },
  tarifvertrag: {
    text: "Different notice periods may apply to employment relationships covered by a collective bargaining agreement (Tarifvertrag).",
    note: "Collective agreements can set shorter or longer periods than the statutory default, and aren't necessarily tied to the 15th or month-end. Check the agreement that applies to you, or ask your works council (Betriebsrat).",
    legalBasis: "§ 622(4) BGB",
  },
  probezeit: {
    text: "During the probationary period, a shortened 2-week notice period applies — you can give notice on any calendar day, not just the 15th or month-end.",
    legalBasis: "§ 622(3) BGB",
  },
  grundfrist: {
    text: "Statutory base period: 4 weeks' notice, taking effect on the 15th or the last day of a calendar month.",
    note: "This applies to employees regardless of how long they've worked there. If your contract has a clause applying the employer's longer, tenure-based periods to you too (§ 622(6) BGB), your notice period may be longer — check your contract.",
    legalBasis: "§ 622(1) BGB",
  },
};

/** DD.MM.YYYY — dasselbe Format wie das Eingabefeld und der deutsche Brief. */
export function formatDateEN(date: Date): string {
  return date.toLocaleDateString("de-DE", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}
