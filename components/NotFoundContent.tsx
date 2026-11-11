import Link from "next/link";
import ToolCta from "@/components/ToolCta";
import { ArrowRightIcon } from "@/components/icons";

/**
 * Shared 404 body: used by the frontend not-found page (which gets the
 * header/footer from the route-group layout) and by the root fallback
 * (minimal chrome). No <h1> here — the page shell provides it.
 *
 * Only links to pages that are live are listed here, so a 404 page never
 * links to another 404.
 */
const POPULAR = [
  { href: "/kuendigung/telekom", label: "Telekom kündigen" },
  { href: "/kuendigung/vodafone", label: "Vodafone kündigen" },
  { href: "/kuendigung/o2", label: "O2 kündigen" },
  { href: "/kuendigung/1und1", label: "1&1 kündigen" },
  { href: "/kuendigung/congstar", label: "Congstar kündigen" },
];

export default function NotFoundContent() {
  return (
    <div className="space-y-8">
      {/* Decorative numeral — the real heading comes from the page shell. */}
      <p aria-hidden="true" className="font-serif text-7xl font-bold leading-none text-accent-600">
        404
      </p>

      <div className="space-y-4">
        <ToolCta
          href="/arbeitsrecht/kuendigungsschreiben-generator"
          title="Kündigungsschreiben erstellen"
          description="Erstellen Sie Ihr Kündigungsschreiben kostenlos als PDF — mit Ihrem Kündigungstermin, ohne Anmeldung."
        />
        <ToolCta
          href="/"
          title="Zur Startseite"
          description="Zurück zur Übersicht: alle Rechner, Generatoren und Ratgeber auf einen Blick."
        />
      </div>

      <div>
        <h2 className="mb-3 font-serif text-xl font-bold text-ink-900">Beliebte Kündigungen</h2>
        <ul className="space-y-2">
          {POPULAR.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="inline-flex items-center gap-1.5 font-semibold text-accent-700 hover:underline"
              >
                {item.label}
                <ArrowRightIcon size={14} />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-ink-600">
          Oder stöbern Sie im{" "}
          <Link href="/kuendigung" className="font-semibold text-accent-700 hover:underline">
            Anbieterverzeichnis
          </Link>{" "}
          — alle Anbieter mit Kündigungsadresse und Website.
        </p>
      </div>
    </div>
  );
}
