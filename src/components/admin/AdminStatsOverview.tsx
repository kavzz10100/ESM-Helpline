import {
  Inbox,
  Clock,
  Loader2,
  CheckCircle2,
  MessageSquare,
  Users,
} from "lucide-react";
import type { AdminStats } from "@/lib/adminStore";

interface AdminStatsOverviewProps {
  stats: AdminStats;
  selectedStatus: string;
  onSelectStatus: (status: string) => void;
  activeTab: string;
  onSelectTab: (tab: string) => void;
}

export function AdminStatsOverview({
  stats,
  selectedStatus,
  onSelectStatus,
  activeTab,
  onSelectTab,
}: AdminStatsOverviewProps) {
  const pendingCount =
    stats.in_review + stats.volunteer_assigned + stats.awaiting_documents;

  const cards = [
    {
      id: "all",
      label: "Total Requests",
      count: stats.totalRequests,
      subtext: `${stats.closed} closed / archived`,
      icon: Users,
      color: "border-stone-200 bg-white text-stone-900",
      iconColor: "text-brand-700 bg-brand-50",
      activeRing: "ring-2 ring-brand-700",
    },
    {
      id: "received",
      label: "New Requests",
      count: stats.received,
      subtext: "Awaiting initial triage",
      icon: Inbox,
      color: "border-blue-200 bg-blue-50/70 text-blue-950",
      iconColor: "text-blue-700 bg-blue-100",
      activeRing: "ring-2 ring-blue-600",
    },
    {
      id: "pending",
      label: "Pending Requests",
      count: pendingCount,
      subtext: `Review (${stats.in_review}) · Assigned (${stats.volunteer_assigned}) · Info (${stats.awaiting_documents})`,
      icon: Clock,
      color: "border-amber-200 bg-amber-50/70 text-amber-950",
      iconColor: "text-amber-700 bg-amber-100",
      activeRing: "ring-2 ring-amber-600",
    },
    {
      id: "in_progress",
      label: "In-Progress Requests",
      count: stats.in_progress,
      subtext: "SPARSH / Record Office filing",
      icon: Loader2,
      color: "border-indigo-200 bg-indigo-50/70 text-indigo-950",
      iconColor: "text-indigo-700 bg-indigo-100",
      activeRing: "ring-2 ring-indigo-600",
    },
    {
      id: "completed",
      label: "Completed Requests",
      count: stats.completed,
      subtext: "Guidance successfully provided",
      icon: CheckCircle2,
      color: "border-emerald-200 bg-emerald-50/70 text-emerald-950",
      iconColor: "text-emerald-700 bg-emerald-100",
      activeRing: "ring-2 ring-emerald-600",
    },
  ];

  const subStagePills = [
    { id: "in_review", label: "Under Review", count: stats.in_review },
    { id: "volunteer_assigned", label: "Volunteer Assigned", count: stats.volunteer_assigned },
    { id: "awaiting_documents", label: "Awaiting Info", count: stats.awaiting_documents },
    { id: "closed", label: "Closed", count: stats.closed },
  ];

  return (
    <div className="space-y-4">
      {/* Top Banner with Enquiries summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-gradient-to-r from-stone-900 to-brand-900 text-stone-100 shadow-md border border-stone-800">
        <div>
          <h2 className="text-base sm:text-lg font-serif font-bold text-white flex items-center gap-2">
            <span>Operations &amp; Case Inflow Overview</span>
          </h2>
          <p className="text-xs text-stone-300">
            Real-time status of veteran pension assistance cases, ECHS cards, and contact enquiries.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onSelectTab("enquiries")}
          className={`flex items-center gap-3 px-3.5 py-2 rounded-lg text-xs font-medium transition-all ${
            activeTab === "enquiries"
              ? "bg-brass-500 text-stone-950 shadow-md font-semibold"
              : "bg-stone-800/90 text-stone-200 hover:bg-stone-800 border border-stone-700"
          }`}
        >
          <MessageSquare className="h-4 w-4 text-brass-400" aria-hidden="true" />
          <span>General Enquiries:</span>
          <span className="px-2 py-0.5 rounded-full bg-stone-950/60 text-white font-mono font-bold text-xs">
            {stats.totalEnquiries} ({stats.newEnquiries} new)
          </span>
        </button>
      </div>

      {/* 5 Primary Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {cards.map((c) => {
          const Icon = c.icon;
          const isSelected = activeTab === "requests" && selectedStatus === c.id;

          return (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                onSelectTab("requests");
                onSelectStatus(c.id);
              }}
              className={`p-4 rounded-xl border text-left transition-all hover:shadow-md ${c.color} ${
                isSelected ? `${c.activeRing} shadow-md scale-[1.01]` : "opacity-95 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`p-2 rounded-lg ${c.iconColor}`}>
                  <Icon className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-mono text-2xl font-bold tracking-tight">{c.count}</span>
              </div>
              <h3 className="mt-3 text-xs font-bold leading-tight">{c.label}</h3>
              <p className="mt-1 text-[11px] text-stone-600 truncate" title={c.subtext}>
                {c.subtext}
              </p>
            </button>
          );
        })}
      </div>

      {/* Granular Stage Quick Filters */}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-400">
          Detailed Stages:
        </span>
        {subStagePills.map((p) => {
          const isSelected = activeTab === "requests" && selectedStatus === p.id;
          return (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                onSelectTab("requests");
                onSelectStatus(p.id);
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors ${
                isSelected
                  ? "bg-brass-500 text-stone-950 border-brass-400 font-bold"
                  : "bg-stone-900 border-stone-700 text-stone-300 hover:bg-stone-800"
              }`}
            >
              {p.label} ({p.count})
            </button>
          );
        })}
      </div>
    </div>
  );
}
