import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { updateContactEnquiry } from "@/lib/adminStore";

export const runtime = "nodejs";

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
      return NextResponse.json({ error: result.error || "Update failed." }, { status: 400 });
    }

    return NextResponse.json({ success: true, enquiry: result.enquiry });
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid enquiry update request." },
      { status: 400 }
    );
  }
}
