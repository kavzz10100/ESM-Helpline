"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  FileText,
  Clock,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  Search,
  PlusCircle,
  LogOut,
  Phone,
  Mail,
  Shield,
  ExternalLink,
  ChevronRight,
  Copy,
  Check,
  TrendingUp,
  BarChart3,
  PieChart,
  HelpCircle,
  FileCheck2,
  X,
  User,
} from "lucide-react";
import type { ServiceRequestRecord } from "@/lib/adminStore";

export interface EnrichedServiceRequest extends ServiceRequestRecord {
  serviceTitle: string;
  serviceCategory: string;
}

interface UserDashboardClientProps {
  user: {
    id: string;
    name: string;
    email: string | null;
    mobile: string;
    role: string;
  };
  initialRequests: EnrichedServiceRequest[];
}

const STATUS_CONFIG: Record<
  string,
  { label: string; badgeClass: string; step: number; color: string }
> = {
  received: {
    label: "1. Request Received",
    badgeClass: "bg-blue-50 text-blue-700 border-blue-200",
    step: 1,
    color: "#3B82F6",
  },
  in_review: {
    label: "2. Under Review",
    badgeClass: "bg-amber-50 text-amber-700 border-amber-200",
    step: 2,
    color: "#F59E0B",
  },
  volunteer_assigned: {
    label: "3. Volunteer Assigned",
    badgeClass: "bg-indigo-50 text-indigo-700 border-indigo-200",
    step: 3,
    color: "#6366F1",
  },
  awaiting_documents: {
    label: "4. Additional Info Required",
    badgeClass: "bg-rose-50 text-rose-700 border-rose-200",
    step: 4,
    color: "#EF4444",
  },
  in_progress: {
    label: "5. Guidance In Progress",
    badgeClass: "bg-purple-50 text-purple-700 border-purple-200",
    step: 5,
    color: "#8B5CF6",
  },
  completed: {
    label: "6. Guidance Provided",
    badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200",
    step: 6,
    color: "#10B981",
  },
  closed: {
    label: "7. Request Closed",
    badgeClass: "bg-stone-100 text-stone-700 border-stone-200",
    step: 7,
    color: "#6B7280",
  },
};

export function UserDashboardClient({ user, initialRequests }: UserDashboardClientProps) {
  const router = useRouter();
  const [requests] = useState<EnrichedServiceRequest[]>(initialRequests);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedRequest, setSelectedRequest] = useState<EnrichedServiceRequest | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(text);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/auth/logout", { method: "POST" });
      router.push("/");
      router.refresh();
    } catch {
      router.push("/");
    } finally {
      setLoggingOut(false);
    }
  };

  // Analytics Computation
  const analytics = useMemo(() => {
    const total = requests.length;
    let received = 0;
    let inReview = 0;
    let awaitingDocs = 0;
    let inProgress = 0;
    let completed = 0;

    const services: Record<string, number> = {};

    requests.forEach((r) => {
      if (r.status === "received") received++;
      else if (r.status === "in_review") inReview++;
      else if (r.status === "awaiting_documents") awaitingDocs++;
      else if (r.status === "in_progress") inProgress++;
      else if (r.status === "completed" || r.status === "closed") completed++;

      const sName = r.serviceTitle;
      services[sName] = (services[sName] || 0) + 1;
    });

    const activeCount = received + inReview + awaitingDocs + inProgress;
    const resolutionRate = total > 0 ? Math.round((completed / total) * 100) : 0;

    return {
      total,
      activeCount,
      completed,
      awaitingDocs,
      resolutionRate,
      statusCounts: { received, inReview, awaitingDocs, inProgress, completed },
      services,
    };
  }, [requests]);

  // Filtered requests list
  const filteredRequests = useMemo(() => {
    return requests.filter((r) => {
      const matchStatus =
        statusFilter === "all"
          ? true
          : statusFilter === "active"
          ? r.status === "received" || r.status === "in_review" || r.status === "in_progress"
          : statusFilter === "awaiting"
          ? r.status === "awaiting_documents"
          : statusFilter === "completed"
          ? r.status === "completed" || r.status === "closed"
          : r.status === statusFilter;

      const q = searchQuery.toLowerCase().trim();
      const matchQuery =
        !q ||
        r.request_id.toLowerCase().includes(q) ||
        r.serviceTitle.toLowerCase().includes(q) ||
        r.full_name.toLowerCase().includes(q) ||
        r.message.toLowerCase().includes(q);

      return matchStatus && matchQuery;
    });
  }, [requests, statusFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#F8F8F4] pb-20">
      {/* Top Header Bar */}
      <section className="border-b border-[#E3DCCF] bg-white py-6 shadow-sm">
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-800 text-brass-400 shadow-md">
                <Shield className="h-6 w-6" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h1 className="font-serif text-2xl font-bold text-ink">
                    {user.name}
                  </h1>
                  <span className="inline-flex items-center rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-bold text-emerald-700 border border-emerald-200">
                    Verified Veteran
                  </span>
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-muted">
                  <span className="inline-flex items-center gap-1">
                    <Phone className="h-3.5 w-3.5" /> +91 {user.mobile}
                  </span>
                  {user.email && (
                    <span className="inline-flex items-center gap-1">
                      <Mail className="h-3.5 w-3.5" /> {user.email}
                    </span>
                  )}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <Link
                href="/request"
                className="btn-glossy inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold shadow-md"
              >
                <PlusCircle className="h-4 w-4" />
                <span>New Assistance Request</span>
              </Link>
              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200 bg-white px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-stone-700 shadow-sm transition hover:bg-stone-50 disabled:opacity-50"
              >
                <LogOut className="h-4 w-4" />
                <span>Sign Out</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area */}
      <div className="container-x mt-8 space-y-8">

        {/* 1. Analytics & KPI Cards */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5 text-brass-600" />
              <h2 className="font-serif text-lg font-bold text-ink">
                Request Performance &amp; Analytics
              </h2>
            </div>
            <span className="text-xs text-muted font-medium">Real-time status tracking</span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {/* Total Requests Card */}
            <div className="card !p-5 border-[#E2E6DC] bg-white transition hover:shadow-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  Total Requests
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-50 text-brand-700">
                  <FileText className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-2 text-3xl font-serif font-bold text-ink">{analytics.total}</p>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-muted">
                <span className="font-semibold text-ink">{analytics.total} total cases</span> logged under your profile
              </div>
            </div>

            {/* Active / In Progress Card */}
            <div className="card !p-5 border-[#E2E6DC] bg-white transition hover:shadow-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  Active &amp; Processing
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-50 text-blue-700">
                  <Clock className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <p className="text-3xl font-serif font-bold text-ink">{analytics.activeCount}</p>
                {analytics.activeCount > 0 && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 px-2 py-0.5 text-[10px] font-bold text-blue-800 animate-pulse">
                    Live
                  </span>
                )}
              </div>
              <div className="mt-2 text-xs text-muted">
                Liaison officer assigned &amp; tracking
              </div>
            </div>

            {/* Action Required Card */}
            <div className="card !p-5 border-[#E2E6DC] bg-white transition hover:shadow-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  Awaiting Documents
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-rose-50 text-rose-700">
                  <AlertTriangle className="h-4 w-4" />
                </div>
              </div>
              <p className="mt-2 text-3xl font-serif font-bold text-ink">{analytics.awaitingDocs}</p>
              <div className="mt-2 text-xs text-muted">
                {analytics.awaitingDocs > 0 ? (
                  <span className="font-semibold text-rose-600">Pending veteran verification</span>
                ) : (
                  <span className="text-emerald-700 font-medium">All documents verified</span>
                )}
              </div>
            </div>

            {/* Resolved & Completed Card */}
            <div className="card !p-5 border-[#E2E6DC] bg-white transition hover:shadow-lift">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-muted">
                  Resolved / Success
                </span>
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-50 text-emerald-700">
                  <CheckCircle2 className="h-4 w-4" />
                </div>
              </div>
              <div className="mt-2 flex items-baseline gap-2">
                <p className="text-3xl font-serif font-bold text-ink">{analytics.completed}</p>
                <span className="text-xs font-bold text-emerald-700">
                  {analytics.resolutionRate}% rate
                </span>
              </div>
              <div className="mt-2 text-xs text-muted">
                Pensions &amp; grants confirmed credited
              </div>
            </div>
          </div>
        </div>

        {/* 2. Visual Pipeline Progress & Service Breakdown */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          
          {/* Status Pipeline Progress Visual */}
          <div className="card !p-6 border-[#E2E6DC] bg-white lg:col-span-7">
            <div className="flex items-center justify-between border-b border-brand-100 pb-3">
              <div className="flex items-center gap-2">
                <TrendingUp className="h-4 w-4 text-brass-600" />
                <h3 className="font-serif text-base font-bold text-ink">
                  Pipeline Workflow Stages
                </h3>
              </div>
              <span className="text-xs font-semibold text-muted">Lifecycle status distribution</span>
            </div>

            {/* Progress Bar Visualization */}
            <div className="mt-5">
              <div className="flex h-3.5 w-full overflow-hidden rounded-full bg-stone-100 p-0.5">
                <div
                  style={{
                    width: `${analytics.total ? (analytics.statusCounts.received / analytics.total) * 100 : 0}%`,
                  }}
                  className="bg-blue-500 rounded-l-full transition-all duration-500"
                  title="Received"
                />
                <div
                  style={{
                    width: `${analytics.total ? (analytics.statusCounts.inReview / analytics.total) * 100 : 0}%`,
                  }}
                  className="bg-amber-500 transition-all duration-500"
                  title="In Review"
                />
                <div
                  style={{
                    width: `${analytics.total ? (analytics.statusCounts.awaitingDocs / analytics.total) * 100 : 0}%`,
                  }}
                  className="bg-rose-500 transition-all duration-500"
                  title="Awaiting Documents"
                />
                <div
                  style={{
                    width: `${analytics.total ? (analytics.statusCounts.inProgress / analytics.total) * 100 : 0}%`,
                  }}
                  className="bg-purple-500 transition-all duration-500"
                  title="Processing"
                />
                <div
                  style={{
                    width: `${analytics.total ? (analytics.statusCounts.completed / analytics.total) * 100 : 0}%`,
                  }}
                  className="bg-emerald-500 rounded-r-full transition-all duration-500"
                  title="Resolved"
                />
              </div>

              {/* Legend with Counts */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-5 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-blue-500 shrink-0" />
                  <span className="text-muted">Received:</span>
                  <span className="font-bold text-ink">{analytics.statusCounts.received}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-amber-500 shrink-0" />
                  <span className="text-muted">Review:</span>
                  <span className="font-bold text-ink">{analytics.statusCounts.inReview}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-rose-500 shrink-0" />
                  <span className="text-muted">Docs:</span>
                  <span className="font-bold text-ink">{analytics.statusCounts.awaitingDocs}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-purple-500 shrink-0" />
                  <span className="text-muted">Progress:</span>
                  <span className="font-bold text-ink">{analytics.statusCounts.inProgress}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-emerald-500 shrink-0" />
                  <span className="text-muted">Closed:</span>
                  <span className="font-bold text-ink">{analytics.statusCounts.completed}</span>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-brand-50/70 p-3 text-xs text-brand-900 border border-brand-200/60 flex items-center justify-between">
                <span>Helpline Response SLA: First contact within <strong>4 working hours</strong></span>
                <span className="font-semibold text-brass-700">Average resolution: 3–5 days</span>
              </div>
            </div>
          </div>

          {/* Service Category Distribution */}
          <div className="card !p-6 border-[#E2E6DC] bg-white lg:col-span-5">
            <div className="flex items-center justify-between border-b border-brand-100 pb-3">
              <div className="flex items-center gap-2">
                <PieChart className="h-4 w-4 text-brass-600" />
                <h3 className="font-serif text-base font-bold text-ink">
                  Assistance Categories
                </h3>
              </div>
              <span className="text-xs font-semibold text-muted">Service demand</span>
            </div>

            <div className="mt-4 space-y-3">
              {Object.entries(analytics.services).length === 0 ? (
                <p className="text-xs text-muted py-4 text-center">No service requests logged yet.</p>
              ) : (
                Object.entries(analytics.services).map(([serviceName, count]) => {
                  const pct = Math.round((count / analytics.total) * 100);
                  return (
                    <div key={serviceName} className="text-xs">
                      <div className="flex items-center justify-between font-semibold text-ink mb-1">
                        <span className="truncate pr-2">{serviceName}</span>
                        <span className="text-muted shrink-0">{count} ({pct}%)</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-stone-100 overflow-hidden">
                        <div
                          style={{ width: `${pct}%` }}
                          className="h-full bg-brand-700 rounded-full transition-all"
                        />
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </div>

        </div>

        {/* 3. Requests Table & Filtering */}
        <div className="card !p-6 border-[#E2E6DC] bg-white">
          <div className="flex flex-col gap-4 border-b border-brand-100 pb-4 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="font-serif text-lg font-bold text-ink">
                Your Assistance Requests
              </h2>
              <p className="text-xs text-muted">
                Track status, review officer case notes, and view required next steps
              </p>
            </div>

            {/* Controls: Search & Tabs */}
            <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
              <div className="relative">
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by ID or service…"
                  className="w-full sm:w-64 rounded-xl border border-brand-200 bg-paper py-2 pl-9 pr-3 text-xs text-ink placeholder:text-muted/60 focus:border-brass-600 focus:bg-white focus:outline-none"
                />
                <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted" />
              </div>

              {/* Status Tabs */}
              <div className="flex items-center gap-1 rounded-xl bg-brand-50 p-1 border border-brand-100 overflow-x-auto">
                {[
                  { id: "all", label: "All" },
                  { id: "active", label: "Active" },
                  { id: "awaiting", label: "Action Needed" },
                  { id: "completed", label: "Resolved" },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatusFilter(tab.id)}
                    className={`rounded-lg px-2.5 py-1 text-xs font-bold transition-colors whitespace-nowrap ${
                      statusFilter === tab.id
                        ? "bg-brand-800 text-white shadow-sm"
                        : "text-muted hover:text-ink"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Requests List */}
          <div className="mt-4 divide-y divide-brand-100">
            {filteredRequests.length === 0 ? (
              <div className="py-12 text-center">
                <FileText className="mx-auto h-10 w-10 text-muted/40" />
                <h4 className="mt-3 font-serif text-sm font-bold text-ink">No requests found</h4>
                <p className="mt-1 text-xs text-muted">
                  {searchQuery || statusFilter !== "all"
                    ? "Try clearing filters to see all your assistance cases."
                    : "You haven't submitted any service requests yet."}
                </p>
                <div className="mt-4">
                  <Link href="/request" className="btn-glossy inline-flex px-4 py-2 text-xs font-bold">
                    Submit New Request
                  </Link>
                </div>
              </div>
            ) : (
              filteredRequests.map((req) => {
                const conf = STATUS_CONFIG[req.status] || STATUS_CONFIG.received;
                const formattedDate = new Date(req.created_at).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                });

                return (
                  <div
                    key={req.id}
                    className="flex flex-col gap-4 py-4.5 transition-colors sm:flex-row sm:items-center sm:justify-between hover:bg-brand-50/40 rounded-xl px-2"
                  >
                    {/* Left details */}
                    <div className="space-y-1.5 flex-1 pr-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-xs font-bold text-brand-900 bg-brand-100 px-2 py-0.5 rounded">
                          {req.request_id}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleCopy(req.request_id)}
                          className="text-muted hover:text-ink"
                          title="Copy Request ID"
                        >
                          {copiedId === req.request_id ? (
                            <Check className="h-3.5 w-3.5 text-emerald-600" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </button>
                        <span className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-bold border ${conf.badgeClass}`}>
                          {conf.label}
                        </span>
                        <span className="text-[11px] text-muted">
                          Submitted on {formattedDate}
                        </span>
                      </div>

                      <h4 className="font-serif text-base font-bold text-ink">
                        {req.serviceTitle}
                      </h4>

                      {req.public_note ? (
                        <div className="rounded-lg bg-amber-50/80 border border-amber-200/60 p-2 text-xs text-amber-900 max-w-2xl">
                          <span className="font-semibold">Liaison Officer Note:</span> {req.public_note}
                        </div>
                      ) : (
                        <p className="text-xs text-muted line-clamp-1">
                          {req.message}
                        </p>
                      )}
                    </div>

                    {/* Right action */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setSelectedRequest(req)}
                        className="inline-flex items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-3.5 py-2 text-xs font-bold text-brand-900 shadow-sm transition hover:bg-brand-50"
                      >
                        <span>View Progress</span>
                        <ChevronRight className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* 4. Support & Emergency Card */}
        <div className="rounded-2xl border border-brand-200 bg-gradient-to-r from-brand-800 to-brand-900 p-6 text-white shadow-lg">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <span className="inline-flex rounded-full bg-brass-400 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-black">
                Veteran Helpline Support
              </span>
              <h3 className="mt-2 font-serif text-xl font-bold">
                Need Immediate Pension or Medical Welfare Help?
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-gray-200 max-w-2xl">
                Our dedicated liaison officers provide direct assistance for SPARSH migrations, emergency ECHS hospital authorizations, and Veer Nari family pension grants.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href="tel:18002002026"
                className="btn-glossy inline-flex items-center gap-2 px-5 py-2.5 text-xs sm:text-sm font-bold no-underline"
              >
                <Phone className="h-4 w-4" />
                <span>Call 1800-200-2026</span>
              </a>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-xl border border-white/30 bg-black/40 px-4 py-2.5 text-xs sm:text-sm font-semibold text-white transition hover:bg-white/20 no-underline"
              >
                <span>Contact Officer</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>

      </div>

      {/* 5. Request Detail & Tracking Modal */}
      {selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 backdrop-blur-sm animate-in fade-in">
          <div className="relative w-full max-w-2xl rounded-3xl border border-[#E3DCCF] bg-white p-6 shadow-2xl sm:p-8">
            
            {/* Modal Header */}
            <div className="flex items-start justify-between border-b border-brand-100 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-mono text-sm font-bold bg-brand-100 text-brand-900 px-2.5 py-1 rounded">
                    {selectedRequest.request_id}
                  </span>
                  <span className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold border ${STATUS_CONFIG[selectedRequest.status]?.badgeClass}`}>
                    {STATUS_CONFIG[selectedRequest.status]?.label}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-xl font-bold text-ink">
                  {selectedRequest.serviceTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className="rounded-xl border border-stone-200 p-2 text-muted transition hover:bg-stone-100 hover:text-ink"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Lifecycle Step Tracker */}
            <div className="mt-6 border-b border-brand-100 pb-6">
              <h4 className="text-xs font-bold uppercase tracking-wider text-muted mb-4">
                Case Workflow Milestones
              </h4>
              <div className="grid grid-cols-4 gap-2 text-center">
                {[
                  { step: 1, label: "Submitted", desc: "Logged in portal" },
                  { step: 2, label: "Document Review", desc: "Record verified" },
                  { step: 3, label: "Liaison Action", desc: "Processing case" },
                  { step: 4, label: "Resolution", desc: "Confirmed closed" },
                ].map((s) => {
                  const currentStep = STATUS_CONFIG[selectedRequest.status]?.step || 1;
                  const isDone = s.step <= currentStep;
                  const isCurrent = s.step === currentStep;

                  return (
                    <div key={s.step} className="flex flex-col items-center">
                      <div
                        className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                          isDone
                            ? "bg-brand-800 text-brass-400 shadow-sm"
                            : "bg-stone-100 text-stone-400"
                        } ${isCurrent ? "ring-2 ring-brass-500 ring-offset-2" : ""}`}
                      >
                        {isDone ? <Check className="h-4 w-4" /> : s.step}
                      </div>
                      <span className={`mt-2 text-xs font-bold ${isDone ? "text-ink" : "text-muted"}`}>
                        {s.label}
                      </span>
                      <span className="text-[10px] text-muted hidden sm:inline">{s.desc}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Case Details */}
            <div className="mt-5 space-y-3.5 text-xs sm:text-sm">
              {selectedRequest.public_note && (
                <div className="rounded-xl bg-amber-50 border border-amber-200 p-3 text-amber-950">
                  <span className="font-bold block mb-0.5">Assigned Officer Update:</span>
                  <p className="leading-relaxed">{selectedRequest.public_note}</p>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-brand-50/50 rounded-xl p-3.5 border border-brand-100">
                <div>
                  <span className="text-muted block text-xs">Applicant Name</span>
                  <span className="font-semibold text-ink">{selectedRequest.full_name}</span>
                </div>
                <div>
                  <span className="text-muted block text-xs">Relationship to Veteran</span>
                  <span className="font-semibold text-ink capitalize">{selectedRequest.relationship}</span>
                </div>
                <div>
                  <span className="text-muted block text-xs">Registered Mobile</span>
                  <span className="font-semibold text-ink">+91 {selectedRequest.mobile}</span>
                </div>
                <div>
                  <span className="text-muted block text-xs">Preferred Contact Method</span>
                  <span className="font-semibold text-ink capitalize">{selectedRequest.preferred_contact}</span>
                </div>
                {selectedRequest.location && (
                  <div>
                    <span className="text-muted block text-xs">Location</span>
                    <span className="font-semibold text-ink">{selectedRequest.location}</span>
                  </div>
                )}
                {selectedRequest.assigned_to && (
                  <div>
                    <span className="text-muted block text-xs">Assigned Liaison Officer</span>
                    <span className="font-semibold text-ink">{selectedRequest.assigned_to}</span>
                  </div>
                )}
              </div>

              <div>
                <span className="text-muted block text-xs mb-1">Your Submitted Request Details:</span>
                <p className="rounded-xl bg-white border border-brand-200 p-3 text-ink leading-relaxed">
                  {selectedRequest.message}
                </p>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="mt-6 flex items-center justify-end gap-3 border-t border-brand-100 pt-4">
              <button
                type="button"
                onClick={() => setSelectedRequest(null)}
                className="rounded-xl border border-stone-200 bg-white px-4 py-2 text-xs font-bold text-stone-700 hover:bg-stone-50"
              >
                Close Window
              </button>
              <Link
                href={`/track?id=${selectedRequest.request_id}`}
                className="btn-glossy px-4 py-2 text-xs font-bold no-underline inline-flex items-center gap-1.5"
              >
                <span>Full Public Tracking View</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
