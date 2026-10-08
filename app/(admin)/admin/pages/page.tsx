import Link from "next/link";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import { parseFaqSchema } from "@/lib/faq-schema";
import { STATIC_PAGES, STATIC_PAGE_GROUPS } from "@/lib/static-pages";
import { Icon } from "@/components/admin/icons";
import { PageContainer, PageHeader, StatCard, buttonClass, formatDateDE } from "@/components/admin/ui";
import SeoPagesBrowser, { type DynamicRow, type StaticRow } from "./SeoPagesBrowser";

/** Admin edit URL of a registered page; "/" (homepage) has no trailing segments. */
function staticEditHref(path: string): string {
  const rest = path === "/" ? "" : path;
  return `/admin/pages/static${rest.split("/").map(encodeURIComponent).join("/")}`;
}

export default async function AdminPagesOverviewPage() {
  await requireAdmin();

  const [pages, overrides] = await Promise.all([
    prisma.pageSetting.findMany({
      orderBy: { slug: "asc" },
      select: { id: true, slug: true, pageName: true, metaTitle: true, schemaFaqJson: true, updatedAt: true },
    }),
    prisma.staticPageSetting.findMany({
      select: { path: true, metaTitle: true, metaDescription: true },
    }),
  ]);
  const overrideByPath = new Map(overrides.map((o) => [o.path, o]));
  const groupLabel = new Map(STATIC_PAGE_GROUPS.map((group) => [group.id, group.label]));

  const staticRows: StaticRow[] = STATIC_PAGES.map((page) => {
    const override = overrideByPath.get(page.path);
    const customTitle = override?.metaTitle?.trim() ?? "";
    const customDescription = override?.metaDescription?.trim() ?? "";
    return {
      path: page.path,
      label: page.label,
      group: page.group,
      groupLabel: groupLabel.get(page.group) ?? "",
      title: customTitle || page.title || "",
      description: customDescription || page.description || "",
      customized: Boolean(customTitle || customDescription),
      editHref: staticEditHref(page.path),
    };
  });

  const dynamicRows: DynamicRow[] = pages.map((page) => ({
    id: page.id,
    slug: page.slug,
    pageName: page.pageName,
    metaTitle: page.metaTitle,
    faqCount: parseFaqSchema(page.schemaFaqJson)?.mainEntity.length ?? 0,
    updated: formatDateDE(page.updatedAt),
  }));

  const customizedCount = staticRows.filter((row) => row.customized).length;

  return (
    <PageContainer>
      <PageHeader
        title="SEO & Tool-Seiten"
        description="Meta Title, Meta Description und FAQ-Schema aller Seiten und Tools an einem Ort."
        actions={
          <>
            <Link href="/admin/settings" className={buttonClass("secondary")}>
              <Icon name="settings" size={16} />
              SEO-Standardwerte
            </Link>
            <Link href="/admin/pages/new" className={buttonClass("primary")}>
              <Icon name="plus" size={16} />
              Neue Page Anlegen
            </Link>
          </>
        }
      />

      <div className="mb-6 grid gap-4 sm:grid-cols-3">
        <StatCard label="Bestehende Seiten" value={staticRows.length} hint="Rechner, Generatoren, Ratgeber" icon="globe" tone="ink" />
        <StatCard
          label="Angepasst"
          value={customizedCount}
          hint={customizedCount === 0 ? "Alles auf Standardwerten" : "mit eigenem Titel oder eigener Beschreibung"}
          icon="edit"
        />
        <StatCard label="Eigene Seiten" value={dynamicRows.length} hint="unter /kuendigung/[slug]" icon="file-text" tone="blue" />
      </div>

      <SeoPagesBrowser
        staticRows={staticRows}
        dynamicRows={dynamicRows}
        groups={STATIC_PAGE_GROUPS.map((group) => ({ id: group.id, label: group.label }))}
      />
    </PageContainer>
  );
}
