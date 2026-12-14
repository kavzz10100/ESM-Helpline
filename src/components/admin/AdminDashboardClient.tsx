"use client";

import { useState, useCallback, useEffect } from "react";
import { AdminNav } from "./AdminNav";
import { AdminStatsOverview } from "./AdminStatsOverview";
import { RequestsManager } from "./RequestsManager";
import { EnquiriesManager } from "./EnquiriesManager";
import { DocumentChecklists } from "./DocumentChecklists";
import { ContentManager } from "./ContentManager";
import { SecuritySettings } from "./SecuritySettings";
import { WelfareDirectoryManager } from "./WelfareDirectoryManager";
import { EchsLocatorManager } from "./EchsLocatorManager";
import { UpdatesManager } from "./UpdatesManager";
import { JobsManager } from "./JobsManager";
import { ReportsPanel } from "./ReportsPanel";
import { AuditLogsPanel } from "./AuditLogsPanel";
import { MediaManager } from "./MediaManager";
import { GalleryManager } from "./GalleryManager";
import type {
  AdminStats,
  ServiceRequestRecord,
  ContactEnquiryRecord,
} from "@/lib/adminStore";

interface AdminDashboardClientProps {
  user: {
    username: string;
    name: string;
    role: "super_admin" | "admin" | "officer";
  };
  initialStats: AdminStats;
  initialRequests: ServiceRequestRecord[];
  initialTotalRequests: number;
  initialEnquiries: ContactEnquiryRecord[];
  initialTotalEnquiries: number;
}

export function AdminDashboardClient({
  user,
  initialStats,
  initialRequests,
  initialTotalRequests,
  initialEnquiries,
  initialTotalEnquiries,
}: AdminDashboardClientProps) {
  const [activeTab, setActiveTab] = useState<string>("dashboard");
  const [stats, setStats] = useState<AdminStats>(initialStats);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [dataError, setDataError] = useState<string | null>(null);

  // Requests state
  const [requests, setRequests] = useState<ServiceRequestRecord[]>(initialRequests);
  const [totalRequests, setTotalRequests] = useState(initialTotalRequests);
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [serviceFilter, setServiceFilter] = useState<string>("all");
  const [priorityFilter, setPriorityFilter] = useState<string>("all");
  const [assignedFilter, setAssignedFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [loadingRequests, setLoadingRequests] = useState(false);

  // Enquiries state
  const [enquiries, setEnquiries] = useState<ContactEnquiryRecord[]>(initialEnquiries);
  const [totalEnquiries, setTotalEnquiries] = useState(initialTotalEnquiries);
  const [enquiryStatus, setEnquiryStatus] = useState<string>("all");
  const [enquirySearch, setEnquirySearch] = useState<string>("");
  const [enquiryPage, setEnquiryPage] = useState<number>(1);
  const [loadingEnquiries, setLoadingEnquiries] = useState(false);

  // Fetch stats
  const refreshStats = useCallback(async () => {
    try {
      const res = await fetch("/api/admin/stats");
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Dashboard statistics could not be refreshed.");
      }
      if (!data.stats) throw new Error("The server returned no dashboard statistics.");
      setStats(data.stats);
    } catch (error) {
      setDataError(error instanceof Error ? error.message : "Dashboard statistics could not be refreshed.");
    }
  }, []);

  // Fetch requests
  const fetchRequests = useCallback(async () => {
    setLoadingRequests(true);
    try {
      const params = new URLSearchParams({
        status: selectedStatus,
        service: serviceFilter,
        priority: priorityFilter,
        assignedTo: assignedFilter,
        query: searchQuery,
        page: currentPage.toString(),
        limit: "15",
      });
      const res = await fetch(`/api/admin/requests?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Service requests could not be loaded.");
      }
      setRequests(data.requests || []);
      setTotalRequests(data.total || 0);
    } catch (error) {
      setDataError(error instanceof Error ? error.message : "Service requests could not be loaded.");
    } finally {
      setLoadingRequests(false);
    }
  }, [selectedStatus, serviceFilter, priorityFilter, assignedFilter, searchQuery, currentPage]);

  // Fetch enquiries
  const fetchEnquiries = useCallback(async () => {
    setLoadingEnquiries(true);
    try {
      const params = new URLSearchParams({
        status: enquiryStatus,
        query: enquirySearch,
        page: enquiryPage.toString(),
        limit: "15",
      });
      const res = await fetch(`/api/admin/enquiries?${params.toString()}`);
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Contact enquiries could not be loaded.");
      }
      setEnquiries(data.enquiries || []);
      setTotalEnquiries(data.total || 0);
    } catch (error) {
      setDataError(error instanceof Error ? error.message : "Contact enquiries could not be loaded.");
    } finally {
      setLoadingEnquiries(false);
    }
  }, [enquiryStatus, enquirySearch, enquiryPage]);

  // Handle global refresh
  const handleRefresh = async () => {
    setIsRefreshing(true);
    setDataError(null);
    try {
      await Promise.all([refreshStats(), fetchRequests(), fetchEnquiries()]);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Re-fetch when request filters change
  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  // Re-fetch when enquiry filters change
  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const selectTab = (tab: string) => {
    setActiveTab(tab);
    if (tab === "assigned") {
      setAssignedFilter("assigned");
      setCurrentPage(1);
    } else if (tab === "requests") {
      setAssignedFilter("all");
      setCurrentPage(1);
    }
    if (tab === "enquiries") setEnquiryStatus("all");
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] font-sans text-[#202938]">
      <AdminNav
        user={user}
        stats={stats}
        activeTab={activeTab}
        onSelectTab={selectTab}
        searchQuery={searchQuery}
        onSearchQueryChange={(query) => {
          setSearchQuery(query);
          setCurrentPage(1);
        }}
        onNotificationClick={() => {
          selectTab(stats.received > 0 ? "requests" : "enquiries");
          if (stats.received > 0) setSelectedStatus("received");
        }}
        onRefresh={handleRefresh}
        isRefreshing={isRefreshing}
      />

      <main className="min-h-screen px-4 pb-8 pt-24 sm:px-6 md:ml-64 md:px-8">
        <div className="mx-auto max-w-[1500px] space-y-6">
          {dataError && (
            <div role="alert" className="flex items-start justify-between gap-4 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">
              <p>{dataError} Existing figures remain visible until a successful refresh.</p>
              <button type="button" onClick={() => void handleRefresh()} className="shrink-0 font-semibold underline">
                Retry
              </button>
            </div>
          )}

          {activeTab === "dashboard" && (
            <AdminStatsOverview
              stats={stats}
              selectedStatus={selectedStatus}
              onSelectStatus={(st) => {
                setSelectedStatus(st);
                setCurrentPage(1);
              }}
              activeTab={activeTab}
              onSelectTab={selectTab}
            />
          )}

          {(activeTab === "requests" || activeTab === "assigned") && (
          <RequestsManager
            initialRequests={requests}
            total={totalRequests}
            selectedStatus={selectedStatus}
            onStatusChange={(s) => {
              setSelectedStatus(s);
              setCurrentPage(1);
            }}
            serviceFilter={serviceFilter}
            onServiceFilterChange={(svc) => {
              setServiceFilter(svc);
              setCurrentPage(1);
            }}
            priorityFilter={priorityFilter}
            onPriorityFilterChange={(p) => {
              setPriorityFilter(p);
              setCurrentPage(1);
            }}
            assignedFilter={assignedFilter}
            onAssignedFilterChange={(a) => {
              setAssignedFilter(a);
              setCurrentPage(1);
            }}
            searchQuery={searchQuery}
            onSearchQueryChange={(q) => {
              setSearchQuery(q);
              setCurrentPage(1);
            }}
            currentPage={currentPage}
            totalPages={Math.max(1, Math.ceil(totalRequests / 15))}
            onPageChange={setCurrentPage}
            onRefresh={handleRefresh}
            loading={loadingRequests}
          />
          )}

        {activeTab === "enquiries" && (
          <EnquiriesManager
            initialEnquiries={enquiries}
            total={totalEnquiries}
            selectedStatus={enquiryStatus}
            onStatusChange={(s) => {
              setEnquiryStatus(s);
              setEnquiryPage(1);
            }}
            searchQuery={enquirySearch}
            onSearchQueryChange={(q) => {
              setEnquirySearch(q);
              setEnquiryPage(1);
            }}
            currentPage={enquiryPage}
            totalPages={Math.max(1, Math.ceil(totalEnquiries / 15))}
            onPageChange={setEnquiryPage}
            onRefresh={handleRefresh}
            loading={loadingEnquiries}
          />
        )}

        {activeTab === "updates" && <UpdatesManager />}

        {activeTab === "jobs" && <JobsManager />}

        {activeTab === "media" && <MediaManager />}

        {activeTab === "gallery" && <GalleryManager />}

        {(activeTab === "welfare-schemes" || activeTab === "directory") && (
          <WelfareDirectoryManager initialSubTab={activeTab === "directory" ? "districts" : "schemes"} />
        )}

        {activeTab === "echs" && <EchsLocatorManager />}

        {activeTab === "documents" && <DocumentChecklists />}

        {(activeTab === "blog" || activeTab === "faq") && (
          <ContentManager
            key={activeTab}
            initialSubtab={activeTab === "faq" ? "faqs" : "blogs"}
            onNavigateTab={selectTab}
          />
        )}

        {activeTab === "reports" && <ReportsPanel />}

        {activeTab === "audit" && <AuditLogsPanel />}

        {activeTab === "settings" && <SecuritySettings />}

        {activeTab === "users" && (
          <section className="rounded-xl border border-[#E5E7EB] bg-white p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[#202938]">Users &amp; Volunteers</h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-[#64748B]">
              User and volunteer administration is not connected to a persistent management API yet.
              No sample accounts or invented directory records are shown here.
            </p>
          </section>
        )}

          <footer className="border-t border-[#E5E7EB] pt-5 text-center text-xs text-[#64748B]">
            ESM Network Operations Console · Restricted Access
          </footer>
        </div>
      </main>
    </div>
  );
}
