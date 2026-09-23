import type { Metadata } from "next";
import Link from "next/link";
import { DocumentIcon } from "@/components/icons";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Resign from a German job, correctly — free tools",
  description:
    "Free tools for ending a German employment contract: calculate your legal notice period and generate a correctly formatted resignation letter — in English, for German law.",
  alternates: {
    canonical: "/en",
    languages: {
      de: `${siteConfig.url}/`,
      en: `${siteConfig.url}/en`,
    },
  },
};

export default function EnglishHomePage() {
  return (
    <div>
      <section className="border-b border-ink-200 bg-paper-dark">
        <div className="mx-auto max-w-5xl px-4 py-16 md:py-20">
          <h1 className="text-4xl md:text-5xl font-bold text-ink-900 leading-tight mb-5 max-w-2xl">
            Resigning from a German job, done right.
          </h1>
          <p className="text-lg text-ink-600 mb-8 max-w-xl">
            Work in Germany but the legal jargon is in German? Calculate
            your legal notice period and generate a correctly formatted
            resignation letter — free, in a few minutes.
          </p>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/en/notice-period-calculator"
              className="rounded-lg bg-ink-900 px-5 py-3 font-medium text-white hover:bg-ink-800"
            >
              Calculate notice period
            </Link>
            <Link
              href="/en/resignation-letter-generator"
              className="rounded-lg border border-ink-300 bg-white px-5 py-3 font-medium text-ink-800 hover:border-ink-400"
            >
              Generate resignation letter
            </Link>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-14">
        <div className="grid gap-4 sm:grid-cols-2 max-w-3xl">
          <Link
            href="/en/notice-period-calculator"
            className="rounded-xl border border-ink-200 bg-white p-6 hover:border-accent-300 transition-colors"
          >
            <div className="mb-3"><DocumentIcon /></div>
            <p className="font-semibold text-ink-900 mb-1">Notice Period Calculator</p>
            <p className="text-sm text-ink-600">
              Find the earliest date you can legally resign, under § 622 BGB.
            </p>
          </Link>
          <Link
            href="/en/resignation-letter-generator"
            className="rounded-xl border border-ink-200 bg-white p-6 hover:border-accent-300 transition-colors"
          >
            <div className="mb-3"><DocumentIcon /></div>
            <p className="font-semibold text-ink-900 mb-1">Resignation Letter Generator</p>
            <p className="text-sm text-ink-600">
              Download a correctly formatted German resignation letter as a PDF.
            </p>
          </Link>
        </div>

        <p className="mt-10 max-w-2xl text-sm text-ink-600">
          More tools and languages are on the way — this site currently
          covers German employment-termination rules in English. For
          German-language content covering rental terminations and salary
          calculators too, see the{" "}
          <a href="/" className="text-accent-700 underline">German homepage</a>.
        </p>
      </div>
    </div>
  );
}
