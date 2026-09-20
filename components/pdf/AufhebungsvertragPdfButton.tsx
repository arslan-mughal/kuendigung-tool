"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import AufhebungsvertragDocument, {
  type AufhebungsvertragData,
} from "@/lib/pdf/AufhebungsvertragDocument";

export default function AufhebungsvertragPdfButton({
  data,
}: {
  data: AufhebungsvertragData;
}) {
  return (
    <PDFDownloadLink
      document={<AufhebungsvertragDocument data={data} />}
      fileName="aufhebungsvertrag-entwurf.pdf"
      className="block w-full text-center rounded-lg bg-blue-600 px-4 py-3 font-medium text-white hover:bg-blue-700"
    >
      {({ loading }) =>
        loading ? "PDF wird erstellt…" : "Entwurf als PDF herunterladen"
      }
    </PDFDownloadLink>
  );
}
