import { NextResponse } from "next/server";
import { ALL_ADMIN_ROLES, requireAdminRole } from "@/lib/adminAuth";
import { updateContactEnquiry } from "@/lib/adminStore";
import { recordAuditLog } from "@/lib/auditStore";

export const runtime = "nodejs";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;

  try {
    const body = await req.json();
    const { status, admin_notes } = body;

    const validStatuses = ["new", "contacted", "resolved", "closed"];
    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${validStatuses.join(", ")}` },
        { status: 400 }
      );
    }

    const result = await updateContactEnquiry(id, {
      status,
      admin_notes,
    });

    if (!result.success) {
      const notFound = result.error?.toLowerCase().includes("not found");
      return NextResponse.json(
        { error: result.error || "Update failed." },
        { status: notFound ? 404 : 503 }
      );
    }

    recordAuditLog({
      category: "status_change",
      action: "ENQUIRY_UPDATED",
      actor: auth.session.name,
      actorRole: auth.session.role,
      targetType: "contact_enquiry",
      targetId: id,
      summary: `Updated contact enquiry ${id}${status ? ` (status: ${status})` : ""}.`,
    });

    return NextResponse.json({ success: true, enquiry: result.enquiry });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid enquiry update request." },
      { status: 400 }
    );
  }
}
