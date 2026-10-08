import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import NoticePeriodCalculatorForm from "@/components/en/NoticePeriodCalculatorForm";
import FaqSection from "@/components/FaqSection";
import { siteConfig } from "@/lib/site-config";
import PageShell from "@/components/PageShell";
import ToolSidebar from "@/components/ToolSidebar";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata("/en/notice-period-calculator", {
    alternates: {
      canonical: "/en/notice-period-calculator",
      languages: {
        de: `${siteConfig.url}/arbeitsrecht/kuendigungsfrist-rechner`,
        en: `${siteConfig.url}/en/notice-period-calculator`,
      },
    },
  });
}

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "German Notice Period Calculator",
  url: `${siteConfig.url}/en/notice-period-calculator`,
  applicationCategory: "UtilityApplication",
  operatingSystem: "Any (Web-Browser)",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
  description: "Calculates the statutory notice period for employees under § 622 BGB.",
};

const faq = [
  {
    frage: "Does my notice period get longer the longer I've worked there?",
    antwort:
      "No — not for employees. The statutory base period (4 weeks, effective on the 15th or month-end) stays the same regardless of tenure. The longer, tenure-based periods only apply to notice given by the employer, unless your contract explicitly says otherwise.",
  },
  {
    frage: "I'm on an apprenticeship (Ausbildung) — do the same rules apply?",
    antwort:
      "No. Apprenticeships follow the Berufsbildungsgesetz (BBiG), not § 622 BGB — different rules for probation and for resigning afterward. Select \"Apprenticeship\" in the calculator to get the correct result.",
  },
  {
    frage: "Can I use this for an immediate (fristlos) termination?",
    antwort:
      "Yes — select \"Immediate\" and optionally enter when you learned of the important reason. The calculator checks the 2-week deadline under § 626(2) BGB automatically.",
  },
];

export default function NoticePeriodCalculatorPage() {
  return (
    <PageShell
      title="German Notice Period Calculator"
      lead={
        <>
          Find out the earliest date you can legally end your German
        employment contract — for the standard case, probation, an
        apprenticeship, or an immediate termination.
        </>
      }
      aside={<ToolSidebar current="/en/notice-period-calculator" lang="en" />}
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <NoticePeriodCalculatorForm />

      <div className="page-prose">
        <h2 className="text-lg font-semibold text-ink-900">
          How the statutory notice period works
        </h2>
        <p>
          Most employees are covered by § 622(1) BGB: four weeks&apos;
          notice, taking effect on the 15th or the last day of a calendar
          month — regardless of how long you&apos;ve worked there. The
          well-known longer, tenure-based periods (up to 7 months) only
          apply to notice given by the employer. During an agreed
          probationary period, your notice period shortens to 2 weeks and
          can take effect on any calendar day.
        </p>
      </div>

      <FaqSection items={faq} />
    </PageShell>
  );
}
