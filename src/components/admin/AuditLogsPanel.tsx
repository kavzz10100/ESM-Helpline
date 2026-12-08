"use client";

import { useCallback, useEffect, useState } from "react";
import { FileClock, RefreshCw, Search, ShieldAlert } from "lucide-react";
import type { AuditCategory, AuditLogRecord } from "@/lib/auditStore";

const categoryStyles: Record<AuditCategory, string> = {
  admin_action: "bg-blue-50 text-blue-700 border-blue-200",
  status_change: "bg-amber-50 text-amber-700 border-amber-200",
  content_update: "bg-emerald-50 text-emerald-700 border-emerald-200",
  security: "bg-red-50 text-red-700 border-red-200",
};

export function AuditLogsPanel() {
  const [logs, setLogs] = useState<AuditLogRecord[]>([]);
  const [category, setCategory] = useState<AuditCategory | "all">("all");
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);

  const loadLogs = useCallback(async () => {
    setLoading(true);
    try {
      const params = new URLSearchParams({
        category,
        query,
        limit: "100",
      });
      const res = await fetch(`/api/admin/audit-logs?${params.toString()}`);
      if (res.ok) {
        const data = await res.json();
        setLogs(data.logs || []);
      }
    } finally {
      setLoading(false);
    }
  }, [category, query]);

  useEffect(() => {
    loadLogs();
  }, [loadLogs]);

  return (
    <div className="space-y-4">
      <div className="p-4 rounded-xl bg-white border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-sans font-bold text-[#202938] flex items-center gap-2">
            <FileClock className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
            <span>System &amp; Operations Audit Logs</span>
          </h2>
          <p className="text-xs text-[#64748B]">
            Immutable trail of admin authentications, request status/priority transitions, and
            content modifications.
          </p>
        </div>

        <button
          type="button"
          onClick={loadLogs}
          className="px-3 py-2 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] border border-[#E5E7EB] text-xs text-[#202938] inline-flex items-center gap-1.5 self-start"
        >
          <RefreshCw className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`} aria-hidden="true" />
          <span>Refresh Logs</span>
        </button>
      </div>

      {/* Filters */}
      <div className="p-4 rounded-xl bg-white border border-[#E5E7EB] grid gap-3 sm:grid-cols-3">
        <div className="sm:col-span-2">
          <label htmlFor="audit-search" className="block text-[11px] font-semibold text-[#64748B] mb-1">
            Search actor, action, target ID, or summary
          </label>
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="audit-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="e.g. HLP-7K9M2X4P, admin, CIRCULAR_CREATED..."
              className="w-full pl-8 pr-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-xs text-[#202938]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="audit-cat" className="block text-[11px] font-semibold text-[#64748B] mb-1">
            Event Category
          </label>
          <select
            id="audit-cat"
            value={category}
            onChange={(e) => setCategory(e.target.value as AuditCategory | "all")}
            className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-xs text-[#202938]"
          >
            <option value="all">All Event Categories</option>
            <option value="admin_action">Admin Actions</option>
            <option value="status_change">Status &amp; Case Changes</option>
            <option value="content_update">Content Updates</option>
            <option value="security">Security Events</option>
          </select>
        </div>
      </div>

      {/* Logs Table */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <caption className="sr-only">Admin Audit Logs</caption>
            <thead className="bg-[#F7F8FA] text-[#64748B] uppercase tracking-wider border-b border-[#E5E7EB] text-[11px]">
              <tr>
                <th scope="col" className="px-4 py-3">Timestamp</th>
                <th scope="col" className="px-4 py-3">Category &amp; Action</th>
                <th scope="col" className="px-4 py-3">Actor</th>
                <th scope="col" className="px-4 py-3">Target</th>
                <th scope="col" className="px-4 py-3">Summary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]/80 text-[#202938]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#64748B]">
                    Loading audit logs...
                  </td>
                </tr>
              ) : logs.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#64748B]">
                    <ShieldAlert className="h-6 w-6 mx-auto mb-1 text-[#64748B]" aria-hidden="true" />
                    No audit log entries match your filter.
                  </td>
                </tr>
              ) : (
                logs.map((log) => (
                  <tr key={log.id} className="hover:bg-[#F7F8FA]">
                    <td className="px-4 py-3 whitespace-nowrap font-mono text-[11px] text-[#64748B]">
                      {new Date(log.createdAt).toLocaleString("en-IN")}
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase border ${
                          categoryStyles[log.category]
                        }`}
                      >
                        {log.category.replace("_", " ")}
                      </span>
                      <div className="mt-1 font-mono text-[11px] text-[#64748B]">{log.action}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <div className="font-semibold text-[#202938]">{log.actor}</div>
                      <div className="text-[10px] text-[#64748B] uppercase">{log.actorRole}</div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap font-mono text-[11px] text-[#946A20]">
                      <div>{log.targetId}</div>
                      <div className="text-[10px] text-[#64748B]">{log.targetType}</div>
                    </td>
                    <td className="px-4 py-3 text-[#64748B] max-w-md">{log.summary}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
