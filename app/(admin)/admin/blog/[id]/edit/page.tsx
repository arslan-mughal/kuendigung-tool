import { notFound } from "next/navigation";
import { prisma } from "@/lib/prisma";
import { requireAdmin } from "@/lib/require-admin";
import PostEditor from "@/components/admin/PostEditor";
import { Notice, PageContainer, PageHeader } from "@/components/admin/ui";

export default async function EditBlogPostPage({
  params,
  searchParams,
}: {
  params: Promise<{ id: string }>;
  searchParams: Promise<{ created?: string }>;
}) {
  await requireAdmin();
  const { id } = await params;
  const { created } = await searchParams;

  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();

  return (
    <PageContainer>
      <PageHeader back={{ href: "/admin/blog", label: "Zurück zu den Beiträgen" }} title="Beitrag bearbeiten" />
      {created === "1" ? (
        <div className="mb-4">
          <Notice tone="success">Beitrag als Entwurf angelegt. Du kannst jetzt weiterschreiben und optimieren.</Notice>
        </div>
      ) : null}
      <PostEditor
        initial={{
          id: post.id,
          title: post.title,
          slug: post.slug,
          metaTitle: post.metaTitle,
          metaDescription: post.metaDescription,
          focusKeyword: post.focusKeyword,
          excerpt: post.excerpt,
          contentMarkdown: post.contentMarkdown,
          featuredImage: post.featuredImage,
          featuredImageAlt: post.featuredImageAlt,
          canonicalUrl: post.canonicalUrl,
          noindex: post.noindex,
          published: post.published,
        }}
      />
    </PageContainer>
  );
}
