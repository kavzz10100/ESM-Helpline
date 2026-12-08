import { NextResponse } from "next/server";
import { ALL_ADMIN_ROLES, requireAdminRole } from "@/lib/adminAuth";
import { getServiceRequests } from "@/lib/adminStore";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "all";
  const service = searchParams.get("service") || "all";
  const priority = searchParams.get("priority") || "all";
  const assignedTo = searchParams.get("assignedTo") || "all";
  const query = searchParams.get("query") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "15", 10);

  try {
    const result = await getServiceRequests({
      status,
      service,
      priority,
      assignedTo,
      query,
      page,
      limit,
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Admin service request query failed:", error);
    return NextResponse.json({ error: "Service requests are temporarily unavailable." }, { status: 503 });
  }
}
