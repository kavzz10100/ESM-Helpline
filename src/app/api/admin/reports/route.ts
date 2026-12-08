import { NextResponse } from "next/server";
import { ALL_ADMIN_ROLES, requireAdminRole } from "@/lib/adminAuth";
import { getAdminReportsData } from "@/lib/adminStore";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  try {
    const reports = await getAdminReportsData();
    return NextResponse.json({ reports });
  } catch (error) {
    console.error("Admin report query failed:", error);
    return NextResponse.json({ error: "Reports are temporarily unavailable." }, { status: 503 });
  }
}
