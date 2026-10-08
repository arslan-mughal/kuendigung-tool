import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { formatDateDE } from "@/lib/mietkuendigung";

export interface MietkuendigungLetterData {
  absenderName: string;
  absenderStrasse: string;
  absenderPlzOrt: string;
  vermieterName: string;
  vermieterStrasse: string;
  vermieterPlzOrt: string;
  mietobjektAdresse: string;
  ort: string;
  datum: Date;
  kuendigungstermin: Date | null;
  bestaetigungGewuenscht: boolean;
  uebergabeterminVorschlag: boolean;
  /** true = Geschäftsräume (Gewerbemiete), sonst Wohnung. */
  gewerbe?: boolean;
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
});

export default function MietkuendigungsschreibenDocument({
  data,
}: {
  data: MietkuendigungLetterData;
}) {
  const terminText = data.kuendigungstermin
    ? formatDateDE(data.kuendigungstermin)
    : "zum nächstmöglichen Zeitpunkt";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.absender}>
          <Text>{data.absenderName}</Text>
          <Text>{data.absenderStrasse}</Text>
          <Text>{data.absenderPlzOrt}</Text>
        </View>

        <View style={styles.empfaenger}>
          <Text>{data.vermieterName}</Text>
          <Text>{data.vermieterStrasse}</Text>
          <Text>{data.vermieterPlzOrt}</Text>
        </View>

        <Text style={styles.ortDatum}>
          {data.ort}, den {formatDateDE(data.datum)}
        </Text>

        <Text style={styles.betreff}>
          Kündigung des Mietverhältnisses{data.mietobjektAdresse ? ` für ${data.mietobjektAdresse}` : ""} zum {terminText}
        </Text>

        <Text style={styles.paragraph}>Sehr geehrte Damen und Herren,</Text>

        <Text style={styles.paragraph}>
          hiermit kündige ich das mit Ihnen bestehende Mietverhältnis über
          {data.gewerbe ? "die oben genannten Geschäftsräume" : "die oben genannte Wohnung"}{" "}
          ordentlich und fristgerecht zum{" "}
          {terminText}.
        </Text>

        {data.bestaetigungGewuenscht && (
          <Text style={styles.paragraph}>
            Ich bitte Sie um eine schriftliche Bestätigung des Erhalts
            dieser Kündigung sowie des Beendigungszeitpunkts.
          </Text>
        )}

        {data.uebergabeterminVorschlag && (
          <Text style={styles.paragraph}>
            {data.gewerbe ? "Für die Rückgabe der Mieträume" : "Für die Wohnungsübergabe"} schlage ich einen Termin in der letzten
            Woche vor dem Beendigungszeitpunkt vor. Bitte teilen Sie mir
            einen für Sie passenden Termin mit.
          </Text>
        )}

        <Text style={styles.gruss}>Mit freundlichen Grüßen</Text>

        <Text>{data.absenderName}</Text>
      </Page>
    </Document>
  );
}
