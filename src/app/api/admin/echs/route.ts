import { NextRequest, NextResponse } from "next/server";
import {
  ALL_ADMIN_ROLES,
  CONTENT_MANAGER_ROLES,
  DESTRUCTIVE_ADMIN_ROLES,
  requireAdminRole,
} from "@/lib/adminAuth";
import {
  addEchsFacility,
  deleteEchsFacility,
  getAllEchsFacilities,
  resetEchsStore,
  updateEchsFacility,
} from "@/lib/echsStore";
import { getAllWelfareStates } from "@/lib/welfareStore";
import { recordAuditLog } from "@/lib/auditStore";

export async function GET(req: NextRequest) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const facilities = getAllEchsFacilities();
  const states = getAllWelfareStates().map((s) => ({
    slug: s.slug,
    name: s.name,
  }));

  return NextResponse.json({ facilities, states });
}

export async function POST(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();

    if (body.action === "reset") {
      const facilities = resetEchsStore();
      recordAuditLog({
        category: "content_update",
        action: "ECHS_DIRECTORY_RESET",
        actor: auth.session.name,
        actorRole: auth.session.role,
        targetType: "echs_directory",
        targetId: "all",
        summary: "Reset ECHS locator records to the verified default dataset.",
      });
      return NextResponse.json({
        success: true,
        message: "Reset ECHS directory to verified defaults.",
        facilities,
      });
    }

    if (!body.name || !body.stateSlug || !body.stateName || !body.district || !body.address) {
      return NextResponse.json(
        { error: "Name, state, district, and address are required." },
        { status: 400 }
      );
    }

    const created = addEchsFacility({
      name: body.name.trim(),
      facilityCategory: body.facilityCategory || "polyclinic",
      subType: body.subType?.trim() || undefined,
      stateSlug: body.stateSlug,
      stateName: body.stateName,
      district: body.district.trim(),
      city: (body.city || body.district).trim(),
      address: body.address.trim(),
      phone: body.phone?.trim() || null,
      mobile: body.mobile?.trim() || null,
      email: body.email?.trim() || null,
      officerInCharge: body.officerInCharge?.trim() || null,
      publishedSpecialties: Array.isArray(body.publishedSpecialties)
        ? body.publishedSpecialties
        : [],
      specialtiesNote:
        body.specialtiesNote?.trim() ||
        "Verify current empanelment and treatment scope on echs.gov.in.",
      referralRequired: Boolean(body.referralRequired),
      mapsUrl: body.mapsUrl?.trim() || undefined,
      sourceTitle: body.sourceTitle?.trim() || "Official ECHS Directory",
      sourceUrl: body.sourceUrl?.trim() || "https://www.echs.gov.in/",
      lastVerifiedDate:
        body.lastVerifiedDate?.trim() || new Date().toISOString().split("T")[0],
      verificationStatus:
        body.verificationStatus || "Verified Official Record",
    });

    recordAuditLog({
      category: "content_update",
      action: "ECHS_FACILITY_ADDED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "echs_facility",
      targetId: created.id,
      summary: `Added ECHS facility "${created.name}" (${created.stateName}).`,
    });

    return NextResponse.json({
      success: true,
      message: `Added ${created.name} to ECHS directory.`,
      facility: created,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to add facility";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function PUT(req: NextRequest) {
  const auth = await requireAdminRole(req, CONTENT_MANAGER_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const body = await req.json();
    const { id, ...updates } = body;

    if (!id) {
      return NextResponse.json({ error: "Facility id is required." }, { status: 400 });
    }

    const updated = updateEchsFacility(id, updates);
    if (!updated) {
      return NextResponse.json({ error: "Facility not found." }, { status: 404 });
    }

    recordAuditLog({
      category: "content_update",
      action: "ECHS_FACILITY_UPDATED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "echs_facility",
      targetId: updated.id,
      summary: `Updated ECHS facility "${updated.name}".`,
    });

    return NextResponse.json({
      success: true,
      message: `Updated ${updated.name}.`,
      facility: updated,
    });
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Failed to update facility";
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

export async function DELETE(req: NextRequest) {
  const auth = await requireAdminRole(req, DESTRUCTIVE_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const id = searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing facility id." }, { status: 400 });
  }

  const removed = deleteEchsFacility(id);
  if (!removed) {
    return NextResponse.json({ error: "Facility not found." }, { status: 404 });
  }

  recordAuditLog({
    category: "content_update",
    action: "ECHS_FACILITY_DELETED",
    actor: auth.session.name,
    actorRole: auth.session.role,
    targetType: "echs_facility",
    targetId: id,
    summary: `Deleted ECHS facility ${id}.`,
  });

  return NextResponse.json({
    success: true,
    message: "Facility deleted from ECHS locator.",
  });
}
