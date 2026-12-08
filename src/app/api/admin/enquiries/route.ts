import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/adminAuth";
import { getContactEnquiries } from "@/lib/adminStore";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const session = await getAdminSession(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized access" }, { status: 401 });
  }

  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || "all";
  const query = searchParams.get("query") || "";
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "15", 10);

  try {
    const result = await getContactEnquiries({
      status,
      query,
      page,
      limit,
    });
    return NextResponse.json(result);
  } catch (error) {
    console.error("Admin contact enquiry query failed:", error);
    return NextResponse.json({ error: "Contact enquiries are temporarily unavailable." }, { status: 503 });
  }
}
