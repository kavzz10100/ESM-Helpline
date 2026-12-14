import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ALL_ADMIN_ROLES,
  CONTENT_MANAGER_ROLES,
  DESTRUCTIVE_ADMIN_ROLES,
  requireAdminRole,
} from "@/lib/adminAuth";
import { MEDIA_CATEGORIES } from "@/data/mediaVideos";
import { createMediaVideo, deleteMediaVideo, getAllMediaVideos } from "@/lib/mediaStore";
import { recordAuditLog } from "@/lib/auditStore";

const mediaUrlSchema = z
  .string()
  .trim()
  .min(1)
  .max(500)
  .refine(
    (v) => v.startsWith("/") || v.startsWith("https://") || v.startsWith("http://"),
    "Must be a relative path (e.g. /videos/clip.mp4) or http(s) URL"
  );

const createSchema = z.object({
  title: z.string().trim().min(4).max(160),
  category: z.enum(MEDIA_CATEGORIES as [string, ...string[]]),
  duration: z.string().trim().min(2).max(20),
  description: z.string().trim().min(10).max(500),
  posterImage: mediaUrlSchema,
  sourceType: z.enum(["mp4", "embed"]),
  videoUrl: mediaUrlSchema.optional(),
  embedUrl: mediaUrlSchema.optional(),
  publishedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  relatedServiceHref: z.string().trim().max(200).optional(),
  relatedServiceLabel: z.string().trim().max(80).optional(),
  status: z.enum(["published", "draft"]).optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const videos = getAllMediaVideos({ includeUnpublished: true });
  return NextResponse.json({ videos });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const parsed = createSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid media payload" },
        { status: 400 }
      );
    }

    const d = parsed.data;
    if (d.sourceType === "mp4" && !d.videoUrl) {
      return NextResponse.json({ error: "MP4 video URL or /videos/ path is required." }, { status: 400 });
    }
    if (d.sourceType === "embed" && !d.embedUrl) {
      return NextResponse.json({ error: "YouTube or Instagram embed URL is required." }, { status: 400 });
    }

    const created = createMediaVideo({
      title: d.title,
      category: d.category as (typeof MEDIA_CATEGORIES)[number],
      duration: d.duration,
      description: d.description,
      posterImage: d.posterImage,
      sourceType: d.sourceType,
      videoUrl: d.videoUrl,
      embedUrl: d.embedUrl,
      publishedDate: d.publishedDate,
      relatedServiceHref: d.relatedServiceHref || undefined,
      relatedServiceLabel: d.relatedServiceLabel || undefined,
      status: d.status ?? "published",
    });

    recordAuditLog({
      category: "content_update",
      action: "MEDIA_VIDEO_CREATED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "media_video",
      targetId: created.id,
      summary: `Added media video "${created.title}" (${created.category})`,
    });

    return NextResponse.json({ video: created }, { status: 201 });
  } catch (err) {
    console.error("Failed creating media video:", err);
    return NextResponse.json({ error: "Failed to save media video." }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminRole(req, DESTRUCTIVE_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Video ID is required." }, { status: 400 });
  }

  const deleted = deleteMediaVideo(id);
  if (!deleted) {
    return NextResponse.json(
      { error: "Built-in starter videos are managed in src/data/mediaVideos.ts; only custom uploaded entries can be deleted here." },
      { status: 404 }
    );
  }

  recordAuditLog({
    category: "content_update",
    action: "MEDIA_VIDEO_DELETED",
    actor: auth.session.name,
    actorRole: auth.session.role,
    targetType: "media_video",
    targetId: id,
    summary: `Deleted custom media video ${id}`,
  });

  return NextResponse.json({ success: true });
}
