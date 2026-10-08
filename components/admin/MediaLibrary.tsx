"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Icon } from "@/components/admin/icons";
import { EmptyState, INPUT_CLASS, Notice, buttonClass, cx } from "@/components/admin/ui";
import {
  deleteMedia,
  formatBytes,
  listMedia,
  mediaUrl,
  updateMediaAlt,
  uploadImage,
  type MediaItem,
} from "@/components/admin/media-client";

/**
 * Media grid with upload, alt-text editing and delete.
 * With `onSelect` it works as a picker ("Einfügen"), without it as the full library page.
 */
export default function MediaLibrary({ onSelect }: { onSelect?: (item: MediaItem) => void }) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [altDraft, setAltDraft] = useState("");
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const load = useCallback(async () => {
    try {
      setItems(await listMedia());
      setError(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Fehler beim Laden.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  const active = items.find((item) => item.id === activeId) ?? null;

  function select(item: MediaItem): void {
    setActiveId(item.id);
    setAltDraft(item.alt);
  }

  async function upload(files: FileList | File[]): Promise<void> {
    setBusy(true);
    setError(null);
    try {
      for (const file of Array.from(files)) {
        const item = await uploadImage(file);
        setItems((prev) => [item, ...prev]);
        select(item);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload fehlgeschlagen.");
    } finally {
      setBusy(false);
      if (inputRef.current) inputRef.current.value = "";
    }
  }

  async function saveAlt(): Promise<MediaItem | null> {
    if (!active) return null;
    const alt = altDraft.trim();
    if (alt !== active.alt) {
      try {
        await updateMediaAlt(active.id, alt);
      } catch (e) {
        setError(e instanceof Error ? e.message : "Fehler.");
        return active;
      }
    }
    const updated = { ...active, alt };
    setItems((prev) => prev.map((item) => (item.id === updated.id ? updated : item)));
    return updated;
  }

  async function remove(): Promise<void> {
    if (!active) return;
    if (!window.confirm("Dieses Bild endgültig löschen? Beiträge, die es verwenden, zeigen es dann nicht mehr an.")) return;
    try {
      await deleteMedia(active.id);
      setItems((prev) => prev.filter((item) => item.id !== active.id));
      setActiveId(null);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Löschen fehlgeschlagen.");
    }
  }

  return (
    <div className="space-y-4">
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          if (event.dataTransfer.files.length > 0) void upload(event.dataTransfer.files);
        }}
        className={cx(
          "flex flex-col items-center gap-2 rounded-2xl border-2 border-dashed px-4 py-6 text-center transition-colors",
          dragging ? "border-accent-500 bg-accent-50" : "border-ink-300 bg-ink-50/50",
        )}
      >
        <Icon name="upload" size={22} className="text-ink-400" />
        <p className="text-sm text-ink-600">Bilder hierher ziehen oder</p>
        <button type="button" disabled={busy} onClick={() => inputRef.current?.click()} className={buttonClass("secondary", "sm")}>
          {busy ? "Wird hochgeladen…" : "Dateien auswählen"}
        </button>
        <input
          ref={inputRef}
          type="file"
          accept="image/png,image/jpeg,image/webp,image/gif"
          multiple
          className="sr-only"
          aria-label="Bilder hochladen"
          onChange={(event) => event.target.files && void upload(event.target.files)}
        />
        <p className="text-xs text-ink-400">PNG, JPG, WebP, GIF · automatisch auf max. 1600 px verkleinert</p>
      </div>

      {error ? <Notice tone="error">{error}</Notice> : null}

      {loading ? (
        <p className="py-8 text-center text-sm text-ink-500">Lade Mediathek…</p>
      ) : items.length === 0 ? (
        <EmptyState icon="image" title="Noch keine Bilder" description="Lade dein erstes Bild hoch." />
      ) : (
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_16rem]">
          <ul className="grid max-h-[26rem] grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4 xl:grid-cols-5">
            {items.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => select(item)}
                  aria-pressed={item.id === activeId}
                  className={cx(
                    "group relative block aspect-square w-full overflow-hidden rounded-xl border-2 bg-ink-100 transition-all",
                    item.id === activeId ? "border-accent-600 ring-2 ring-accent-200" : "border-transparent hover:border-ink-300",
                  )}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={mediaUrl(item)} alt={item.alt || item.filename} loading="lazy" className="h-full w-full object-cover" />
                  {!item.alt ? (
                    <span className="absolute bottom-1 left-1 rounded bg-amber-500 px-1 text-[10px] font-semibold text-white">ALT?</span>
                  ) : null}
                </button>
              </li>
            ))}
          </ul>

          <aside className="rounded-xl border border-ink-200 p-3" aria-live="polite">
            {active ? (
              <div className="space-y-3">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={mediaUrl(active)} alt="" className="aspect-video w-full rounded-lg bg-ink-100 object-contain" />
                <div className="text-xs text-ink-500">
                  <p className="truncate font-medium text-ink-800">{active.filename}</p>
                  <p>
                    {active.width && active.height ? `${active.width}×${active.height} · ` : ""}
                    {formatBytes(active.size)}
                  </p>
                </div>
                <div>
                  <label htmlFor="media-alt" className="mb-1 block text-xs font-medium text-ink-700">
                    Alt-Text
                  </label>
                  <input
                    id="media-alt"
                    value={altDraft}
                    maxLength={200}
                    onChange={(event) => setAltDraft(event.target.value)}
                    onBlur={() => void saveAlt()}
                    placeholder="Bild kurz beschreiben"
                    className={INPUT_CLASS}
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {onSelect ? (
                    <button
                      type="button"
                      className={buttonClass("primary", "sm")}
                      onClick={async () => {
                        const updated = await saveAlt();
                        if (updated) onSelect(updated);
                      }}
                    >
                      <Icon name="check" size={14} />
                      Verwenden
                    </button>
                  ) : (
                    <button
                      type="button"
                      className={buttonClass("secondary", "sm")}
                      onClick={() => void navigator.clipboard.writeText(`${window.location.origin}${mediaUrl(active)}`)}
                    >
                      <Icon name="link" size={14} />
                      URL kopieren
                    </button>
                  )}
                  <button type="button" onClick={() => void remove()} className={buttonClass("danger", "sm")}>
                    <Icon name="trash" size={14} />
                    Löschen
                  </button>
                </div>
              </div>
            ) : (
              <p className="py-6 text-center text-sm text-ink-500">Bild auswählen, um Details zu sehen.</p>
            )}
          </aside>
        </div>
      )}
    </div>
  );
}
