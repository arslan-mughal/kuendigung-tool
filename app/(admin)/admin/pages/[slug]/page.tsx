import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import { Icon } from "@/components/admin/icons";
import { PageContainer, PageHeader } from "@/components/admin/ui";
import { savePageSetting } from "../actions";
import AdminPageForm, { type PageSettingInitialData } from "./AdminPageForm";

export default async function AdminPageEditPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  await requireAdmin();
  const { slug } = await params;

  let initialData: PageSettingInitialData | null = null;

  if (slug !== "new") {
    const page = await prisma.pageSetting.findUnique({
      where: { slug },
      select: {
        slug: true,
        pageName: true,
        metaTitle: true,
        metaDescription: true,
        h1Heading: true,
        onlineCancelUrl: true,
        schemaFaqJson: true,
      },
    });
    if (!page) notFound();
    initialData = page;
  }

  return (
    <PageContainer>
      <PageHeader
        back={{ href: "/admin/pages", label: "Zurück zur Übersicht" }}
        title={initialData ? "Seite bearbeiten" : "Neue Seite anlegen"}
        description={
          initialData ? (
            <>
              Öffentliche URL:{" "}
              <a
                href={`/kuendigung/${initialData.slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 rounded bg-ink-100 px-1.5 py-0.5 font-mono text-xs text-ink-700 hover:text-accent-700"
              >
                /kuendigung/{initialData.slug}
                <Icon name="external-link" size={11} />
                <span className="sr-only"> (öffnet in neuem Tab)</span>
              </a>
            </>
          ) : (
            "Der Slug wird zur URL /kuendigung/[slug] und kann später nicht mehr geändert werden."
          )
        }
      />

      <AdminPageForm initialData={initialData} action={savePageSetting} />
    </PageContainer>
  );
}
