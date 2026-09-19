import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";
import { formatDateDE } from "@/lib/kuendigungsfrist";

export interface AufhebungsvertragData {
  arbeitgeberName: string;
  arbeitgeberAdresse: string;
  arbeitnehmerName: string;
  arbeitnehmerAdresse: string;
  beendigungsdatum: Date | null;
  freistellung: boolean;
  abfindungBetrag: string;
  zeugnisGewuenscht: boolean;
  ort: string;
  datum: Date;
}

const styles = StyleSheet.create({
  page: {
    padding: "2.5cm 2cm 2cm 2.5cm",
    fontSize: 10.5,
    fontFamily: "Helvetica",
    lineHeight: 1.4,
    color: "#1a1a1a",
  },
  title: { fontSize: 14, fontFamily: "Helvetica-Bold", marginBottom: 20, textAlign: "center" },
  parteien: { marginBottom: 20 },
  paragraphTitle: { fontFamily: "Helvetica-Bold", marginTop: 14, marginBottom: 4 },
  paragraph: { marginBottom: 6 },
  unterschriften: { marginTop: 50, flexDirection: "row", justifyContent: "space-between" },
  unterschriftBlock: { width: "45%", borderTopWidth: 1, borderTopColor: "#333", paddingTop: 4 },
});

export default function AufhebungsvertragDocument({
  data,
}: {
  data: AufhebungsvertragData;
}) {
  const terminText = data.beendigungsdatum
    ? formatDateDE(data.beendigungsdatum)
    : "[Beendigungsdatum]";

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>Aufhebungsvertrag (Entwurf)</Text>

        <View style={styles.parteien}>
          <Text>zwischen</Text>
          <Text>{data.arbeitgeberName || "[Arbeitgeber]"}</Text>
          <Text>{data.arbeitgeberAdresse}</Text>
          <Text style={{ marginTop: 8 }}>und</Text>
          <Text>{data.arbeitnehmerName || "[Arbeitnehmer]"}</Text>
          <Text>{data.arbeitnehmerAdresse}</Text>
        </View>

        <Text style={styles.paragraphTitle}>§ 1 Beendigung des Arbeitsverhältnisses</Text>
        <Text style={styles.paragraph}>
          Die Parteien sind sich einig, dass das zwischen ihnen bestehende
          Arbeitsverhältnis im gegenseitigen Einvernehmen zum {terminText}{" "}
          endet.
        </Text>

        {data.freistellung && (
          <>
            <Text style={styles.paragraphTitle}>§ 2 Freistellung</Text>
            <Text style={styles.paragraph}>
              Der Arbeitnehmer wird ab sofort bis zur Beendigung des
              Arbeitsverhältnisses unwiderruflich unter Fortzahlung der
              vertragsgemäßen Vergütung von der Arbeitsleistung freigestellt.
              Noch bestehende Urlaubsansprüche werden auf die
              Freistellungsphase angerechnet.
            </Text>
          </>
        )}

        {data.abfindungBetrag && (
          <>
            <Text style={styles.paragraphTitle}>§ 3 Abfindung</Text>
            <Text style={styles.paragraph}>
              Der Arbeitgeber zahlt dem Arbeitnehmer für den Verlust des
              Arbeitsplatzes eine Abfindung in Höhe von {data.abfindungBetrag}{" "}
              EUR brutto gemäß §§ 9, 10 KSchG i. V. m. § 34 EStG, fällig mit
              Beendigung des Arbeitsverhältnisses.
            </Text>
          </>
        )}

        {data.zeugnisGewuenscht && (
          <>
            <Text style={styles.paragraphTitle}>§ 4 Zeugnis</Text>
            <Text style={styles.paragraph}>
              Der Arbeitgeber erteilt dem Arbeitnehmer ein wohlwollendes,
              qualifiziertes Arbeitszeugnis, das sich auf Führung und
              Leistung erstreckt.
            </Text>
          </>
        )}

        <Text style={styles.paragraphTitle}>§ 5 Ausgleichsklausel</Text>
        <Text style={styles.paragraph}>
          Mit Erfüllung dieser Vereinbarung sind sämtliche wechselseitigen
          Ansprüche aus dem Arbeitsverhältnis und dessen Beendigung erledigt,
          gleich ob bekannt oder unbekannt, mit Ausnahme unverfallbarer
          Anwartschaften auf betriebliche Altersversorgung.
        </Text>

        <View style={styles.unterschriften}>
          <View style={styles.unterschriftBlock}>
            <Text>
              {data.ort}, den {formatDateDE(data.datum)}
            </Text>
            <Text style={{ marginTop: 20 }}>{data.arbeitgeberName}</Text>
          </View>
          <View style={styles.unterschriftBlock}>
            <Text>
              {data.ort}, den {formatDateDE(data.datum)}
            </Text>
            <Text style={{ marginTop: 20 }}>{data.arbeitnehmerName}</Text>
          </View>
        </View>
      </Page>
    </Document>
  );
}
