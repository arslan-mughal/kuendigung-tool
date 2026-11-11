import type { Metadata } from "next";
import PageShell from "@/components/PageShell";
import NotFoundContent from "@/components/NotFoundContent";

/**
 * Branded 404 for the public area. Renders inside the frontend route-group
 * layout, so the normal header and footer apply. A 404 must never be
 * indexed, but crawlers may follow its links out.
 */
export const metadata: Metadata = {
  title: "Seite nicht gefunden",
  robots: { index: false, follow: true },
};

export default function FrontendNotFound() {
  return (
    <PageShell
      title="Diese Seite gibt es leider nicht"
      eyebrow="Fehler 404"
      lead="Die Adresse, die Sie aufgerufen haben, existiert nicht (mehr) — vielleicht ist sie vertippt, oder die Seite wurde verschoben."
    >
      <NotFoundContent />
    </PageShell>
  );
}
