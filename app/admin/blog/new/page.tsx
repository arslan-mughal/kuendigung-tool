import { requireAdmin } from "@/lib/require-admin";
import BlogPostForm from "@/components/admin/BlogPostForm";
import { createPost } from "../actions";

export default async function NewBlogPostPage() {
  await requireAdmin();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10">
      <h1 className="text-xl font-bold text-slate-900 mb-6">Neuer Beitrag</h1>
      <BlogPostForm action={createPost} submitLabel="Erstellen" />
    </div>
  );
}
