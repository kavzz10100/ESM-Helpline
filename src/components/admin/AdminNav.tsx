"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  Activity,
  Bell,
  BookOpen,
  BriefcaseBusiness,
  ChartNoAxesCombined,
  ChevronRight,
  CircleHelp,
  ExternalLink,
  FileCheck2,
  FileClock,
  Film,
  HeartPulse,
  Image as ImageIcon,
  Inbox,
  Landmark,
  LayoutDashboard,
  LogOut,
  MapPin,
  Menu,
  MessageSquare,
  RefreshCw,
  Search,
  Settings2,
  Shield,
  UserRoundCheck,
  UsersRound,
  X,
} from "lucide-react";
import type { AdminStats } from "@/lib/adminStore";

interface AdminUser {
  username: string;
  name: string;
  role: "super_admin" | "admin" | "officer";
}

interface AdminNavProps {
  user: AdminUser;
  stats: AdminStats;
  activeTab: string;
  onSelectTab: (tab: string) => void;
  searchQuery: string;
  onSearchQueryChange: (query: string) => void;
  onNotificationClick: () => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

const navigation = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, section: "Overview" },
  { id: "requests", label: "Assistance Requests", icon: Inbox, section: "Operations" },
  { id: "assigned", label: "Assigned Requests", icon: UserRoundCheck, section: "Operations" },
  { id: "welfare-schemes", label: "Welfare Schemes", icon: Landmark, section: "Welfare" },
  { id: "directory", label: "State & District Directory", icon: MapPin, section: "Welfare" },
  { id: "echs", label: "ECHS Facilities", icon: HeartPulse, section: "Welfare" },
  { id: "documents", label: "Document Checklists", icon: FileCheck2, section: "Welfare" },
  { id: "updates", label: "Welfare Updates", icon: Activity, section: "Welfare" },
  { id: "jobs", label: "Veteran Jobs", icon: BriefcaseBusiness, section: "Welfare" },
  { id: "blog", label: "Blog Management", icon: BookOpen, section: "Content" },
  { id: "media", label: "Media & Videos", icon: Film, section: "Content" },
  { id: "gallery", label: "Gallery Photos", icon: ImageIcon, section: "Content" },
  { id: "faq", label: "FAQ Management", icon: CircleHelp, section: "Content" },
  { id: "enquiries", label: "Contact Enquiries", icon: MessageSquare, section: "Operations" },
  { id: "users", label: "Users & Volunteers", icon: UsersRound, section: "Administration" },
  { id: "reports", label: "Reports & Analytics", icon: ChartNoAxesCombined, section: "Administration" },
  { id: "audit", label: "Audit Logs", icon: FileClock, section: "Administration" },
  { id: "settings", label: "Settings", icon: Settings2, section: "Administration" },
];

export function AdminNav({
  user,
  stats,
  activeTab,
  onSelectTab,
  searchQuery,
  onSearchQueryChange,
  onNotificationClick,
  onRefresh,
  isRefreshing,
}: AdminNavProps) {
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearchOpen, setMobileSearchOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState<string | null>(null);

  const activeItem = navigation.find((item) => item.id === activeTab) ?? navigation[0];
  const notificationCount = stats.received + stats.newEnquiries;
  const roleLabel =
    user.role === "super_admin"
      ? "Super Administrator"
      : user.role === "admin"
        ? "Operations Admin"
        : "Welfare Support Officer";

  const selectTab = (id: string) => {
    onSelectTab(id);
    setMobileOpen(false);
  };

  const handleLogout = async () => {
    setLoggingOut(true);
    setLogoutError(null);
    try {
      const response = await fetch("/api/admin/auth/logout", { method: "POST" });
      if (!response.ok) {
        throw new Error("Sign out could not be completed. Please retry.");
      }
      router.push("/admin/login");
      router.refresh();
    } catch (error) {
      setLogoutError(error instanceof Error ? error.message : "Sign out failed.");
    } finally {
      setLoggingOut(false);
    }
  };

  const SidebarContent = () => (
    <>
      <div className="flex h-[72px] items-center gap-3 border-b border-[#E5E7EB] px-5">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F6EBD1] text-[#B8892D]">
          <Shield className="h-5 w-5" aria-hidden="true" />
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-bold text-[#202938]">ESM Network</p>
          <p className="text-xs text-[#64748B]">Admin operations</p>
        </div>
      </div>

      <nav aria-label="Admin sections" className="flex-1 space-y-5 overflow-y-auto px-3 py-5">
        {Array.from(new Set(navigation.map((item) => item.section))).map((section) => (
          <div key={section}>
            <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wide text-[#64748B]">
              {section}
            </p>
            <div className="space-y-1">
              {navigation.filter((item) => item.section === section).map((item) => {
                const Icon = item.icon;
                const selected = activeTab === item.id;
                const badge =
                  item.id === "requests" ? stats.received :
                    item.id === "enquiries" ? stats.newEnquiries : 0;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-current={selected ? "page" : undefined}
                    onClick={() => selectTab(item.id)}
                    className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      selected
                        ? "bg-[#F6EBD1] font-semibold text-[#202938]"
                        : "text-[#64748B] hover:bg-[#F7F8FA] hover:text-[#202938]"
                    }`}
                  >
                    <Icon className={`h-4 w-4 shrink-0 ${selected ? "text-[#B8892D]" : ""}`} aria-hidden="true" />
                    <span className="min-w-0 flex-1 truncate">{item.label}</span>
                    {badge > 0 && (
                      <span className="rounded-full bg-[#B8892D] px-2 py-0.5 text-[10px] font-semibold text-[#202938]">
                        {badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="border-t border-[#E5E7EB] p-4">
        <Link
          href="/"
          target="_blank"
          className="flex items-center justify-between rounded-lg px-3 py-2 text-sm text-[#64748B] hover:bg-[#F7F8FA] hover:text-[#202938]"
        >
          <span>Public website</span>
          <ExternalLink className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </>
  );

  return (
    <>
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-[#E5E7EB] bg-white md:flex">
        <SidebarContent />
      </aside>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 md:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-slate-900/30"
            aria-label="Close navigation menu"
            onClick={() => setMobileOpen(false)}
          />
          <aside className="absolute inset-y-0 left-0 flex w-[min(84vw,20rem)] flex-col border-r border-[#E5E7EB] bg-white shadow-xl">
            <div className="flex items-center justify-end border-b border-[#E5E7EB] p-3">
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="rounded-lg p-2 text-[#64748B] hover:bg-[#F7F8FA]"
                aria-label="Close navigation"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <SidebarContent />
          </aside>
        </div>
      )}

      <header className="fixed left-0 right-0 top-0 z-20 border-b border-[#E5E7EB] bg-white md:left-64">
        <div className="flex min-h-[72px] items-center gap-3 px-4 sm:px-6">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            className="rounded-lg p-2 text-[#64748B] hover:bg-[#F7F8FA] md:hidden"
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
          >
            <Menu className="h-5 w-5" />
          </button>

          <div className="min-w-0 flex-1">
            <div className="hidden items-center gap-1 text-xs text-[#64748B] sm:flex">
              <span>Admin</span>
              <ChevronRight className="h-3 w-3" aria-hidden="true" />
              <span>{activeItem.section}</span>
            </div>
            <h1 className="truncate text-base font-semibold text-[#202938] sm:mt-0.5 sm:text-lg">
              {activeItem.label}
            </h1>
          </div>

          <label className="hidden w-full max-w-xs items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2 lg:flex">
            <Search className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            <span className="sr-only">Search assistance requests</span>
            <input
              value={searchQuery}
              onChange={(event) => {
                onSearchQueryChange(event.target.value);
                if (activeTab !== "requests" && activeTab !== "assigned") onSelectTab("requests");
              }}
              placeholder="Search requests..."
              className="w-full bg-transparent text-sm text-[#202938] outline-none placeholder:text-[#64748B]"
            />
          </label>

          <button
            type="button"
            onClick={() => setMobileSearchOpen((open) => !open)}
            className="rounded-lg p-2 text-[#64748B] hover:bg-[#F7F8FA] lg:hidden"
            aria-label="Search assistance requests"
            aria-expanded={mobileSearchOpen}
          >
            <Search className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onRefresh}
            disabled={isRefreshing}
            className="rounded-lg p-2 text-[#64748B] hover:bg-[#F7F8FA] disabled:opacity-50"
            aria-label="Refresh dashboard data"
            title="Refresh dashboard data"
          >
            <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
          </button>

          <button
            type="button"
            onClick={onNotificationClick}
            className="relative rounded-lg p-2 text-[#64748B] hover:bg-[#F7F8FA]"
            aria-label={`${notificationCount} new requests or enquiries`}
            title="View new requests and enquiries"
          >
            <Bell className="h-4 w-4" />
            {notificationCount > 0 && (
              <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-[#B8892D]" />
            )}
          </button>

          <div className="hidden border-l border-[#E5E7EB] pl-3 sm:block">
            <p className="max-w-36 truncate text-sm font-semibold text-[#202938]">{user.name}</p>
            <p className="text-xs text-[#64748B]">{roleLabel}</p>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            disabled={loggingOut}
            className="rounded-lg p-2 text-[#64748B] hover:bg-red-50 hover:text-red-700 disabled:opacity-50"
            aria-label="Sign out"
            title="Sign out"
          >
            <LogOut className="h-4 w-4" />
          </button>
        </div>
        {mobileSearchOpen && (
          <div className="fixed left-0 right-0 top-[72px] z-30 border-b border-[#E5E7EB] bg-white p-3 shadow-md lg:hidden">
            <label className="flex items-center gap-2 rounded-lg border border-[#E5E7EB] bg-[#F7F8FA] px-3 py-2">
              <Search className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
              <span className="sr-only">Search assistance requests</span>
              <input
                autoFocus
                value={searchQuery}
                onChange={(event) => {
                  onSearchQueryChange(event.target.value);
                  if (activeTab !== "requests" && activeTab !== "assigned") onSelectTab("requests");
                }}
                placeholder="Search requests..."
                className="w-full bg-transparent text-sm text-[#202938] outline-none placeholder:text-[#64748B]"
              />
            </label>
          </div>
        )}
        {logoutError && (
          <p role="alert" className="border-t border-red-200 bg-red-50 px-4 py-2 text-sm text-red-800">
            {logoutError}
          </p>
        )}
      </header>
    </>
  );
}
