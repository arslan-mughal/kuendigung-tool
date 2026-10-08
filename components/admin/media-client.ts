"use client";

export interface MediaItem {
  id: string;
  filename: string;
  mimeType: string;
  size: number;
  width: number | null;
  height: number | null;
  alt: string;
  createdAt: string;
  url?: string;
}

export const mediaUrl = (item: Pick<MediaItem, "id">): string => `/media/${item.id}`;

const MAX_EDGE = 1600;
const MAX_UPLOAD = 4 * 1024 * 1024;

interface Prepared {
  blob: Blob;
  name: string;
  width: number;
  height: number;
}

/** Downscale to max 1600px and convert to WebP (GIFs stay untouched to keep animation). */
async function prepare(file: File): Promise<Prepared> {
  if (file.type === "image/gif") {
    const bitmap = await createImageBitmap(file);
    const result = { blob: file, name: file.name, width: bitmap.width, height: bitmap.height };
    bitmap.close();
    return result;
  }
  const bitmap = await createImageBitmap(file);
  const scale = Math.min(1, MAX_EDGE / Math.max(bitmap.width, bitmap.height));
  const width = Math.max(1, Math.round(bitmap.width * scale));
  const height = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) {
    bitmap.close();
    return { blob: file, name: file.name, width: bitmap.width, height: bitmap.height };
  }
  ctx.drawImage(bitmap, 0, 0, width, height);
  bitmap.close();
  const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, "image/webp", 0.85));
  if (!blob || (blob.size >= file.size && scale === 1)) {
    return { blob: file, name: file.name, width, height };
  }
  return { blob, name: file.name.replace(/\.[^.]+$/, "") + ".webp", width, height };
}

export async function uploadImage(file: File, alt = ""): Promise<MediaItem> {
  if (!/^image\/(png|jpeg|webp|gif)$/.test(file.type)) {
    throw new Error("Erlaubt sind PNG, JPG, WebP und GIF.");
  }
  const prepared = await prepare(file);
  if (prepared.blob.size > MAX_UPLOAD) throw new Error("Das Bild ist auch nach der Verkleinerung größer als 4 MB.");

  const form = new FormData();
  form.set("file", new File([prepared.blob], prepared.name, { type: prepared.blob.type }));
  form.set("width", String(prepared.width));
  form.set("height", String(prepared.height));
  form.set("alt", alt);

  const response = await fetch("/api/admin/media", { method: "POST", body: form });
  const payload: unknown = await response.json().catch(() => null);
  const record = typeof payload === "object" && payload !== null ? (payload as Record<string, unknown>) : {};
  if (!response.ok) {
    throw new Error(typeof record.error === "string" ? record.error : "Upload fehlgeschlagen.");
  }
  return record.item as MediaItem;
}

export async function listMedia(): Promise<MediaItem[]> {
  const response = await fetch("/api/admin/media", { cache: "no-store" });
  if (!response.ok) throw new Error("Mediathek konnte nicht geladen werden.");
  const payload = (await response.json()) as { items: MediaItem[] };
  return payload.items;
}

export async function updateMediaAlt(id: string, alt: string): Promise<void> {
  const response = await fetch(`/api/admin/media/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ alt }),
  });
  if (!response.ok) throw new Error("Alt-Text konnte nicht gespeichert werden.");
}

export async function deleteMedia(id: string): Promise<void> {
  const response = await fetch(`/api/admin/media/${id}`, { method: "DELETE" });
  if (!response.ok) throw new Error("Löschen fehlgeschlagen.");
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
}
