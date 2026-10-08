import { requireAdmin } from "@/lib/require-admin";
import PostEditor from "@/components/admin/PostEditor";
import { PageContainer, PageHeader } from "@/components/admin/ui";

export default async function NewBlogPostPage() {
  await requireAdmin();
  return (
    <PageContainer>
      <PageHeader back={{ href: "/admin/blog", label: "Zurück zu den Beiträgen" }} title="Neuer Beitrag" />
      <PostEditor initial={null} />
    </PageContainer>
  );
}
