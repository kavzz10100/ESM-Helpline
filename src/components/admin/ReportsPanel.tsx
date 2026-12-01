"use client";

import { useCallback, useEffect, useState } from "react";
import {
  BarChart3,
  Calendar,
  CheckCircle2,
  Download,
  MapPin,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import type { AdminReportsData } from "@/lib/adminStore";

export function ReportsPanel() {
  const [reports, setReports] = useState<AdminReportsData | null>(null);
  const [loading, setLoading] = useState(true);

  const loadReports = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/reports");
      if (res.ok) {
        const data = await res.json();
        setReports(data.reports || null);
      }
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadReports();
  }, [loadReports]);

  const exportCsv = () => {
    if (!reports) return;
    const rows = [
      ["Section", "Label", "Total", "Completed", "Active/Pending", "CompletionRate%"],
      ...reports.monthlyStats.map((m) => [
        "Monthly",
        m.month,
        String(m.total),
        String(m.completed),
        String(m.inProgress + m.pending),
        String(m.completionRate),
      ]),
      ...reports.serviceCounts.map((s) => [
        "Service",
        s.serviceTitle,
        String(s.total),
        String(s.completed),
        String(s.active),
        s.total > 0 ? String(Math.round((s.completed / s.total) * 100)) : "0",
      ]),
      ...reports.locationBreakdown.map((l) => [
        "Location",
        l.location,
        String(l.total),
        String(l.requests),
        String(l.enquiries),
        "-",
      ]),
    ];

    const csv = rows
      .map((r) => r.map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(","))
      .join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `esm-helpline-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (loading) {
    return (
      <div className="p-12 text-center bg-stone-900 border border-stone-800 rounded-xl text-stone-400 text-xs">
        <RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2 text-brass-400" aria-hidden="true" />
        <span>Generating operations reports...</span>
      </div>
    );
  }

  if (!reports) {
    return (
      <div className="p-8 text-center bg-stone-900 border border-stone-800 rounded-xl text-stone-400 text-xs">
        Unable to load reports data.
      </div>
    );
  }

  const maxServiceTotal = Math.max(1, ...reports.serviceCounts.map((s) => s.total));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-serif font-bold text-white flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-brass-400" aria-hidden="true" />
            <span>Operational Reports &amp; Completion Trends</span>
          </h2>
          <p className="text-xs text-stone-300">
            Monthly request volume, service-wise distribution, district/state enquiries, and
            resolution trends.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadReports}
            className="px-3 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-xs text-stone-200 inline-flex items-center gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="px-3.5 py-2 rounded-lg bg-brass-500 hover:bg-brass-400 text-stone-950 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Completion Trends KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-stone-900 border border-stone-800">
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>Overall Completion Rate</span>
            <TrendingUp className="h-4 w-4 text-emerald-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-mono font-bold text-emerald-400">
            {reports.completionSummary.completionRate}%
          </p>
          <p className="text-[11px] text-stone-400 mt-1">
            {reports.completionSummary.completedRequests} of{" "}
            {reports.completionSummary.totalRequests} requests completed
          </p>
        </div>

        <div className="p-4 rounded-xl bg-stone-900 border border-stone-800">
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>Active Open Cases</span>
            <CheckCircle2 className="h-4 w-4 text-blue-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-mono font-bold text-white">
            {reports.completionSummary.activeRequests}
          </p>
          <p className="text-[11px] text-stone-400 mt-1">
            {reports.completionSummary.closedRequests} closed / archived
          </p>
        </div>

        <div className="p-4 rounded-xl bg-stone-900 border border-stone-800">
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>High / Urgent Priority</span>
            <Calendar className="h-4 w-4 text-amber-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-mono font-bold text-amber-300">
            {reports.completionSummary.urgentOrHighCount}
          </p>
          <p className="text-[11px] text-stone-400 mt-1">Escalated pension &amp; medical cases</p>
        </div>

        <div className="p-4 rounded-xl bg-stone-900 border border-stone-800">
          <div className="flex items-center justify-between text-xs text-stone-400">
            <span>Overdue Follow-Ups</span>
            <Calendar className="h-4 w-4 text-red-400" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-mono font-bold text-red-400">
            {reports.completionSummary.overdueFollowUps}
          </p>
          <p className="text-[11px] text-stone-400 mt-1">Reminders past scheduled date</p>
        </div>
      </div>

      {/* 3 Report Sections */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Request Statistics & Completion Trends */}
        <section className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden">
          <div className="p-4 border-b border-stone-800">
            <h3 className="text-sm font-semibold text-white">
              Monthly Request Statistics &amp; Completion Trends
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-stone-950 text-stone-400 uppercase text-[11px] border-b border-stone-800">
                <tr>
                  <th scope="col" className="px-4 py-2.5">Month</th>
                  <th scope="col" className="px-4 py-2.5">Total</th>
                  <th scope="col" className="px-4 py-2.5">Pending</th>
                  <th scope="col" className="px-4 py-2.5">In Progress</th>
                  <th scope="col" className="px-4 py-2.5">Completed</th>
                  <th scope="col" className="px-4 py-2.5 text-right">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-800 text-stone-200">
                {reports.monthlyStats.map((m) => (
                  <tr key={m.month}>
                    <td className="px-4 py-2.5 font-mono font-semibold text-white">{m.month}</td>
                    <td className="px-4 py-2.5 font-mono">{m.total}</td>
                    <td className="px-4 py-2.5 font-mono text-amber-300">{m.pending}</td>
                    <td className="px-4 py-2.5 font-mono text-indigo-300">{m.inProgress}</td>
                    <td className="px-4 py-2.5 font-mono text-emerald-300">{m.completed}</td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-brass-400">
                      {m.completionRate}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Service-wise Request Counts */}
        <section className="bg-stone-900 border border-stone-800 rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-white">Service-Wise Request Counts</h3>
          <div className="space-y-3">
            {reports.serviceCounts.map((s) => {
              const pct = Math.round((s.total / maxServiceTotal) * 100);
              return (
                <div key={s.serviceSlug} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-stone-200">{s.serviceTitle}</span>
                    <span className="font-mono text-stone-300">
                      <strong className="text-white">{s.total}</strong> total ({s.completed} done,{" "}
                      {s.active} active)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-stone-800 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-brass-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>

      {/* State & District-wise Enquiries */}
      <section className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden">
        <div className="p-4 border-b border-stone-800 flex items-center gap-2">
          <MapPin className="h-4 w-4 text-brass-400" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-white">
            State &amp; District-Wise Request / Enquiry Distribution
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-950 text-stone-400 uppercase text-[11px] border-b border-stone-800">
              <tr>
                <th scope="col" className="px-4 py-2.5">District / Location</th>
                <th scope="col" className="px-4 py-2.5">Service Requests</th>
                <th scope="col" className="px-4 py-2.5">General Enquiries</th>
                <th scope="col" className="px-4 py-2.5 text-right">Total Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800 text-stone-200">
              {reports.locationBreakdown.map((l) => (
                <tr key={l.location}>
                  <td className="px-4 py-2.5 font-medium text-white">{l.location}</td>
                  <td className="px-4 py-2.5 font-mono text-stone-300">{l.requests}</td>
                  <td className="px-4 py-2.5 font-mono text-stone-300">{l.enquiries}</td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-brass-400">
                    {l.total}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
