export interface BlogPostFormValues {
  title: string;
  metaDescription: string;
  contentMarkdown: string;
  published: boolean;
}

export default function BlogPostForm({
  action,
  initial,
  submitLabel,
}: {
  action: (formData: FormData) => void;
  initial?: BlogPostFormValues;
  submitLabel: string;
}) {
  return (
    <form action={action} className="space-y-4 max-w-2xl">
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Titel
        </label>
        <input
          name="title"
          required
          defaultValue={initial?.title}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Meta-Description (für Google)
        </label>
        <input
          name="metaDescription"
          defaultValue={initial?.metaDescription}
          className="w-full rounded-lg border border-slate-300 px-3 py-2"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-slate-700 mb-1">
          Inhalt (Markdown)
        </label>
        <textarea
          name="contentMarkdown"
          required
          rows={16}
          defaultValue={initial?.contentMarkdown}
          className="w-full rounded-lg border border-slate-300 px-3 py-2 font-mono text-sm"
        />
      </div>
      <label className="flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          name="published"
          defaultChecked={initial?.published}
        />
        Veröffentlicht (erscheint auf /blog und im Sitemap)
      </label>
      <button
        type="submit"
        className="rounded-lg bg-blue-600 px-4 py-2.5 font-medium text-white hover:bg-blue-700"
      >
        {submitLabel}
      </button>
    </form>
  );
}
