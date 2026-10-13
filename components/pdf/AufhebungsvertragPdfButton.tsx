"use client";

import { PDFDownloadLink } from "@react-pdf/renderer";
import { downloadButtonClass } from "@/components/tool/form";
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
      className={downloadButtonClass("arbeit")}
    >
      {({ loading }) =>
        loading ? "PDF wird erstellt…" : "Entwurf als PDF herunterladen"
      }
    </PDFDownloadLink>
  );
}
