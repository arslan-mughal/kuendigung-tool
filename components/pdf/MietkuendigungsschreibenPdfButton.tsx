"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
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
      className="block w-full text-center rounded-lg bg-accent-600 px-4 py-3 font-medium text-white hover:bg-accent-700"
    >
      {({ loading }) =>
        loading ? "PDF wird erstellt…" : "Kündigungsschreiben als PDF herunterladen"
      }
    </PDFDownloadLink>
  );
}
