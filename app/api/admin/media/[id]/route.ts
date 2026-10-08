import { NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { getAdminSession } from "@/lib/session";

export const dynamic = "force-dynamic";

type Ctx = { params: Promise<{ id: string }> };

export async function PATCH(request: Request, { params }: Ctx): Promise<NextResponse> {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
  const { id } = await params;

  const body: unknown = await request.json().catch(() => null);
  const alt =
    typeof body === "object" && body !== null && typeof (body as { alt?: unknown }).alt === "string"
      ? (body as { alt: string }).alt.trim().slice(0, 200)
      : null;
  if (alt === null) return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });

  const result = await prisma.mediaAsset.updateMany({ where: { id }, data: { alt } });
  if (result.count === 0) return NextResponse.json({ error: "Nicht gefunden." }, { status: 404 });
  return NextResponse.json({ ok: true, alt });
}

export async function DELETE(_request: Request, { params }: Ctx): Promise<NextResponse> {
  if (!(await getAdminSession())) return NextResponse.json({ error: "Nicht angemeldet." }, { status: 401 });
  const { id } = await params;
  const result = await prisma.mediaAsset.deleteMany({ where: { id } });
  if (result.count === 0) return NextResponse.json({ error: "Nicht gefunden." }, { status: 404 });
  return NextResponse.json({ ok: true });
}
