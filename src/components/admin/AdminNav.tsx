"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Shield, LogOut, ExternalLink, UserCheck, RefreshCw } from "lucide-react";

interface AdminUser {
  username: string;
  name: string;
  role: "super_admin" | "admin" | "officer";
}

interface AdminNavProps {
  user: AdminUser;
  onRefresh?: () => void;
  isRefreshing?: boolean;
}

export function AdminNav({ user, onRefresh, isRefreshing }: AdminNavProps) {
  const router = useRouter();
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await fetch("/api/admin/auth/logout", { method: "POST" });
    } catch {
      // Continue logout
    }
    router.push("/admin/login");
    router.refresh();
  };

  const roleLabel =
    user.role === "super_admin"
      ? "Super Administrator"
      : user.role === "admin"
      ? "Operations Admin"
      : "Welfare Support Officer";

  const roleBadgeColor =
    user.role === "super_admin"
      ? "bg-amber-900/60 text-amber-300 border-amber-600/50"
      : "bg-emerald-900/60 text-emerald-300 border-emerald-600/50";

  return (
    <header className="sticky top-0 z-30 bg-stone-900/95 backdrop-blur border-b border-stone-800 text-stone-100 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo & Portal Identity */}
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-brand-800 border border-brass-500/50 flex items-center justify-center shadow">
              <Shield className="h-5 w-5 text-brass-400" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-serif font-bold text-base sm:text-lg tracking-tight text-white">
                  Ex-Army Helpline
                </span>
                <span className="text-[10px] font-sans font-bold uppercase tracking-wider bg-brass-600 text-stone-950 px-2 py-0.5 rounded">
                  Admin Console
                </span>
              </div>
              <p className="text-[11px] text-stone-400 hidden sm:block">
                Welfare Requests & Pension Support Management
              </p>
            </div>
          </div>

          {/* Right Action Controls */}
          <div className="flex items-center gap-3 sm:gap-4">
            {onRefresh && (
              <button
                type="button"
                onClick={onRefresh}
                disabled={isRefreshing}
                title="Refresh dashboard data"
                className="p-2 text-stone-300 hover:text-white rounded-lg bg-stone-800 hover:bg-stone-700 transition-colors border border-stone-700 text-xs flex items-center gap-1.5"
              >
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin text-brass-400" : ""}`} />
                <span className="hidden md:inline">Refresh</span>
              </button>
            )}

            <Link
              href="/"
              target="_blank"
              className="text-xs text-stone-300 hover:text-brass-400 py-1.5 px-3 rounded-lg bg-stone-800/80 hover:bg-stone-800 border border-stone-700 flex items-center gap-1.5 transition-colors hidden sm:flex"
            >
              <span>Public Website</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </Link>

            {/* User Profile */}
            <div className="flex items-center gap-2 pl-2 border-l border-stone-700">
              <div className="hidden lg:block text-right">
                <p className="text-xs font-semibold text-stone-100">{user.name}</p>
                <span
                  className={`inline-block text-[10px] font-medium px-1.5 py-0.2 rounded border ${roleBadgeColor}`}
                >
                  {roleLabel}
                </span>
              </div>

              <div className="h-8 w-8 rounded-full bg-stone-800 border border-stone-600 flex items-center justify-center text-brass-400">
                <UserCheck className="h-4 w-4" />
              </div>

              <button
                type="button"
                onClick={handleLogout}
                disabled={loggingOut}
                title="Sign out of Admin Console"
                className="p-2 text-stone-400 hover:text-red-400 rounded-lg hover:bg-stone-800 transition-colors"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
