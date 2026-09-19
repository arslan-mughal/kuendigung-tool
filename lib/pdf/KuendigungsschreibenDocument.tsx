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
  const terminText = data.kuendigungstermin
    ? formatDateDE(data.kuendigungstermin)
    : data.freitextTermin || "zum nächstmöglichen Zeitpunkt";

  const istFristlos = data.kuendigungsart === "fristlos";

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
          {istFristlos
            ? "Fristlose Kündigung meines Arbeitsverhältnisses"
            : `Kündigung meines Arbeitsverhältnisses zum ${terminText}`}
        </Text>

        <Text style={styles.paragraph}>Sehr geehrte Damen und Herren,</Text>

        {istFristlos ? (
          <Text style={styles.paragraph}>
            hiermit kündige ich mein Arbeitsverhältnis außerordentlich und
            fristlos aus wichtigem Grund
            {data.grundFristlos ? ` (${data.grundFristlos})` : ""}
            {" "}mit sofortiger Wirkung.
          </Text>
        ) : (
          <Text style={styles.paragraph}>
            hiermit kündige ich mein Arbeitsverhältnis ordentlich und
            fristgerecht zum {terminText}.
          </Text>
        )}

        {data.bestaetigungGewuenscht && (
          <Text style={styles.paragraph}>
            Ich bitte Sie um eine schriftliche Bestätigung des Erhalts dieser
            Kündigung sowie des Beendigungszeitpunkts.
          </Text>
        )}

        {data.zeugnisGewuenscht && (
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
