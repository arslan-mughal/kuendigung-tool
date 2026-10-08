import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/session";

export const dynamic = "force-dynamic";

const MAX_BYTES = 4 * 1024 * 1024; // stays below typical serverless body limits
const ALLOWED_TYPES = new Set(["image/png", "image/jpeg", "image/webp", "image/gif"]);

const MEDIA_SELECT = {
  id: true,
  filename: true,
  mimeType: true,
  size: true,
  width: true,
  height: true,
  alt: true,
  createdAt: true,
} as const;

function unauthorized(): NextResponse {
  return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
}

function toInt(value: FormDataEntryValue | null): number | null {
  if (typeof value !== "string") return null;
  const n = Number.parseInt(value, 10);
  return Number.isFinite(n) && n > 0 && n < 20_000 ? n : null;
}

/** Magic-number check so a renamed file cannot be stored as an image. */
function matchesSignature(bytes: Uint8Array, mime: string): boolean {
  const starts = (...sig: number[]) => sig.every((b, i) => bytes[i] === b);
  switch (mime) {
    case "image/png":
      return starts(0x89, 0x50, 0x4e, 0x47);
    case "image/jpeg":
      return starts(0xff, 0xd8, 0xff);
    case "image/gif":
      return starts(0x47, 0x49, 0x46, 0x38);
    case "image/webp":
      return starts(0x52, 0x49, 0x46, 0x46) && bytes[8] === 0x57 && bytes[9] === 0x45;
    default:
      return false;
  }
}

export async function GET(): Promise<NextResponse> {
  if (!(await getAdminSession())) return unauthorized();
  const items = await prisma.mediaAsset.findMany({
    orderBy: { createdAt: "desc" },
    take: 200,
    select: MEDIA_SELECT,
  });
  return NextResponse.json({ items }, { headers: { "Cache-Control": "no-store" } });
}

export async function POST(request: Request): Promise<NextResponse> {
  if (!(await getAdminSession())) return unauthorized();

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const file = form.get("file");
  if (!(file instanceof File)) return NextResponse.json({ error: "Keine Datei übermittelt." }, { status: 400 });
  if (!ALLOWED_TYPES.has(file.type)) {
    return NextResponse.json({ error: "Erlaubt sind PNG, JPG, WebP und GIF." }, { status: 415 });
  }
  if (file.size === 0) return NextResponse.json({ error: "Die Datei ist leer." }, { status: 400 });
  if (file.size > MAX_BYTES) {
    return NextResponse.json({ error: "Die Datei ist größer als 4 MB." }, { status: 413 });
  }

  const bytes = new Uint8Array(await file.arrayBuffer());
  if (!matchesSignature(bytes, file.type)) {
    return NextResponse.json({ error: "Der Dateiinhalt passt nicht zum Dateityp." }, { status: 415 });
  }

  const altRaw = form.get("alt");
  const alt = typeof altRaw === "string" ? altRaw.trim().slice(0, 200) : "";
  const filename = file.name.replace(/[^\w.\- ]+/g, "_").slice(0, 120) || "bild";

  const asset = await prisma.mediaAsset.create({
    data: {
      filename,
      mimeType: file.type,
      size: bytes.byteLength,
      width: toInt(form.get("width")),
      height: toInt(form.get("height")),
      alt,
      data: bytes,
    },
    select: MEDIA_SELECT,
  });

  return NextResponse.json({ item: { ...asset, url: `/media/${asset.id}` } }, { status: 201 });
}
