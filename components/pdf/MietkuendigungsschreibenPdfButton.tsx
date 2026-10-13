"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { downloadButtonClass } from "@/components/tool/form";
import MietkuendigungsschreibenDocument, {
  type MietkuendigungLetterData,
} from "@/lib/pdf/MietkuendigungsschreibenDocument";

export default function MietkuendigungsschreibenPdfButton({
  data,
}: {
  data: MietkuendigungLetterData;
}) {
  return (
    <PDFDownloadLink
      document={<MietkuendigungsschreibenDocument data={data} />}
      fileName="mietkuendigungsschreiben.pdf"
      className={downloadButtonClass("miete")}
    >
      {({ loading }) =>
        loading ? "PDF wird erstellt…" : "Kündigungsschreiben als PDF herunterladen"
      }
    </PDFDownloadLink>
  );
}
