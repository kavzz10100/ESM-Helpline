import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { getServiceRequestById, updateServiceRequest } from "@/lib/adminStore";

export const runtime = "nodejs";

export async function GET(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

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
  const session = await getAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { id } = await context.params;

  try {
    const body = await req.json();
    const { status, public_note, internal_notes, assigned_to } = body;

    const validStatuses = [
      "received",
      "in_review",
      "awaiting_documents",
      "in_progress",
      "completed",
      "closed",
    ];

    if (status && !validStatuses.includes(status)) {
      return NextResponse.json(
        { error: `Invalid status. Must be one of: ${validStatuses.join(", ")}` },
        { status: 400 }
      );
    }

    const result = await updateServiceRequest(
      id,
      {
        status,
        public_note,
        internal_notes,
        assigned_to,
      },
      {
        username: session.username,
        name: session.name,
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
