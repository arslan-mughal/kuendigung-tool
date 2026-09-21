interface Props {
  siteName: string;
  contactEmail: string;
}

export default function SiteFooter({ siteName, contactEmail }: Props) {
  return (
    <footer className="border-t border-ink-200 bg-white text-xs text-ink-500">
      <div className="mx-auto max-w-5xl px-4 py-8 grid gap-6 sm:grid-cols-3">
        <div>
          <p className="font-semibold text-ink-800 mb-1">{siteName}</p>
          <p>
            Alle Angaben ohne Gewähr. Diese Seite bietet keine
            Rechtsberatung und ersetzt keine anwaltliche Beratung im
            Einzelfall.
          </p>
        </div>
        <div>
          <p className="font-semibold text-ink-800 mb-2">Werkzeuge</p>
          <ul className="space-y-1">
            <li><a href="/kuendigungsfristrechner" className="hover:text-accent-700">Kündigungsfristrechner</a></li>
            <li><a href="/mietkuendigungsfristrechner" className="hover:text-accent-700">Mietkündigungsfristrechner</a></li>
            <li><a href="/blog" className="hover:text-accent-700">Blog</a></li>
          </ul>
        </div>
        <div>
          <p className="font-semibold text-ink-800 mb-2">Rechtliches</p>
          <ul className="space-y-1">
            <li><a href="/kontakt" className="hover:text-accent-700">Kontakt</a></li>
            <li><a href="/impressum" className="hover:text-accent-700">Impressum</a></li>
            <li><a href="/datenschutz" className="hover:text-accent-700">Datenschutz</a></li>
          </ul>
          {contactEmail && <p className="mt-2">{contactEmail}</p>}
        </div>
      </div>
      <div className="border-t border-ink-100">
        <div className="mx-auto max-w-5xl px-4 py-3">
          <p>© {new Date().getFullYear()} {siteName}</p>
        </div>
      </div>
    </footer>
  );
}
