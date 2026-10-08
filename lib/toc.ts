/** Fügt h2/h3-Überschriften im gerenderten Markdown-HTML IDs hinzu und liefert ein Inhaltsverzeichnis. */

export interface TocItem {
  id: string;
  text: string;
  level: 2 | 3;
}

export function slugify(text: string): string {
  return (
    text
      .toLowerCase()
      .replace(/ä/g, "ae")
      .replace(/ö/g, "oe")
      .replace(/ü/g, "ue")
      .replace(/ß/g, "ss")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || "abschnitt"
  );
}

function decodeEntities(s: string): string {
  return s
    .replace(/&amp;/g, "&")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

export function addHeadingIds(html: string): { html: string; toc: TocItem[] } {
  const used = new Map<string, number>();
  const toc: TocItem[] = [];
  const out = html.replace(
    /<h([23])(\s[^>]*)?>([\s\S]*?)<\/h\1>/g,
    (_m, lvl: string, attrs: string | undefined, inner: string) => {
      const text = decodeEntities(inner.replace(/<[^>]+>/g, "")).trim();
      const existing = attrs ? /\sid="([^"]+)"/.exec(attrs)?.[1] : undefined;
      let id = existing ?? slugify(text);
      const n = used.get(id) ?? 0;
      used.set(id, n + 1);
      if (n > 0) id = `${id}-${n + 1}`;
      toc.push({ id, text, level: Number(lvl) as 2 | 3 });
      const cleanAttrs = (attrs ?? "").replace(/\sid="[^"]*"/, "");
      return `<h${lvl}${cleanAttrs} id="${id}">${inner}</h${lvl}>`;
    }
  );
  return { html: out, toc };
}
