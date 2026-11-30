import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { getAdminStats } from "@/lib/adminStore";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const session = await getAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const stats = await getAdminStats();
  return NextResponse.json({ stats });
}
