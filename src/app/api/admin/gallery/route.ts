import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ALL_ADMIN_ROLES,
  CONTENT_MANAGER_ROLES,
  DESTRUCTIVE_ADMIN_ROLES,
  requireAdminRole,
} from "@/lib/adminAuth";
import { createGalleryItem, deleteGalleryItem, getAllGalleryItems } from "@/lib/galleryStore";
import { recordAuditLog } from "@/lib/auditStore";

const imageUrlSchema = z
  .string()
  .trim()
  .min(1, "Image URL or /uploads/ path is required")
  .max(500)
  .refine(
    (v) => v.startsWith("/") || v.startsWith("https://") || v.startsWith("http://"),
    "Image must be a relative path (e.g. /uploads/gallery/photo.webp) or https:// URL"
  );

const createSchema = z.object({
  src: imageUrlSchema,
  alt: z.string().trim().min(3, "Alt description is required").max(220),
  caption: z.string().trim().max(240).optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const items = getAllGalleryItems();
  return NextResponse.json({ items });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid gallery item payload" },
        { status: 400 }
      );
    }

    const created = createGalleryItem(parsed.data);
    recordAuditLog({
      category: "content_update",
      action: "GALLERY_ITEM_CREATED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "gallery_item",
      targetId: created.id,
      summary: `Added gallery photo "${created.alt}"`,
    });

    return NextResponse.json({ item: created }, { status: 201 });
  } catch (err) {
    console.error("Failed creating gallery item:", err);
    return NextResponse.json({ error: "Failed to save gallery photo." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminRole(req, DESTRUCTIVE_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Gallery item ID is required." }, { status: 400 });
  }

  const deleted = deleteGalleryItem(id);
  if (!deleted) {
    return NextResponse.json({ error: "Gallery item not found." }, { status: 404 });
  }

  recordAuditLog({
    category: "content_update",
    action: "GALLERY_ITEM_DELETED",
    actor: auth.session.name,
    actorRole: auth.session.role,
    targetType: "gallery_item",
    targetId: id,
    summary: `Removed gallery photo ${id}`,
  });

  return NextResponse.json({ success: true });
}
