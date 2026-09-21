import { requireAdmin } from "@/lib/require-admin";
import { getSiteSettings } from "@/lib/site-settings";
import { updateSettings } from "./actions";

export default async function AdminSettingsPage({
  searchParams,
}: {
  searchParams: Promise<{ saved?: string }>;
}) {
  await requireAdmin();
  const [settings, params] = await Promise.all([getSiteSettings(), searchParams]);

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="text-xl font-bold text-ink-900 mb-2">Einstellungen</h1>
      <p className="text-sm text-ink-600 mb-6">
        Site-Name, Tagline und SEO-Standardwerte — wirken sofort auf Header,
        Footer und Meta-Tags der ganzen Seite.
      </p>

      {params.saved && (
        <p className="mb-6 rounded-lg bg-accent-50 border border-accent-200 text-accent-800 px-4 py-3 text-sm">
          Gespeichert.
        </p>
      )}

      <form action={updateSettings} className="space-y-6">
        <fieldset className="space-y-3 bg-white rounded-xl border border-ink-200 p-6">
          <legend className="text-sm font-semibold text-ink-900 mb-1">
            Branding
          </legend>
          <div>
            <label className="block text-xs text-ink-600 mb-1">Site-Name</label>
            <input
              name="siteName"
              required
              defaultValue={settings.siteName}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
            <p className="mt-1 text-xs text-ink-500">Erscheint in Header und Footer.</p>
          </div>
          <div>
            <label className="block text-xs text-ink-600 mb-1">Tagline</label>
            <input
              name="tagline"
              defaultValue={settings.tagline}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-xs text-ink-600 mb-1">Kontakt-E-Mail (für Footer/Impressum-Kontext)</label>
            <input
              name="contactEmail"
              type="email"
              defaultValue={settings.contactEmail}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </div>
        </fieldset>

        <fieldset className="space-y-3 bg-white rounded-xl border border-ink-200 p-6">
          <legend className="text-sm font-semibold text-ink-900 mb-1">
            SEO-Standardwerte
          </legend>
          <div>
            <label className="block text-xs text-ink-600 mb-1">
              Meta-Description (Standard, wenn eine Seite keine eigene setzt)
            </label>
            <textarea
              name="metaDescription"
              rows={3}
              defaultValue={settings.metaDescription}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-xs text-ink-600 mb-1">
              Meta-Keywords (kommagetrennt)
            </label>
            <input
              name="metaKeywords"
              defaultValue={settings.metaKeywords}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
            <p className="mt-1 text-xs text-ink-500">
              Google ignoriert dieses Tag seit Jahren für das Ranking — wird
              hier trotzdem angeboten, weil andere Suchmaschinen/Tools es
              teilweise noch auslesen. Kein Ersatz für gute Inhalte.
            </p>
          </div>
        </fieldset>

        <fieldset className="space-y-3 bg-white rounded-xl border border-ink-200 p-6">
          <legend className="text-sm font-semibold text-ink-900 mb-1">
            Tracking &amp; Verifizierung
          </legend>
          <div>
            <label className="block text-xs text-ink-600 mb-1">Google Analytics ID</label>
            <input
              name="googleAnalyticsId"
              placeholder="G-XXXXXXXXXX"
              defaultValue={settings.googleAnalyticsId}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-xs text-ink-600 mb-1">
              Google Search Console — Verifizierungscode
            </label>
            <input
              name="googleSiteVerification"
              placeholder="nur der Code, ohne HTML-Tag drumherum"
              defaultValue={settings.googleSiteVerification}
              className="w-full rounded-lg border border-ink-300 px-3 py-2"
            />
          </div>
        </fieldset>

        <button
          type="submit"
          className="rounded-lg bg-ink-900 px-5 py-2.5 font-medium text-white hover:bg-ink-800"
        >
          Speichern
        </button>
      </form>
    </div>
  );
}
