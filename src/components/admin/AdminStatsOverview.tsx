import {
  Inbox,
  Clock,
  FileQuestion,
  Loader2,
  CheckCircle2,
  Archive,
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
  const cards = [
    {
      id: "all",
      label: "Total Service Requests",
      count: stats.totalRequests,
      subtext: "Across all services",
      icon: Users,
      color: "border-stone-200 bg-white text-stone-900",
      iconColor: "text-brand-700 bg-brand-50",
      activeRing: "ring-2 ring-brand-700",
    },
    {
      id: "received",
      label: "New Requests",
      count: stats.received,
      subtext: "Action required immediately",
      icon: Inbox,
      color: "border-blue-200 bg-blue-50/50 text-blue-950",
      iconColor: "text-blue-700 bg-blue-100",
      activeRing: "ring-2 ring-blue-600",
    },
    {
      id: "in_review",
      label: "Under Review",
      count: stats.in_review,
      subtext: "Documents being checked",
      icon: Clock,
      color: "border-amber-200 bg-amber-50/50 text-amber-950",
      iconColor: "text-amber-700 bg-amber-100",
      activeRing: "ring-2 ring-amber-600",
    },
    {
      id: "awaiting_documents",
      label: "Awaiting Info",
      count: stats.awaiting_documents,
      subtext: "Waiting on customer docs",
      icon: FileQuestion,
      color: "border-purple-200 bg-purple-50/50 text-purple-950",
      iconColor: "text-purple-700 bg-purple-100",
      activeRing: "ring-2 ring-purple-600",
    },
    {
      id: "in_progress",
      label: "In Progress",
      count: stats.in_progress,
      subtext: "SPARSH / Record Office filing",
      icon: Loader2,
      color: "border-indigo-200 bg-indigo-50/50 text-indigo-950",
      iconColor: "text-indigo-700 bg-indigo-100",
      activeRing: "ring-2 ring-indigo-600",
    },
    {
      id: "completed",
      label: "Completed",
      count: stats.completed,
      subtext: "Successfully resolved",
      icon: CheckCircle2,
      color: "border-emerald-200 bg-emerald-50/50 text-emerald-950",
      iconColor: "text-emerald-700 bg-emerald-100",
      activeRing: "ring-2 ring-emerald-600",
    },
    {
      id: "closed",
      label: "Closed / Rejected",
      count: stats.closed,
      subtext: "Archived or ineligible",
      icon: Archive,
      color: "border-stone-200 bg-stone-50 text-stone-900",
      iconColor: "text-stone-600 bg-stone-200",
      activeRing: "ring-2 ring-stone-500",
    },
  ];

  return (
    <div className="space-y-4">
      {/* Top Banner with Enquiries summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-xl bg-gradient-to-r from-stone-900 to-brand-900 text-stone-100 shadow-md border border-stone-800">
        <div>
          <h2 className="text-base sm:text-lg font-serif font-bold text-white flex items-center gap-2">
            <span>Operations & Case Inflow Overview</span>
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
          <MessageSquare className="h-4 w-4 text-brass-400" />
          <span>General Enquiries:</span>
          <span className="px-2 py-0.5 rounded-full bg-stone-950/60 text-white font-mono font-bold text-xs">
            {stats.totalEnquiries} ({stats.newEnquiries} new)
          </span>
        </button>
      </div>

      {/* Grid of 7 Status Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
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
              className={`p-3.5 rounded-xl border text-left transition-all hover:shadow-md ${c.color} ${
                isSelected ? `${c.activeRing} shadow-md scale-[1.02]` : "opacity-95 hover:opacity-100"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className={`p-2 rounded-lg ${c.iconColor}`}>
                  <Icon className="h-4 w-4" />
                </span>
                <span className="font-mono text-2xl font-bold tracking-tight">{c.count}</span>
              </div>
              <h3 className="mt-3 text-xs font-semibold leading-tight">{c.label}</h3>
              <p className="mt-0.5 text-[10px] text-stone-500 truncate">{c.subtext}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
