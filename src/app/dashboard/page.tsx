import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getUserSession } from "@/lib/userAuth";
import { getUserRequestsByAccount } from "@/lib/adminStore";
import { getService } from "@/lib/services";
import { UserDashboardClient } from "@/components/dashboard/UserDashboardClient";

export const metadata: Metadata = {
  title: "Veteran Welfare Dashboard | ESM Helpline Polur",
  description: "View and track your pension assistance, SPARSH updates, and welfare requests in real time.",
  robots: { index: false, follow: false },
};

export default async function DashboardPage() {
  const session = await getUserSession();
  if (!session) {
    redirect("/login?redirect=/dashboard");
  }

  const rawRequests = await getUserRequestsByAccount({
    mobile: session.mobile,
    email: session.email || undefined,
  });

  const enrichedRequests = rawRequests.map((r) => {
    const svc = getService(r.service_slug);
    return {
      ...r,
      serviceTitle: svc?.title || r.service_slug.replace(/-/g, " ").toUpperCase(),
      serviceCategory: svc?.category || "Welfare Support",
    };
  });

  return (
    <UserDashboardClient
      user={{
        id: session.id,
        name: session.name,
        email: session.email,
        mobile: session.mobile,
        role: session.role,
      }}
      initialRequests={enrichedRequests}
    />
  );
}
