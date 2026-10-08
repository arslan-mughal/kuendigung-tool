import { siteConfig } from "@/lib/site-config";

function clip(text: string, max: number): string {
  return text.length > max ? `${text.slice(0, max - 1).trimEnd()}…` : text;
}

/** Approximation of a Google search result (desktop). */
export function SerpPreview({
  title,
  path,
  description,
  placeholderTitle = "Titel der Seite",
  placeholderDescription = "Hier erscheint die Meta-Description.",
}: {
  title: string;
  /** URL path, e.g. "/blog/mein-beitrag". */
  path: string;
  description: string;
  placeholderTitle?: string;
  placeholderDescription?: string;
}) {
  const host = siteConfig.url.replace(/^https?:\/\//, "");
  const crumbs = path
    .split("/")
    .filter(Boolean)
    .join(" › ");

  return (
    <div className="rounded-xl border border-ink-200 bg-white p-4" aria-label="Vorschau in den Google-Suchergebnissen">
      <div className="flex items-center gap-2.5">
        <span
          aria-hidden="true"
          className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent-600 text-xs font-bold text-white"
        >
          {siteConfig.name.charAt(0)}
        </span>
        <div className="min-w-0 leading-tight">
          <p className="truncate text-sm text-ink-800">{siteConfig.name}</p>
          <p className="truncate text-xs text-ink-500">
            {host}
            {crumbs ? ` › ${crumbs}` : ""}
          </p>
        </div>
      </div>
      <p className="mt-2 text-xl leading-snug text-[#1a0dab]">{clip(title.trim() || placeholderTitle, 60)}</p>
      <p className="mt-1 text-sm leading-relaxed text-ink-600">
        {clip(description.trim() || placeholderDescription, 160)}
      </p>
    </div>
  );
}

/** Social share card (Facebook / LinkedIn style). */
export function SocialPreview({
  title,
  description,
  imageUrl,
}: {
  title: string;
  description: string;
  imageUrl: string;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-ink-200 bg-white">
      {imageUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={imageUrl} alt="" className="aspect-[1.91/1] w-full object-cover" />
      ) : (
        <div className="flex aspect-[1.91/1] w-full items-center justify-center bg-ink-100 text-sm text-ink-400">
          Kein Beitragsbild
        </div>
      )}
      <div className="border-t border-ink-200 bg-ink-50 px-4 py-3">
        <p className="text-xs uppercase tracking-wide text-ink-500">
          {siteConfig.url.replace(/^https?:\/\//, "")}
        </p>
        <p className="mt-0.5 line-clamp-2 font-semibold text-ink-900">{title.trim() || "Titel der Seite"}</p>
        <p className="mt-0.5 line-clamp-2 text-sm text-ink-600">{description.trim() || "Beschreibung"}</p>
      </div>
    </div>
  );
}
