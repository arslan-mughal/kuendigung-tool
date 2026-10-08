import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import { getSiteSettings } from "@/lib/site-settings";
import { getStaticPageDef } from "@/lib/static-pages";
import { Icon } from "@/components/admin/icons";
import { PageContainer, PageHeader } from "@/components/admin/ui";
import { saveStaticPageSetting } from "../../static-actions";
import StaticPageForm from "./StaticPageForm";

/** "/" for the homepage (no segments), otherwise "/a/b". null if malformed. */
function toPath(segments: string[] | undefined): string | null {
  if (!segments || segments.length === 0) return "/";
  try {
    return "/" + segments.map((segment) => decodeURIComponent(segment)).join("/");
  } catch {
    return null;
  }
}

export default async function AdminStaticPageEditPage({
  params,
}: {
  params: Promise<{ path?: string[] }>;
}) {
  await requireAdmin();
  const { path: segments } = await params;

  const path = toPath(segments);
  if (path === null) notFound();

  // Only pages registered in lib/static-pages.ts can be edited.
  const def = getStaticPageDef(path);
  if (!def) notFound();

  const [override, site] = await Promise.all([
    prisma.staticPageSetting.findUnique({
      where: { path },
      select: { metaTitle: true, metaDescription: true },
    }),
    getSiteSettings(),
  ]);

  return (
    <PageContainer>
      <PageHeader
        back={{ href: "/admin/pages", label: "Zurück zur Übersicht" }}
        title={def.label}
        description={
          <>
            URL:{" "}
            <a
              href={def.path}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded bg-ink-100 px-1.5 py-0.5 font-mono text-xs text-ink-700 hover:text-accent-700"
            >
              {def.path}
              <Icon name="external-link" size={11} />
              <span className="sr-only"> (öffnet in neuem Tab)</span>
            </a>
          </>
        }
      />

      <StaticPageForm
        path={def.path}
        defaults={{ title: def.title ?? "", description: def.description ?? "" }}
        titleAbsolute={def.titleAbsolute === true}
        siteName={site.siteName}
        initial={{
          metaTitle: override?.metaTitle ?? "",
          metaDescription: override?.metaDescription ?? "",
        }}
        action={saveStaticPageSetting}
      />
    </PageContainer>
  );
}
