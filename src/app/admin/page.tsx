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
  title: "Admin Operations Console | ESM Helpline Polur",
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

  let stats;
  let requestsData;
  let enquiriesData;
  try {
    [stats, requestsData, enquiriesData] = await Promise.all([
      getAdminStats(),
      getServiceRequests({ page: 1, limit: 15 }),
      getContactEnquiries({ page: 1, limit: 15 }),
    ]);
  } catch (error) {
    console.error("Admin dashboard preload failed:", error);
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F7F8FA] px-4 text-[#202938]">
        <section className="max-w-xl rounded-2xl border border-[#E5E7EB] bg-white p-8 shadow-sm">
          <h1 className="text-xl font-semibold">Dashboard data is unavailable</h1>
          <p className="mt-3 text-sm leading-6 text-[#64748B]">
            The console could not load operational records from Supabase. No sample statistics or
            requests are displayed. Verify the database configuration and that the current schema
            has been applied, then reload this page.
          </p>
        </section>
      </main>
    );
  }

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
