import Link from "next/link";

const links = [
  { href: "/impressum", label: "Impressum" },
  { href: "/datenschutz", label: "Datenschutzerklärung" },
  { href: "/kontakt", label: "Kontakt" },
];

export default function LegalAside({ current }: { current: string }) {
  return (
    <nav aria-label="Rechtliches und Kontakt" className="rounded-xl border border-ink-200 bg-white p-5">
      <h2 className="font-serif text-lg font-bold text-ink-900 mb-3">Rechtliches &amp; Kontakt</h2>
      <ul className="space-y-1.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            {l.href === current ? (
              <span className="font-semibold text-ink-900" aria-current="page">{l.label}</span>
            ) : (
              <Link href={l.href} className="text-accent-700 underline underline-offset-2 hover:text-accent-900">{l.label}</Link>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
