// Provider deep content — the "genuinely distinct" layer.
//
// Problem: all 30 provider pages share one template (H1 + 3 generic guide
// paragraphs + the same 7 FAQ slots in the same order). To a reviewer that
// reads as programmatic content, and it was the likely driver of the third
// AdSense "Low value content" rejection (28 Nov 2026).
//
// Mechanism: pages with an entry here render provider-specific sections
// (deadline callout, price table, steps, common mistakes, worked example)
// INSTEAD of the generic guide prose from lib/provider-guides.ts. Pages
// without an entry render exactly as before. Section types are generic so
// later pages reuse them; only the content is per-provider.
//
// Facts in each entry must come from the provider's own documents or the
// research files — same rule as the guides and the FAQs. Never invent a
// figure, an address or a deadline. Old prices are NOT shown for EnBW:
// the research (EnBW press release 5 Nov 2026) gives only the new prices
// and the percentage change, so the table shows exactly that — no
// back-computed old prices.

export type DeepSection =
  | { kind: "callout"; heading: string; body: string }
  | {
      kind: "table";
      heading: string;
      intro?: string;
      headers: string[];
      rows: string[][];
      footnote?: string;
    }
  | {
      kind: "steps";
      heading: string;
      intro?: string;
      steps: { title: string; text: string }[];
    }
  | {
      kind: "mistakes";
      heading: string;
      intro?: string;
      items: { title: string; text: string }[];
    }
  | { kind: "example"; heading: string; paragraphs: string[] };

export interface ProviderDeepContent {
  /** Lead paragraphs, replacing the generic guide prose for this slug. */
  lead: string[];
  sections: DeepSection[];
}

export const PROVIDER_DEEP_CONTENT: Record<string, ProviderDeepContent> = {
  // MODEL PAGE (28 Nov 2026): EnBW is the best-verified provider in the
  // energy batch — address, notice periods and the 1 Jan 2027 price rise
  // all come from EnBW's own documents / press release. Judge this page
  // first; the other 29 pages follow the same section types if approved.
  enbw: {
    lead: [
      `Die EnBW ist der Grundversorger in Baden-Württemberg — und zum 1. Januar 2027 erhöht sie die Preise der Grundversorgung: Strom um 3,3 % auf 36,70 ct/kWh, Gas um 8,4 % auf 13,17 ct/kWh (Pressemitteilung vom 5. November 2026). Wer in der Grundversorgung ist, kann wegen dieser Erhöhung ohne Kündigungsfrist sonderkündigen — die Kündigung muss aber bis zum 31. Dezember 2026 bei der EnBW eingegangen sein. Entscheidend ist der Zugang, nicht das Absendedatum.`,
      `Außerhalb der Preiserhöhung gelten die Fristen aus dem eigenen Informationsblatt der EnBW (§ 41 Abs. 3 EnWG, Stand 1. Januar 2026 / 19. Juni 2026): Je nach Tarif beträgt die Mindestlaufzeit 0, 12 oder 18 Monate ab Lieferbeginn; danach ist jederzeit mit vier Wochen Frist kündbar. Die Grundversorgung („EnBW Komfort“ / „EnBW ErdgasPlus“) ist unbefristet und mit 14 Tagen Frist kündbar. Die Kündigung erfolgt in Textform — per Brief, E-Mail oder Fax — und die EnBW bestätigt sie innerhalb einer Woche nach Eingang und nennt dabei das Vertragsende.`,
    ],
    sections: [
      {
        kind: "callout",
        heading: "Sonderkündigung wegen Preiserhöhung: bis 31. Dezember 2026",
        body: `Die Erhöhung betrifft nur die Grundversorgung („EnBW Komfort“ / „EnBW ErdgasPlus“). Andere EnBW-Verträge sind nicht automatisch betroffen — ob Sie in der Grundversorgung sind, steht auf Ihrer Vertragsbestätigung. Bei einer Preiserhöhung können Sie ohne Kündigungsfrist bis zum Tag kündigen, an dem sie wirksam wird (§ 41 Abs. 5 EnWG / § 5 Abs. 3 StromGVV). Für die Erhöhung zum 1. Januar 2027 heißt das: Ihre Kündigung muss bis Donnerstag, 31. Dezember 2026, bei der EnBW eingegangen sein. Schicken Sie sie per Einschreiben oder per E-Mail an kontakt@enbw.com und bewahren Sie den Versandnachweis auf.`,
      },
      {
        kind: "table",
        heading: "Die neuen Grundversorgungspreise ab 1. Januar 2027",
        intro: `Arbeitspreise der EnBW-Grundversorgung nach der Pressemitteilung vom 5. November 2026:`,
        headers: ["Energieart", "Arbeitspreis ab 1. Jan 2027", "Veränderung"],
        rows: [
          ["Strom", "36,70 ct/kWh", "+3,3 %"],
          ["Gas", "13,17 ct/kWh", "+8,4 %"],
        ],
        footnote: `Die Erhöhung gilt für die Grundversorgung. Andere Tarife sind nicht automatisch betroffen.`,
      },
      {
        kind: "steps",
        heading: "So kündigen Sie bei der EnBW",
        intro: `Vier Schritte — in Textform, ohne Begründung:`,
        steps: [
          {
            title: "Weg wählen",
            text: `Brief an EnBW Energie Baden-Württemberg AG, Durlacher Allee 93, 76131 Karlsruhe, E-Mail an kontakt@enbw.com, Fax — oder der Kündigungsbutton beziehungsweise die Online-Kündigung auf enbw.com. Alle Wege sind Textform und damit wirksam. Telefon: 0721 72586-001.`,
          },
          {
            title: "Angaben dazuschreiben",
            text: `Kundennummer und Zählernummer gehören in jedes Schreiben; ohne sie kann die EnBW Ihre Kündigung nicht zuordnen. Den Versandnachweis aufbewahren — er belegt den Zugang.`,
          },
          {
            title: "Frist einhalten",
            text: `Nach der Mindestlaufzeit jederzeit mit vier Wochen Frist; in der Grundversorgung mit 14 Tagen. Bei der Preiserhöhung zum 1. Januar 2027 gilt das Sonderkündigungsrecht: Zugang bis 31. Dezember 2026.`,
          },
          {
            title: "Bestätigung abwarten",
            text: `Die EnBW bestätigt die Kündigung innerhalb einer Woche nach Eingang und nennt dabei das Vertragsende. Kommt keine Bestätigung, fragen Sie nach — die Bestätigung ist Ihr Nachweis.`,
          },
        ],
      },
      {
        kind: "mistakes",
        heading: "Drei Fehler, die bei EnBW häufig passieren",
        items: [
          {
            title: "Beim Anbieterwechsel selbst kündigen",
            text: `Wechseln Sie Strom oder Gas an derselben Adresse, übernimmt in der Regel der neue Anbieter die Kündigung. Kündigen Sie nicht selbst zuerst — sonst kann der Zähler abgestellt werden. Das Schreiben brauchen Sie nur bei einem Umzug, beim Verlassen der Grundversorgung und bei einer Preiserhöhung.`,
          },
          {
            title: "Grundversorgung mit anderen Tarifen verwechseln",
            text: `Die 14-Tage-Frist gilt nur für die Grundversorgung („EnBW Komfort“ / „EnBW ErdgasPlus“). In anderen Tarifen gilt nach der Mindestlaufzeit die Vier-Wochen-Frist. Welcher Tarif es ist, steht auf Ihrer Vertragsbestätigung.`,
          },
          {
            title: "Die Kündigung erst im Januar schicken",
            text: `Das Sonderkündigungsrecht wegen der Preiserhöhung endet mit dem Wirksamwerden der Erhöhung: Die Kündigung muss bis 31. Dezember 2026 bei der EnBW eingegangen sein. Wer sie erst im Januar abschickt, ist an die normalen Fristen gebunden.`,
          },
        ],
      },
      {
        kind: "example",
        heading: "Rechenbeispiel: Was die Fristen konkret bedeuten",
        paragraphs: [
          `Sie sind in der Grundversorgung und kündigen am Sonntag, 10. Januar 2027: Mit 14 Tagen Frist endet Ihr Vertrag am Sonntag, 24. Januar 2027.`,
          `Sie haben einen Tarif mit Mindestlaufzeit und kündigen nach deren Ende ebenfalls am 10. Januar 2027: Mit vier Wochen Frist endet Ihr Vertrag am Sonntag, 7. Februar 2027.`,
          `Sie sind in der Grundversorgung und wollen wegen der Preiserhöhung wechseln: Ihre Kündigung muss bis Donnerstag, 31. Dezember 2026, bei der EnBW eingegangen sein — danach gilt nur noch die normale 14-Tage-Frist.`,
        ],
      },
    ],
  },
};
