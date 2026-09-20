import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/require-admin";
import { prisma } from "@/lib/prisma";
import BlogPostForm from "@/components/admin/BlogPostForm";
import { updatePost } from "../../actions";

export default async function EditBlogPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireAdmin();
  const { id } = await params;

  const post = await prisma.blogPost.findUnique({ where: { id } });
  if (!post) notFound();

  const updatePostWithId = updatePost.bind(null, post.id);

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-xl font-bold text-slate-900 mb-6">
        Beitrag bearbeiten
      </h1>
      <BlogPostForm
        action={updatePostWithId}
        submitLabel="Speichern"
        initial={{
          title: post.title,
          metaDescription: post.metaDescription,
          contentMarkdown: post.contentMarkdown,
          published: post.published,
        }}
      />
    </div>
  );
}
