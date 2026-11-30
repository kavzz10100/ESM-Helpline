import { redirect } from "next/navigation";
import type { Metadata } from "next";
import { getAdminSession } from "@/lib/adminAuth";
import {
  getAdminStats,
  getServiceRequests,
  getContactEnquiries,
} from "@/lib/adminStore";
import { AdminDashboardClient } from "@/components/admin/AdminDashboardClient";

export const metadata: Metadata = {
  title: "Admin Operations Console | Ex-Army Helpline",
  description: "Secure management console for veteran service requests, pension assistance, and customer enquiries.",
  robots: {
    index: false,
    follow: false,
  },
};

export default async function AdminPage() {
  const session = await getAdminSession();
  if (!session) {
    redirect("/admin/login");
  }

  // Preload initial dashboard data server-side
  const [stats, requestsData, enquiriesData] = await Promise.all([
    getAdminStats(),
    getServiceRequests({ page: 1, limit: 15 }),
    getContactEnquiries({ page: 1, limit: 15 }),
  ]);

  return (
    <AdminDashboardClient
      user={{
        username: session.username,
        name: session.name,
        role: session.role,
      }}
      initialStats={stats}
      initialRequests={requestsData.requests}
      initialTotalRequests={requestsData.total}
      initialEnquiries={enquiriesData.enquiries}
      initialTotalEnquiries={enquiriesData.total}
    />
  );
}
