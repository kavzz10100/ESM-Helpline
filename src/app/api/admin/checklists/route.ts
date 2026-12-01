import { NextRequest, NextResponse } from "next/server";
import {
  ALL_ADMIN_ROLES,
  CONTENT_MANAGER_ROLES,
  requireAdminRole,
} from "@/lib/adminAuth";
import {
  getAllServiceChecklists,
  getServiceChecklist,
  updateServiceChecklist,
  resetServiceChecklist,
} from "@/lib/checklistStore";
import type { ChecklistServiceKey } from "@/lib/checklistData";
import { recordAuditLog } from "@/lib/auditStore";

export async function GET(req: NextRequest) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key") as ChecklistServiceKey | null;

  if (key) {
    const checklist = getServiceChecklist(key);
    if (!checklist) {
      return NextResponse.json({ error: "Checklist not found" }, { status: 404 });
    }
    return NextResponse.json({ checklist });
  }

  return NextResponse.json({ checklists: getAllServiceChecklists() });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const {
      key,
      title,
      summary,
      officialAuthority,
      officialPortalLabel,
      officialPortalUrl,
      documents,
    } = body;

    if (!key) {
      return NextResponse.json({ error: "Missing required field: key" }, { status: 400 });
    }

    const updated = updateServiceChecklist(key as ChecklistServiceKey, {
      title,
      summary,
      officialAuthority,
      officialPortalLabel,
      officialPortalUrl,
      documents,
    });

    if (!updated) {
      return NextResponse.json({ error: "Checklist service key not found" }, { status: 404 });
    }

    recordAuditLog({
      category: "content_update",
      action: "CHECKLIST_UPDATED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "document_checklist",
      targetId: key,
      summary: `Updated document checklist for ${updated.shortTitle}.`,
    });

    return NextResponse.json({
      success: true,
      message: `Updated document checklist for ${updated.shortTitle}.`,
      checklist: updated,
    });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to save checklist";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const { action, key } = body;

    if (action === "reset" && key) {
      const reset = resetServiceChecklist(key as ChecklistServiceKey);
      if (!reset) {
        return NextResponse.json({ error: "Checklist service key not found" }, { status: 404 });
      }
      return NextResponse.json({
        success: true,
        message: `Reset ${reset.shortTitle} checklist back to verified defaults.`,
        checklist: reset,
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to reset checklist";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
