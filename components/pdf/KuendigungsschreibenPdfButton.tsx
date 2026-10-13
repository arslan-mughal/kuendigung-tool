"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { downloadButtonClass } from "@/components/tool/form";
import KuendigungsschreibenDocument, {
  type LetterData,
} from "@/lib/pdf/KuendigungsschreibenDocument";

export default function KuendigungsschreibenPdfButton({
  data,
}: {
  data: LetterData;
}) {
  return (
    <PDFDownloadLink
      document={<KuendigungsschreibenDocument data={data} />}
      fileName="kuendigungsschreiben.pdf"
      className={downloadButtonClass("arbeit")}
    >
      {({ loading }) =>
        loading ? "PDF wird erstellt…" : "Kündigungsschreiben als PDF herunterladen"
      }
    </PDFDownloadLink>
  );
}
