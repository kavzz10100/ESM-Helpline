import { NextRequest, NextResponse } from "next/server";
import {
  ALL_ADMIN_ROLES,
  CONTENT_MANAGER_ROLES,
  requireAdminRole,
} from "@/lib/adminAuth";
import {
  getAllWelfareStates,
  getStateWelfare,
  updateStateWelfare,
  resetStateWelfare,
} from "@/lib/welfareStore";
import { recordAuditLog } from "@/lib/auditStore";

export async function GET(req: NextRequest) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const slug = searchParams.get("slug");

  if (slug) {
    const state = getStateWelfare(slug);
    if (!state) {
      return NextResponse.json({ error: "State not found" }, { status: 404 });
    }
    return NextResponse.json({ state });
  }

  const allStates = getAllWelfareStates().map((s) => ({
    slug: s.slug,
    name: s.name,
    category: s.category,
    rsbName: s.rsb.boardName,
    phone: s.rsb.phone,
    email: s.rsb.email,
    website: s.rsb.officialWebsite,
    status: s.rsb.status,
    districtCount: s.districts.length,
    schemeCount: s.schemes.length,
    lastUpdatedDate: s.lastUpdatedDate,
  }));

  return NextResponse.json({ states: allStates });
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const { slug, rsb, districts, schemes, verificationSummary } = body;

    if (!slug) {
      return NextResponse.json({ error: "Missing required field: slug" }, { status: 400 });
    }

    const updated = updateStateWelfare(slug, {
      rsb,
      districts,
      schemes,
      verificationSummary,
    });

    if (!updated) {
      return NextResponse.json({ error: "Failed to update state record" }, { status: 404 });
    }

    recordAuditLog({
      category: "content_update",
      action: "WELFARE_DIRECTORY_UPDATED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "welfare_state",
      targetId: updated.slug,
      summary: `Updated state welfare directory, contacts & schemes for ${updated.name}.`,
    });

    return NextResponse.json({
      success: true,
      message: `Successfully updated welfare records for ${updated.name}`,
      state: updated,
    });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Failed to process update request" },
      { status: 500 }
    );
  }
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const { action, slug } = body;

    if (action === "reset" && slug) {
      const reset = resetStateWelfare(slug);
      if (!reset) {
        return NextResponse.json({ error: "State not found" }, { status: 404 });
      }
      recordAuditLog({
        category: "content_update",
        action: "WELFARE_DIRECTORY_RESET",
        actor: auth.session.name,
        actorRole: auth.session.role,
        targetType: "welfare_state",
        targetId: reset.slug,
        summary: `Reset welfare records for ${reset.name} back to default baseline.`,
      });
      return NextResponse.json({
        success: true,
        message: `Reset ${reset.name} back to official default baseline.`,
        state: reset,
      });
    }

    return NextResponse.json({ error: "Invalid action" }, { status: 400 });
  } catch (err: any) {
    return NextResponse.json(
      { error: err.message || "Internal server error" },
      { status: 500 }
    );
  }
}
