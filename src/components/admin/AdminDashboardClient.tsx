"use client";

import { useState, useCallback, useEffect } from "react";
import {
  Inbox,
  MessageSquare,
  BookOpen,
  FileCheck2,
  ShieldCheck,
  RefreshCw,
  MapPin,
  HeartPulse,
  BellRing,
  Briefcase,
  BarChart3,
  FileClock,
} from "lucide-react";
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
  const [activeTab, setActiveTab] = useState<string>("requests");
  const [stats, setStats] = useState<AdminStats>(initialStats);
  const [isRefreshing, setIsRefreshing] = useState(false);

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
      if (res.ok) {
        const data = await res.json();
        if (data.stats) setStats(data.stats);
      }
    } catch {
      // Keep existing stats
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
      if (res.ok) {
        const data = await res.json();
        setRequests(data.requests || []);
        setTotalRequests(data.total || 0);
      }
    } catch {
      // Keep existing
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
      if (res.ok) {
        const data = await res.json();
        setEnquiries(data.enquiries || []);
        setTotalEnquiries(data.total || 0);
      }
    } catch {
      // Keep existing
    } finally {
      setLoadingEnquiries(false);
    }
  }, [enquiryStatus, enquirySearch, enquiryPage]);

  // Handle global refresh
  const handleRefresh = async () => {
    setIsRefreshing(true);
    await Promise.all([refreshStats(), fetchRequests(), fetchEnquiries()]);
    setIsRefreshing(false);
  };

  // Re-fetch when request filters change
  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  // Re-fetch when enquiry filters change
  useEffect(() => {
    fetchEnquiries();
  }, [fetchEnquiries]);

  const navTabs = [
    {
      id: "requests",
      label: "Service Requests",
      icon: Inbox,
      badge: stats.totalRequests,
    },
    {
      id: "enquiries",
      label: "Contact Enquiries",
      icon: MessageSquare,
      badge: stats.newEnquiries > 0 ? `${stats.newEnquiries} new` : stats.totalEnquiries,
      badgeColor: stats.newEnquiries > 0 ? "bg-amber-500 text-stone-950 font-bold" : "bg-stone-800 text-stone-300",
    },
    {
      id: "updates",
      label: "Welfare Updates",
      icon: BellRing,
    },
    {
      id: "jobs",
      label: "Veteran Jobs",
      icon: Briefcase,
    },
    {
      id: "welfare",
      label: "Welfare Directory",
      icon: MapPin,
    },
    {
      id: "echs",
      label: "ECHS Locator",
      icon: HeartPulse,
    },
    {
      id: "documents",
      label: "Document Checklists",
      icon: FileCheck2,
    },
    {
      id: "content",
      label: "Blogs & FAQs",
      icon: BookOpen,
    },
    {
      id: "reports",
      label: "Reports",
      icon: BarChart3,
    },
    {
      id: "audit",
      label: "Audit Logs",
      icon: FileClock,
    },
    {
      id: "security",
      label: "Security & Database",
      icon: ShieldCheck,
    },
  ];

  return (
    <div className="min-h-screen bg-stone-950 text-stone-100 flex flex-col font-sans">
      <AdminNav user={user} onRefresh={handleRefresh} isRefreshing={isRefreshing} />

      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-6">
        {/* Real-time Summary Cards */}
        <AdminStatsOverview
          stats={stats}
          selectedStatus={selectedStatus}
          onSelectStatus={(st) => {
            setSelectedStatus(st);
            setCurrentPage(1);
          }}
          activeTab={activeTab}
          onSelectTab={setActiveTab}
        />

        {/* Tab Navigation Navigation */}
        <div className="border-b border-stone-800">
          <nav className="flex space-x-2 sm:space-x-4 overflow-x-auto pb-1">
            {navTabs.map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;

              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2 py-3 px-3 sm:px-4 rounded-t-xl text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap border-b-2 ${
                    isActive
                      ? "border-brass-500 text-white bg-stone-900 shadow-sm"
                      : "border-transparent text-stone-400 hover:text-stone-200 hover:border-stone-700"
                  }`}
                >
                  <Icon className={`h-4 w-4 ${isActive ? "text-brass-400" : "text-stone-400"}`} />
                  <span>{t.label}</span>
                  {t.badge !== undefined && (
                    <span
                      className={`text-[10px] px-2 py-0.5 rounded-full ${
                        t.badgeColor || (isActive ? "bg-brass-500 text-stone-950" : "bg-stone-800 text-stone-400")
                      }`}
                    >
                      {t.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Tab Panels */}
        {activeTab === "requests" && (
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

        {activeTab === "welfare" && <WelfareDirectoryManager />}

        {activeTab === "echs" && <EchsLocatorManager />}

        {activeTab === "documents" && <DocumentChecklists />}

        {activeTab === "content" && <ContentManager onNavigateTab={setActiveTab} />}

        {activeTab === "reports" && <ReportsPanel />}

        {activeTab === "audit" && <AuditLogsPanel />}

        {activeTab === "security" && <SecuritySettings />}
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-stone-800 bg-stone-950 py-4 text-center text-xs text-stone-500">
        <p>
          Ex-Army Helpline Operations Console &bull; Grounded in PCDA (Pensions) & ECHS Directives &bull; Restricted Access
        </p>
      </footer>
    </div>
  );
}
