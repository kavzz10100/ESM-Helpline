import { NextRequest, NextResponse } from "next/server";
import { ALL_ADMIN_ROLES, requireAdminRole } from "@/lib/adminAuth";
import { getAuditLogs, type AuditCategory } from "@/lib/auditStore";

export const runtime = "nodejs";

export async function GET(req: NextRequest) {
  const auth = await requireAdminRole(req, ALL_ADMIN_ROLES);
  if (!auth.ok) return auth.response;

  const { searchParams } = new URL(req.url);
  const category = (searchParams.get("category") || "all") as AuditCategory | "all";
  const query = searchParams.get("query") || "";
  const limit = parseInt(searchParams.get("limit") || "100", 10);

  const logs = getAuditLogs({ category, query, limit });
  return NextResponse.json({ logs });
}
