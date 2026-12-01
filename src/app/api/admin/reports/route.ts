import { NextResponse } from "next/server";
import { ALL_ADMIN_ROLES, requireAdminRole } from "@/lib/adminAuth";
import { getAdminReportsData } from "@/lib/adminStore";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const reports = await getAdminReportsData();
  return NextResponse.json({ reports });
}
