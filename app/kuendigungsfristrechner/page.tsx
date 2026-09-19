import type { Metadata } from "next";
import FristRechnerForm from "@/components/FristRechnerForm";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Kündigungsfrist berechnen (§ 622 BGB) — kostenlos",
  description:
    "Kostenloser Kündigungsfristrechner für Arbeitnehmer: Ermitteln Sie in Sekunden Ihren frühestmöglichen Kündigungstermin nach § 622 BGB.",
  alternates: { canonical: "/kuendigungsfristrechner" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "Kündigungsfristrechner",
  url: `${siteConfig.url}/kuendigungsfristrechner`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description:
    "Berechnet die gesetzliche Kündigungsfrist für Arbeitnehmer nach § 622 BGB.",
};

export default function KuendigungsfristrechnerPage() {
  return (
    <div className="mx-auto max-w-xl px-4 py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <h1 className="text-2xl font-bold text-slate-900 mb-2">
        Kündigungsfrist berechnen
      </h1>
      <p className="text-slate-600 mb-8">
        Ermitteln Sie in wenigen Sekunden, zu welchem Datum Sie Ihr
        Arbeitsverhältnis frühestens ordentlich kündigen können.
      </p>
      <FristRechnerForm />
    </div>
  );
}
