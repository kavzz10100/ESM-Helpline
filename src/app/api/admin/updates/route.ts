import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import {
  ALL_ADMIN_ROLES,
  CONTENT_MANAGER_ROLES,
  DESTRUCTIVE_ADMIN_ROLES,
  requireAdminRole,
} from "@/lib/adminAuth";
import { UPDATE_CATEGORIES } from "@/lib/updatesData";
import {
  createWelfareUpdate,
  deleteWelfareUpdate,
  getAllWelfareUpdates,
  updateWelfareUpdate,
} from "@/lib/updatesStore";
import { recordAuditLog } from "@/lib/auditStore";

const httpsUrlSchema = z
  .string()
  .trim()
  .url("Must be a valid URL")
  .refine(
    (val) => val.startsWith("https://") || val.startsWith("http://"),
    "URL must start with https:// or http://"
  );

const optionalUrlSchema = z
  .string()
  .trim()
  .optional()
  .transform((v) => (v && v.length > 0 ? v : undefined))
  .refine(
    (val) => !val || val.startsWith("https://") || val.startsWith("http://"),
    "PDF/Document URL must start with https:// or http://"
  );

const createUpdateSchema = z.object({
  title: z.string().trim().min(5, "Title must be at least 5 characters").max(200),
  slug: z.string().trim().max(100).optional(),
  shortDescription: z.string().trim().min(10, "Short description is required").max(500),
  category: z.enum(UPDATE_CATEGORIES),
  publishedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format"),
  issuingAuthority: z.string().trim().min(2, "Issuing authority is required").max(200),
  circularReference: z.string().trim().max(200).optional(),
  officialSourceUrl: httpsUrlSchema,
  pdfUrl: optionalUrlSchema,
  lastVerifiedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Use YYYY-MM-DD format"),
  officialCircularText: z.string().trim().min(10, "Official circular details are required").max(4000),
  esmHelplineSummary: z.string().trim().min(10, "ESM Helpline Polur summary is required").max(4000),
  actionSteps: z.array(z.string().trim().max(400)).optional(),
  featured: z.boolean().optional(),
  status: z.enum(["published", "draft", "archived"]).optional(),
});

const patchUpdateSchema = z.object({
  id: z.string().trim().min(1, "Update ID is required"),
  title: z.string().trim().min(5).max(200).optional(),
  slug: z.string().trim().max(100).optional(),
  shortDescription: z.string().trim().min(10).max(500).optional(),
  category: z.enum(UPDATE_CATEGORIES).optional(),
  publishedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  issuingAuthority: z.string().trim().min(2).max(200).optional(),
  circularReference: z.string().trim().max(200).optional(),
  officialSourceUrl: httpsUrlSchema.optional(),
  pdfUrl: optionalUrlSchema,
  lastVerifiedDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/).optional(),
  officialCircularText: z.string().trim().min(10).max(4000).optional(),
  esmHelplineSummary: z.string().trim().min(10).max(4000).optional(),
  actionSteps: z.array(z.string().trim().max(400)).optional(),
  featured: z.boolean().optional(),
  status: z.enum(["published", "draft", "archived"]).optional(),
});

export async function GET(req: NextRequest) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const updates = getAllWelfareUpdates({ includeUnpublished: true });
  return NextResponse.json({ updates });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const parsed = createUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload" },
        { status: 400 }
      );
    }

    const created = createWelfareUpdate(parsed.data);
    recordAuditLog({
      category: "content_update",
      action: "CIRCULAR_CREATED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "welfare_update",
      targetId: created.id,
      summary: `Created circular "${created.title}" (${created.status}).`,
    });
    return NextResponse.json({ success: true, update: created }, { status: 201 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to create update";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const parsed = patchUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid update payload" },
        { status: 400 }
      );
    }

    const { id, ...patch } = parsed.data;
    const updated = updateWelfareUpdate(id, patch);
    if (!updated) {
      return NextResponse.json({ error: "Welfare update not found" }, { status: 404 });
    }

    recordAuditLog({
      category: "content_update",
      action: "CIRCULAR_UPDATED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "welfare_update",
      targetId: updated.id,
      summary: `Updated circular "${updated.title}" (status: ${updated.status}).`,
    });

    return NextResponse.json({ success: true, update: updated });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update record";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminRole(req, DESTRUCTIVE_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing update id" }, { status: 400 });
  }

  const deleted = deleteWelfareUpdate(id);
  if (!deleted) {
    return NextResponse.json({ error: "Welfare update not found" }, { status: 404 });
  }

  recordAuditLog({
    category: "content_update",
    action: "CIRCULAR_DELETED",
    actor: auth.session.name,
    actorRole: auth.session.role,
    targetType: "welfare_update",
    targetId: id,
    summary: `Deleted circular ${id}.`,
  });

  return NextResponse.json({ success: true });
}
