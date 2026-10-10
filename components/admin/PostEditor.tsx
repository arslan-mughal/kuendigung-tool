"use client";

import { useActionState, useDeferredValue, useEffect, useMemo, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { marked } from "marked";
import { savePost, type PostField, type PostFormState } from "@/app/(admin)/admin/blog/actions";
import { Icon, type IconName } from "@/components/admin/icons";
import MediaLibrary from "@/components/admin/MediaLibrary";
import { uploadImage, mediaUrl, type MediaItem } from "@/components/admin/media-client";
import PillTabs from "@/components/admin/PillTabs";
import ScoreRing from "@/components/admin/ScoreRing";
import { SerpPreview, SocialPreview } from "@/components/admin/SerpPreview";
import {
  Badge,
  Card,
  Field,
  INPUT_CLASS,
  LengthMeter,
  Notice,
  buttonClass,
  cx,
  describedBy,
  scoreTone,
} from "@/components/admin/ui";
import { analyzeSeo, type CheckGroup, type CheckStatus } from "@/lib/seo-analysis";
import { slugify } from "@/lib/slugify";

export interface PostEditorInitial {
  id: string;
  title: string;
  slug: string;
  metaTitle: string;
  metaDescription: string;
  focusKeyword: string;
  excerpt: string;
  contentMarkdown: string;
  featuredImage: string;
  featuredImageAlt: string;
  canonicalUrl: string;
  noindex: boolean;
  published: boolean;
}

const IDLE: PostFormState = { status: "idle" };
const SLUG_MAX = 90;

const GROUP_LABEL: Record<CheckGroup, string> = {
  keyword: "Fokus-Keyword",
  content: "Inhalt",
  technical: "Technik & Snippet",
};
const STATUS_STYLE: Record<CheckStatus, { icon: IconName; cls: string }> = {
  good: { icon: "check-circle", cls: "text-accent-600" },
  warn: { icon: "alert-triangle", cls: "text-amber-500" },
  bad: { icon: "alert-circle", cls: "text-red-500" },
};

function SubmitButtons({ published }: { published: boolean }) {
  const { pending } = useFormStatus();
  return (
    <div className="flex flex-wrap items-center gap-2">
      <button type="submit" name="intent" value="draft" disabled={pending} className={buttonClass("secondary")}>
        <Icon name="save" size={16} />
        {published ? "Zurück zum Entwurf" : "Entwurf speichern"}
      </button>
      {published ? (
        <button type="submit" name="intent" value="save" disabled={pending} className={buttonClass("primary")}>
          <Icon name="check" size={16} />
          {pending ? "Speichern…" : "Aktualisieren"}
        </button>
      ) : (
        <button type="submit" name="intent" value="publish" disabled={pending} className={buttonClass("primary")}>
          <Icon name="globe" size={16} />
          {pending ? "Speichern…" : "Veröffentlichen"}
        </button>
      )}
    </div>
  );
}

export default function PostEditor({ initial }: { initial: PostEditorInitial | null }) {
  const isNew = initial === null;
  const [id] = useState(initial?.id ?? "");
  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [slugLocked, setSlugLocked] = useState(!isNew);
  const [metaTitle, setMetaTitle] = useState(initial?.metaTitle ?? "");
  const [metaDescription, setMetaDescription] = useState(initial?.metaDescription ?? "");
  const [focusKeyword, setFocusKeyword] = useState(initial?.focusKeyword ?? "");
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [content, setContent] = useState(initial?.contentMarkdown ?? "");
  const [featuredImage, setFeaturedImage] = useState(initial?.featuredImage ?? "");
  const [featuredImageAlt, setFeaturedImageAlt] = useState(initial?.featuredImageAlt ?? "");
  const [canonicalUrl, setCanonicalUrl] = useState(initial?.canonicalUrl ?? "");
  const [noindex, setNoindex] = useState(initial?.noindex ?? false);
  const [published, setPublished] = useState(initial?.published ?? false);

  // Controlled state everywhere: React 19 resets uncontrolled fields after a form action.
  const [state, formAction] = useActionState(savePost, IDLE);
  const formRef = useRef<HTMLFormElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const pickerRef = useRef<HTMLDialogElement>(null);
  const [picker, setPicker] = useState<"insert" | "featured" | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);

  const snapshot = JSON.stringify([
    title,
    slug,
    metaTitle,
    metaDescription,
    focusKeyword,
    excerpt,
    content,
    featuredImage,
    featuredImageAlt,
    canonicalUrl,
    noindex,
  ]);
  const [baseline, setBaseline] = useState(snapshot);
  const dirty = snapshot !== baseline;

  useEffect(() => {
    if (state.saved) {
      setBaseline(snapshot);
      setPublished(state.saved.published);
      setSlug(state.saved.slug);
    }
    // Only react to a new save result.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.saved?.at]);

  useEffect(() => {
    if (!dirty) return;
    const handler = (event: BeforeUnloadEvent) => {
      event.preventDefault();
    };
    window.addEventListener("beforeunload", handler);
    return () => window.removeEventListener("beforeunload", handler);
  }, [dirty]);

  useEffect(() => {
    const handler = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
        event.preventDefault();
        formRef.current?.requestSubmit();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, []);

  useEffect(() => {
    const dialog = pickerRef.current;
    if (!dialog) return;
    if (picker && !dialog.open) dialog.showModal();
    else if (!picker && dialog.open) dialog.close();
  }, [picker]);

  const deferredContent = useDeferredValue(content);
  const report = useMemo(
    () =>
      analyzeSeo({
        title,
        metaTitle,
        metaDescription,
        slug,
        focusKeyword,
        markdown: deferredContent,
        featuredImage,
        featuredImageAlt,
      }),
    [title, metaTitle, metaDescription, slug, focusKeyword, deferredContent, featuredImage, featuredImageAlt],
  );
  const previewHtml = useMemo(() => marked.parse(deferredContent, { async: false }) as string, [deferredContent]);

  const errorFor = (field: PostField): string | undefined => state.fieldErrors?.[field];
  const tone = scoreTone(report.score);

  /* ----------------------------- editing helpers ----------------------------- */

  function applyEdit(
    compute: (value: string, start: number, end: number) => { value: string; from: number; to: number },
  ): void {
    const ta = textareaRef.current;
    if (!ta) return;
    const result = compute(ta.value, ta.selectionStart, ta.selectionEnd);
    setContent(result.value);
    requestAnimationFrame(() => {
      ta.focus();
      ta.setSelectionRange(result.from, result.to);
    });
  }

  function wrap(before: string, after: string, placeholder: string): void {
    applyEdit((value, start, end) => {
      const selected = value.slice(start, end) || placeholder;
      return {
        value: value.slice(0, start) + before + selected + after + value.slice(end),
        from: start + before.length,
        to: start + before.length + selected.length,
      };
    });
  }

  function prefixLines(prefix: (index: number) => string): void {
    applyEdit((value, start, end) => {
      const lineStart = value.lastIndexOf("\n", start - 1) + 1;
      const lineEndRaw = value.indexOf("\n", end);
      const lineEnd = lineEndRaw === -1 ? value.length : lineEndRaw;
      const block = value
        .slice(lineStart, lineEnd)
        .split("\n")
        .map((line, index) => prefix(index) + line)
        .join("\n");
      return {
        value: value.slice(0, lineStart) + block + value.slice(lineEnd),
        from: lineStart,
        to: lineStart + block.length,
      };
    });
  }

  function insertImage(item: MediaItem): void {
    const alt = item.alt || "Beschreibung eingeben";
    const markdown = `\n\n![${alt}](${mediaUrl(item)})\n\n`;
    applyEdit((value, start, end) => {
      // "\n\n![" is 4 characters, so the alt text starts at start + 4.
      const altStart = start + 4;
      return {
        value: value.slice(0, start) + markdown + value.slice(end),
        from: altStart,
        to: altStart + alt.length,
      };
    });
  }

  async function uploadAndInsert(files: File[]): Promise<void> {
    const images = files.filter((file) => file.type.startsWith("image/"));
    if (images.length === 0) return;
    setUploading(true);
    setUploadError(null);
    try {
      for (const file of images) insertImage(await uploadImage(file));
    } catch (e) {
      setUploadError(e instanceof Error ? e.message : "Upload fehlgeschlagen.");
    } finally {
      setUploading(false);
    }
  }

  function onTitleChange(value: string): void {
    setTitle(value);
    if (!slugTouched) setSlug(slugify(value).slice(0, SLUG_MAX));
  }

  /* --------------------------------- panels --------------------------------- */

  const toolbar: Array<{ icon: IconName; label: string; run: () => void }> = [
    { icon: "heading", label: "Überschrift (H2)", run: () => prefixLines(() => "## ") },
    { icon: "bold", label: "Fett", run: () => wrap("**", "**", "fett") },
    { icon: "italic", label: "Kursiv", run: () => wrap("*", "*", "kursiv") },
    { icon: "list", label: "Liste", run: () => prefixLines(() => "- ") },
    { icon: "list-ordered", label: "Nummerierte Liste", run: () => prefixLines((i) => `${i + 1}. `) },
    { icon: "quote", label: "Zitat", run: () => prefixLines(() => "> ") },
    { icon: "link", label: "Link", run: () => wrap("[", "](https://)", "Linktext") },
    { icon: "code", label: "Code", run: () => wrap("`", "`", "code") },
    { icon: "image", label: "Bild aus Mediathek", run: () => setPicker("insert") },
  ];

  const writeTab = (
    <div>
      <div
        role="toolbar"
        aria-label="Formatierung"
        className="mb-2 flex flex-wrap gap-1 rounded-xl border border-ink-200 bg-ink-50 p-1"
      >
        {toolbar.map((item) => (
          <button
            key={item.label}
            type="button"
            onClick={item.run}
            title={item.label}
            aria-label={item.label}
            className="rounded-lg p-2 text-ink-600 transition-colors hover:bg-white hover:text-ink-900 hover:shadow-sm"
          >
            <Icon name={item.icon} size={16} />
          </button>
        ))}
        {uploading ? (
          <span className="ml-auto self-center px-2 text-xs text-ink-500">Bild wird hochgeladen…</span>
        ) : null}
      </div>
      <textarea
        ref={textareaRef}
        id="contentMarkdown"
        name="contentMarkdown"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        onPaste={(event) => {
          const files = Array.from(event.clipboardData.files);
          if (files.some((file) => file.type.startsWith("image/"))) {
            event.preventDefault();
            void uploadAndInsert(files);
          }
        }}
        onDrop={(event) => {
          const files = Array.from(event.dataTransfer.files);
          if (files.some((file) => file.type.startsWith("image/"))) {
            event.preventDefault();
            void uploadAndInsert(files);
          }
        }}
        rows={26}
        spellCheck
        placeholder="Schreibe in Markdown. Bilder per Einfügen oder Drag & Drop hinzufügen…"
        aria-label="Beitragsinhalt (Markdown)"
        aria-invalid={errorFor("contentMarkdown") ? true : undefined}
        className={cx(INPUT_CLASS, "min-h-[28rem] resize-y font-mono text-[13px] leading-relaxed")}
      />
      {errorFor("contentMarkdown") ? (
        <p className="mt-1.5 text-sm text-red-700">{errorFor("contentMarkdown")}</p>
      ) : null}
      {uploadError ? <p className="mt-1.5 text-sm text-red-700">{uploadError}</p> : null}
      <p className="mt-2 text-xs text-ink-500">
        {report.stats.words} Wörter · ca. {report.stats.readingMinutes} Min. Lesezeit · Strg/⌘+S speichert
      </p>
    </div>
  );

  const previewTab = (
    <div className="rounded-xl border border-ink-200 bg-white p-5">
      {deferredContent.trim() ? (
        <div
          className="prose prose-slate max-w-none prose-a:text-accent-700 prose-headings:text-ink-900"
          dangerouslySetInnerHTML={{ __html: previewHtml }}
        />
      ) : (
        <p className="text-sm text-ink-500">Noch kein Inhalt.</p>
      )}
    </div>
  );

  const groups: CheckGroup[] = ["keyword", "content", "technical"];

  const seoTab = (
    <div className="space-y-5">
      <div className="flex items-center gap-4 rounded-xl bg-ink-50 p-4">
        <ScoreRing score={report.score} size={68} />
        <div className="min-w-0">
          <p className={cx("font-semibold", tone.text)}>{tone.label}</p>
          <p className="text-xs text-ink-500">
            Keyword-Dichte:{" "}
            <strong className="text-ink-800">{report.stats.keywordDensity.toFixed(1)} %</strong> (
            {report.stats.keywordCount}×)
          </p>
        </div>
      </div>

      <Field
        id="focusKeyword"
        label="Fokus-Keyword"
        error={errorFor("focusKeyword")}
        hint="Der Suchbegriff, für den der Beitrag ranken soll."
      >
        <input
          id="focusKeyword"
          name="focusKeyword"
          value={focusKeyword}
          maxLength={100}
          onChange={(event) => setFocusKeyword(event.target.value)}
          placeholder="z. B. kündigungsfrist probezeit"
          aria-describedby={describedBy("focusKeyword", true, Boolean(errorFor("focusKeyword")))}
          className={INPUT_CLASS}
        />
      </Field>

      <Field id="metaTitle" label="SEO-Titel" optional error={errorFor("metaTitle")} hint="Leer = Beitragstitel.">
        <input
          id="metaTitle"
          name="metaTitle"
          value={metaTitle}
          maxLength={120}
          onChange={(event) => setMetaTitle(event.target.value)}
          placeholder={title || "Titel in den Suchergebnissen"}
          aria-describedby={describedBy("metaTitle", true, Boolean(errorFor("metaTitle")))}
          className={INPUT_CLASS}
        />
        <LengthMeter length={(metaTitle || title).length} min={30} max={60} hardMax={120} />
      </Field>

      <Field id="metaDescription" label="Meta Description" error={errorFor("metaDescription")}>
        <textarea
          id="metaDescription"
          name="metaDescription"
          rows={3}
          value={metaDescription}
          maxLength={320}
          onChange={(event) => setMetaDescription(event.target.value)}
          aria-describedby={describedBy("metaDescription", false, Boolean(errorFor("metaDescription")))}
          className={INPUT_CLASS}
        />
        <LengthMeter length={metaDescription.length} min={120} max={160} hardMax={320} />
      </Field>

      <div className="space-y-4">
        {groups.map((group) => {
          const checks = report.checks.filter((check) => check.group === group);
          if (checks.length === 0) return null;
          return (
            <section key={group} aria-label={GROUP_LABEL[group]}>
              <h3 className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">
                {GROUP_LABEL[group]}
              </h3>
              <ul className="space-y-2">
                {checks.map((check) => (
                  <li key={check.id} className="flex gap-2.5 text-sm">
                    <Icon
                      name={STATUS_STYLE[check.status].icon}
                      size={16}
                      className={cx("mt-0.5 shrink-0", STATUS_STYLE[check.status].cls)}
                    />
                    <div>
                      <p className="font-medium text-ink-800">{check.label}</p>
                      <p className="text-xs leading-relaxed text-ink-500">{check.detail}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );

  const postTab = (
    <div className="space-y-5">
      <div>
        <p className="mb-1.5 text-sm font-medium text-ink-800">Beitragsbild</p>
        <input type="hidden" name="featuredImage" value={featuredImage} />
        {featuredImage ? (
          <div className="space-y-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={featuredImage}
              alt=""
              className="aspect-video w-full rounded-xl border border-ink-200 object-cover"
            />
            <div className="flex gap-2">
              <button type="button" className={buttonClass("secondary", "sm")} onClick={() => setPicker("featured")}>
                Ändern
              </button>
              <button
                type="button"
                className={buttonClass("ghost", "sm")}
                onClick={() => {
                  setFeaturedImage("");
                  setFeaturedImageAlt("");
                }}
              >
                Entfernen
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setPicker("featured")}
            className="flex w-full flex-col items-center gap-2 rounded-xl border-2 border-dashed border-ink-300 py-8 text-sm text-ink-500 transition-colors hover:border-accent-400 hover:bg-accent-50/40"
          >
            <Icon name="image" size={22} />
            Bild auswählen oder hochladen
          </button>
        )}
        {errorFor("featuredImage") ? (
          <p className="mt-1.5 text-sm text-red-700">{errorFor("featuredImage")}</p>
        ) : null}
      </div>

      <Field id="featuredImageAlt" label="Alt-Text des Beitragsbilds" optional>
        <input
          id="featuredImageAlt"
          name="featuredImageAlt"
          value={featuredImageAlt}
          maxLength={200}
          onChange={(event) => setFeaturedImageAlt(event.target.value)}
          className={INPUT_CLASS}
        />
      </Field>

      <Field
        id="excerpt"
        label="Teaser"
        optional
        error={errorFor("excerpt")}
        hint="Kurztext für die Blog-Übersicht. Leer = Meta Description."
      >
        <textarea
          id="excerpt"
          name="excerpt"
          rows={3}
          value={excerpt}
          maxLength={400}
          onChange={(event) => setExcerpt(event.target.value)}
          className={INPUT_CLASS}
        />
      </Field>

      <Field
        id="canonicalUrl"
        label="Canonical-URL"
        optional
        error={errorFor("canonicalUrl")}
        hint="Nur setzen, wenn der Inhalt ursprünglich woanders erschien."
      >
        <input
          id="canonicalUrl"
          name="canonicalUrl"
          type="url"
          value={canonicalUrl}
          onChange={(event) => setCanonicalUrl(event.target.value)}
          placeholder="https://…"
          className={INPUT_CLASS}
        />
      </Field>

      <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-ink-200 p-3">
        <input
          type="checkbox"
          name="noindex"
          checked={noindex}
          onChange={(event) => setNoindex(event.target.checked)}
          className="mt-0.5 h-4 w-4 accent-accent-600"
        />
        <span className="text-sm">
          <span className="font-medium text-ink-800">Nicht indexieren (noindex)</span>
          <span className="block text-xs text-ink-500">
            Der Beitrag bleibt erreichbar, erscheint aber nicht in Google und der Sitemap.
          </span>
        </span>
      </label>
    </div>
  );

  const previewSeoTab = (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-sm font-medium text-ink-700">Google</p>
        <SerpPreview
          title={metaTitle || title}
          path={`/blog/${slug}`}
          description={metaDescription}
          placeholderTitle="Titel des Beitrags"
        />
      </div>
      <div>
        <p className="mb-2 text-sm font-medium text-ink-700">Social Media</p>
        <SocialPreview
          title={metaTitle || title || "Titel des Beitrags"}
          description={metaDescription || excerpt}
          imageUrl={featuredImage}
        />
      </div>
    </div>
  );

  return (
    <form ref={formRef} action={formAction} noValidate>
      <input type="hidden" name="id" value={id} />

      <div className="sticky top-16 z-10 -mx-4 mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-ink-200 bg-white/90 px-4 py-3 backdrop-blur sm:-mx-6 sm:px-6 lg:-mx-8 lg:px-8">
        <div className="flex items-center gap-3">
          <Badge tone={published ? "green" : "amber"} dot>
            {published ? "Veröffentlicht" : "Entwurf"}
          </Badge>
          {dirty ? <span className="text-xs text-ink-500">Ungespeicherte Änderungen</span> : null}
          {published && slug ? (
            <a
              href={`/blog/${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs text-accent-700 hover:underline"
            >
              Ansehen <Icon name="external-link" size={12} />
            </a>
          ) : null}
        </div>
        <SubmitButtons published={published} />
      </div>

      {state.status === "success" && state.message ? (
        <div className="mb-4">
          <Notice tone="success">{state.message}</Notice>
        </div>
      ) : null}
      {state.status === "error" && state.message ? (
        <div className="mb-4">
          <Notice tone="error">{state.message}</Notice>
        </div>
      ) : null}

      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1fr)_24rem]">
        <div className="min-w-0 space-y-4">
          <Card>
            <label htmlFor="title" className="sr-only">
              Titel
            </label>
            <input
              id="title"
              name="title"
              value={title}
              maxLength={200}
              onChange={(event) => onTitleChange(event.target.value)}
              placeholder="Titel des Beitrags"
              aria-invalid={errorFor("title") ? true : undefined}
              className="w-full border-0 border-b border-transparent bg-transparent px-0 pb-2 font-serif text-3xl font-bold text-ink-900 placeholder:text-ink-300 focus:border-accent-600"
            />
            {errorFor("title") ? <p className="mt-1 text-sm text-red-700">{errorFor("title")}</p> : null}

            <div className="mt-3">
              <label htmlFor="slug" className="sr-only">
                Slug
              </label>
              <div className="flex flex-wrap items-center gap-2 text-sm">
                <span className="text-ink-500">/blog/</span>
                <input
                  id="slug"
                  name="slug"
                  value={slug}
                  readOnly={slugLocked}
                  maxLength={SLUG_MAX}
                  onChange={(event) => {
                    setSlugTouched(true);
                    setSlug(event.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9äöüß-]/g, ""));
                  }}
                  onBlur={() => setSlug((current) => slugify(current).slice(0, SLUG_MAX))}
                  aria-invalid={errorFor("slug") ? true : undefined}
                  className={cx(INPUT_CLASS, "w-auto min-w-0 flex-1 py-1.5 font-mono text-xs")}
                />
                {slugLocked ? (
                  <button type="button" className={buttonClass("ghost", "sm")} onClick={() => setSlugLocked(false)}>
                    <Icon name="edit" size={14} />
                    Ändern
                  </button>
                ) : !isNew ? (
                  <button
                    type="button"
                    className={buttonClass("ghost", "sm")}
                    onClick={() => setSlug(slugify(title).slice(0, SLUG_MAX))}
                  >
                    <Icon name="refresh" size={14} />
                    Aus Titel
                  </button>
                ) : null}
              </div>
              {!slugLocked && !isNew && published ? (
                <p className="mt-2 text-xs text-amber-700">
                  Achtung: Die Beitrags-URL ist bereits live. Eine Änderung bricht bestehende Links und Rankings.
                </p>
              ) : null}
              {errorFor("slug") ? <p className="mt-1 text-sm text-red-700">{errorFor("slug")}</p> : null}
            </div>
          </Card>

          <PillTabs
            label="Editor"
            tabs={[
              { id: "write", label: "Schreiben", icon: "pen-line", content: writeTab },
              { id: "preview", label: "Vorschau", icon: "eye", content: previewTab },
            ]}
          />
        </div>

        <aside className="min-w-0 xl:sticky xl:top-36">
          <Card>
            <PillTabs
              label="Beitragseinstellungen"
              size="sm"
              fullWidth
              tabs={[
                { id: "seo", label: "SEO", icon: "search", badge: report.score, content: seoTab },
                { id: "post", label: "Beitrag", icon: "file-text", content: postTab },
                { id: "serp", label: "Vorschau", icon: "globe", content: previewSeoTab },
              ]}
            />
          </Card>
        </aside>
      </div>

      <dialog
        ref={pickerRef}
        onClose={() => setPicker(null)}
        onClick={(event) => {
          if (event.target === pickerRef.current) setPicker(null);
        }}
        className="m-auto w-[calc(100%-2rem)] max-w-4xl rounded-2xl border border-ink-200 bg-white p-0 shadow-2xl backdrop:bg-ink-900/50"
      >
        {picker ? (
          <div className="p-5">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-ink-900">
                {picker === "featured" ? "Beitragsbild wählen" : "Bild einfügen"}
              </h2>
              <button
                type="button"
                onClick={() => setPicker(null)}
                aria-label="Schließen"
                className={buttonClass("ghost", "sm")}
              >
                <Icon name="x" size={16} />
              </button>
            </div>
            <MediaLibrary
              onSelect={(item) => {
                if (picker === "featured") {
                  setFeaturedImage(mediaUrl(item));
                  if (!featuredImageAlt) setFeaturedImageAlt(item.alt);
                } else {
                  insertImage(item);
                }
                setPicker(null);
              }}
            />
          </div>
        ) : null}
      </dialog>
    </form>
  );
}
