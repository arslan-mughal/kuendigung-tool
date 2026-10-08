import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { formatDateDE, type Kuendigungsart } from "@/lib/kuendigungsfrist";

export interface LetterData {
  absenderName: string;
  absenderStrasse: string;
  absenderPlzOrt: string;
  empfaengerFirma: string;
  empfaengerStrasse: string;
  empfaengerPlzOrt: string;
  ort: string;
  datum: Date;
  kuendigungstermin: Date | null;
  freitextTermin: string;
  kuendigungsart: Kuendigungsart;
  grundFristlos: string;
  bestaetigungGewuenscht: boolean;
  zeugnisGewuenscht: boolean;
  /**
   * Defaults to "arbeitsverhaeltnis" (the original behaviour). "vertrag"
   * switches the wording to a consumer contract with a provider (gym,
   * insurer, telecom, ...) — used by /vertraege/kuendigen/[slug].
   */
  vertragsart?: "arbeitsverhaeltnis" | "vertrag";
  /** Optional Kunden-/Vertragsnummer, only rendered for vertragsart "vertrag". */
  vertragsnummer?: string;
}

const styles = StyleSheet.create({
  page: {
    padding: "2.5cm 2cm 2cm 2.5cm",
    fontSize: 11,
    fontFamily: "Helvetica",
    lineHeight: 1.4,
    color: "#1a1a1a",
  },
  absender: { marginBottom: 40 },
  empfaenger: { marginBottom: 30 },
  ortDatum: { marginBottom: 20, textAlign: "right" },
  betreff: { marginBottom: 20, fontFamily: "Helvetica-Bold" },
  paragraph: { marginBottom: 12 },
  gruss: { marginTop: 30, marginBottom: 50 },
  unterschriftLinie: { marginTop: 0 },
});

export default function KuendigungsschreibenDocument({ data }: { data: LetterData }) {
  // The phrase carries its own "zum" so the fallback can't double it up
  // ("zum zum nächstmöglichen Zeitpunkt" — the date is optional in the form).
  const hatTermin = Boolean(data.kuendigungstermin || data.freitextTermin);
  const terminPhrase = data.kuendigungstermin
    ? `zum ${formatDateDE(data.kuendigungstermin)}`
    : data.freitextTermin
      ? `zum ${data.freitextTermin}`
      : "zum nächstmöglichen Zeitpunkt";

  const istFristlos = data.kuendigungsart === "fristlos";
  const istVertrag = data.vertragsart === "vertrag";
  const vertragsnummer = data.vertragsnummer?.trim();

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.absender}>
          <Text>{data.absenderName}</Text>
          <Text>{data.absenderStrasse}</Text>
          <Text>{data.absenderPlzOrt}</Text>
        </View>

        <View style={styles.empfaenger}>
          <Text>{data.empfaengerFirma}</Text>
          <Text>{data.empfaengerStrasse}</Text>
          <Text>{data.empfaengerPlzOrt}</Text>
        </View>

        <Text style={styles.ortDatum}>
          {data.ort}, den {formatDateDE(data.datum)}
        </Text>

        <Text style={styles.betreff}>
          {istVertrag
            ? `Kündigung meines Vertrags${vertragsnummer ? ` (Kunden-/Vertragsnr. ${vertragsnummer})` : ""} ${terminPhrase}`
            : istFristlos
              ? "Fristlose Kündigung meines Arbeitsverhältnisses"
              : `Kündigung meines Arbeitsverhältnisses ${terminPhrase}`}
        </Text>

        <Text style={styles.paragraph}>Sehr geehrte Damen und Herren,</Text>

        {istVertrag ? (
          <Text style={styles.paragraph}>
            hiermit kündige ich den zwischen uns bestehenden Vertrag
            {vertragsnummer ? ` (Kunden-/Vertragsnummer: ${vertragsnummer})` : ""}{" "}
            ordentlich und fristgerecht {terminPhrase}
            {hatTermin ? ", hilfsweise zum nächstmöglichen Zeitpunkt" : ""}.
          </Text>
        ) : istFristlos ? (
          <Text style={styles.paragraph}>
            hiermit kündige ich mein Arbeitsverhältnis außerordentlich und
            fristlos aus wichtigem Grund
            {data.grundFristlos ? ` (${data.grundFristlos})` : ""}
            {" "}mit sofortiger Wirkung.
          </Text>
        ) : (
          <Text style={styles.paragraph}>
            hiermit kündige ich mein Arbeitsverhältnis ordentlich und
            fristgerecht {terminPhrase}.
          </Text>
        )}

        {data.bestaetigungGewuenscht && (
          <Text style={styles.paragraph}>
            Ich bitte Sie um eine schriftliche Bestätigung des Erhalts dieser
            Kündigung sowie des Beendigungszeitpunkts.
          </Text>
        )}

        {!istVertrag && data.zeugnisGewuenscht && (
          <Text style={styles.paragraph}>
            Für den Beendigungszeitpunkt bitte ich um Ausstellung eines
            qualifizierten Arbeitszeugnisses sowie um Abgeltung meines
            gegebenenfalls verbleibenden Resturlaubs.
          </Text>
        )}

        <Text style={styles.gruss}>Mit freundlichen Grüßen</Text>

        <Text style={styles.unterschriftLinie}>{data.absenderName}</Text>
      </Page>
    </Document>
  );
}
