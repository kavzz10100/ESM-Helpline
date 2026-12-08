import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { getAdminStats } from "@/lib/adminStore";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const session = await getAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  try {
    const stats = await getAdminStats();
    return NextResponse.json({ stats });
  } catch (error) {
    console.error("Admin statistics query failed:", error);
    return NextResponse.json({ error: "Dashboard statistics are temporarily unavailable." }, { status: 503 });
  }
}
