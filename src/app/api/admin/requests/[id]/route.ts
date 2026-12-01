import { NextResponse } from "next/server";
import { ALL_ADMIN_ROLES, requireAdminRole } from "@/lib/adminAuth";
import { getServiceRequestById, updateServiceRequest } from "@/lib/adminStore";

export const runtime = "nodejs";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { id } = await context.params;
  const data = await getServiceRequestById(id);

  if (!data.request) {
    return NextResponse.json({ error: "Service request not found." }, { status: 404 });
  }

  return NextResponse.json(data);
}

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;
  const { session } = auth;

  const { id } = await context.params;

  try {
    const body = await req.json();
    const {
      status,
      priority,
      follow_up_date,
      follow_up_note,
      public_note,
      internal_notes,
      assigned_to,
    } = body;

    const validStatuses = [
      "received",
      "in_review",
      "volunteer_assigned",
      "awaiting_documents",
      "in_progress",
      "completed",
      "closed",
    ];
    const validPriorities = ["low", "normal", "high", "urgent"];

    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${validStatuses.join(", ")}` },
        { status: 400 }
      );
    }

    if (priority && !validPriorities.includes(priority)) {
      return NextResponse.json(
        { error: `Invalid priority. Must be one of: ${validPriorities.join(", ")}` },
        { status: 400 }
      );
    }

    if (follow_up_date && !/^\d{4}-\d{2}-\d{2}$/.test(follow_up_date)) {
      return NextResponse.json(
        { error: "Follow-up date must be in YYYY-MM-DD format." },
        { status: 400 }
      );
    }

    const result = await updateServiceRequest(
      id,
      {
        status,
        priority,
        follow_up_date,
        follow_up_note,
        public_note,
        internal_notes,
        assigned_to,
      },
      {
        username: session.username,
        name: session.name,
        role: session.role,
      }
    );

    if (!result.success) {
      return NextResponse.json({ error: result.error || "Update failed." }, { status: 400 });
    }

    return NextResponse.json({ success: true, request: result.request });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request payload or processing failure." },
      { status: 400 }
    );
  }
}
