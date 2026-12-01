import { NextResponse } from "next/server";
import { getUserSession } from "@/lib/userAuth";
import { getUserRequestsByAccount } from "@/lib/adminStore";
import { getService } from "@/lib/services";

export const runtime = "nodejs";

export async function GET(req: Request) {
  const session = await getUserSession(req);
  if (!session) {
    return NextResponse.json({ error: "Unauthorized. Please sign in." }, { status: 401 });
  }

  const rawRequests = await getUserRequestsByAccount({
    mobile: session.mobile,
    email: session.email || undefined,
  });

  // Calculate analytics
  const statusCounts = {
    received: 0,
    in_review: 0,
    awaiting_documents: 0,
    in_progress: 0,
    completed: 0,
    closed: 0,
  };

  const serviceDistribution: Record<string, number> = {};

  const enrichedRequests = rawRequests.map((r) => {
    if (r.status in statusCounts) {
      statusCounts[r.status as keyof typeof statusCounts]++;
    }

    const svc = getService(r.service_slug);
    const serviceTitle = svc?.title || r.service_slug.replace(/-/g, " ").toUpperCase();
    serviceDistribution[serviceTitle] = (serviceDistribution[serviceTitle] || 0) + 1;

    return {
      id: r.id,
      request_id: r.request_id,
      service_slug: r.service_slug,
      full_name: r.full_name,
      relationship: r.relationship,
      location: r.location,
      preferred_contact: r.preferred_contact,
      preferred_language: r.preferred_language,
      message: r.message,
      status: r.status,
      public_note: r.public_note,
      assigned_to: r.assigned_to ? "Assigned (Veteran Coordinator)" : null,
      created_at: r.created_at,
      updated_at: r.updated_at,
      serviceTitle,
      serviceCategory: svc?.category || "Welfare Support",
    };
  });

  const total = rawRequests.length;
  const activeCount =
    statusCounts.received +
    statusCounts.in_review +
    statusCounts.awaiting_documents +
    statusCounts.in_progress;
  const completedCount = statusCounts.completed;
  const resolutionRate = total > 0 ? Math.round((completedCount / total) * 100) : 0;

  return NextResponse.json({
    success: true,
    user: {
      id: session.id,
      name: session.name,
      email: session.email,
      mobile: session.mobile,
    },
    analytics: {
      total,
      activeCount,
      completedCount,
      awaitingDocsCount: statusCounts.awaiting_documents,
      resolutionRate,
      statusBreakdown: statusCounts,
      serviceDistribution,
    },
    requests: enrichedRequests,
  });
}
