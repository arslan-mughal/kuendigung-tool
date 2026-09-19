import Link from "next/link";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 text-center">
      <h1 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
        Kündigen — richtig, rechtzeitig, kostenlos.
      </h1>
      <p className="text-lg text-slate-600 mb-10 max-w-xl mx-auto">
        Berechnen Sie Ihre gesetzliche Kündigungsfrist und erstellen Sie im
        Anschluss direkt Ihr formal korrektes Kündigungsschreiben — in unter
        3 Minuten.
      </p>
      <div className="grid gap-4 sm:grid-cols-2">
        <Link
          href="/kuendigungsfristrechner"
          className="rounded-xl border border-slate-200 bg-white p-6 text-left hover:border-blue-400 hover:shadow-md transition"
        >
          <p className="font-semibold text-slate-900 mb-1">
            1. Kündigungsfrist berechnen
          </p>
          <p className="text-sm text-slate-600">
            Ordentlich, fristlos oder als Azubi — finden Sie Ihren
            frühestmöglichen Termin.
          </p>
        </Link>
        <Link
          href="/kuendigungsschreiben-generator"
          className="rounded-xl border border-slate-200 bg-white p-6 text-left hover:border-blue-400 hover:shadow-md transition"
        >
          <p className="font-semibold text-slate-900 mb-1">
            2. Kündigungsschreiben erstellen
          </p>
          <p className="text-sm text-slate-600">
            Formal korrektes PDF zum Herunterladen und Ausdrucken.
          </p>
        </Link>
        <Link
          href="/aufhebungsvertrag-generator"
          className="rounded-xl border border-slate-200 bg-white p-6 text-left hover:border-blue-400 hover:shadow-md transition sm:col-span-2"
        >
          <p className="font-semibold text-slate-900 mb-1">
            Alternative: Aufhebungsvertrag
          </p>
          <p className="text-sm text-slate-600">
            Einvernehmliche Beendigung statt einseitiger Kündigung — inklusive
            Hinweis auf das Sperrzeit-Risiko.
          </p>
        </Link>
      </div>
    </div>
  );
}
