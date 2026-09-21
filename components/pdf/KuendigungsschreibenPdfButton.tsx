"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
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
      className="block w-full text-center rounded-lg bg-accent-600 px-4 py-3 font-medium text-white hover:bg-accent-700"
    >
      {({ loading }) =>
        loading ? "PDF wird erstellt…" : "Kündigungsschreiben als PDF herunterladen"
      }
    </PDFDownloadLink>
  );
}
