import { requireAdmin } from "@/lib/require-admin";
import MediaLibrary from "@/components/admin/MediaLibrary";
import { Card, PageContainer, PageHeader } from "@/components/admin/ui";

export default async function AdminMediaPage() {
  await requireAdmin();
  return (
    <PageContainer width="default">
      <PageHeader
        title="Medien"
        description="Bilder für Blog-Beiträge hochladen und verwalten. Alt-Texte verbessern SEO und Barrierefreiheit."
      />
      <Card>
        <MediaLibrary />
      </Card>
    </PageContainer>
  );
}
