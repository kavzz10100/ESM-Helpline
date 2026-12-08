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
      <div className="p-12 text-center bg-white border border-[#E5E7EB] rounded-xl text-[#64748B] text-xs">
        <RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2 text-[#946A20]" aria-hidden="true" />
        <span>Generating operations reports...</span>
      </div>
    );
  }

  if (!reports) {
    return (
      <div className="p-8 text-center bg-white border border-[#E5E7EB] rounded-xl text-[#64748B] text-xs">
        Unable to load reports data.
      </div>
    );
  }

  const maxServiceTotal = Math.max(1, ...reports.serviceCounts.map((s) => s.total));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-4 rounded-xl bg-white border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-sans font-bold text-[#202938] flex items-center gap-2">
            <BarChart3 className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
            <span>Operational Reports &amp; Completion Trends</span>
          </h2>
          <p className="text-xs text-[#64748B]">
            Monthly request volume, service-wise distribution, district/state enquiries, and
            resolution trends.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadReports}
            className="px-3 py-2 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] border border-[#E5E7EB] text-xs text-[#202938] inline-flex items-center gap-1.5"
          >
            <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Refresh</span>
          </button>
          <button
            type="button"
            onClick={exportCsv}
            className="px-3.5 py-2 rounded-lg bg-brass-500 hover:bg-brass-400 text-[#202938] text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Completion Trends KPI Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-white border border-[#E5E7EB]">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Overall Completion Rate</span>
            <TrendingUp className="h-4 w-4 text-emerald-700" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-mono font-bold text-emerald-700">
            {reports.completionSummary.completionRate}%
          </p>
          <p className="text-[11px] text-[#64748B] mt-1">
            {reports.completionSummary.completedRequests} of{" "}
            {reports.completionSummary.totalRequests} requests completed
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-[#E5E7EB]">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Active Open Cases</span>
            <CheckCircle2 className="h-4 w-4 text-blue-700" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-mono font-bold text-[#202938]">
            {reports.completionSummary.activeRequests}
          </p>
          <p className="text-[11px] text-[#64748B] mt-1">
            {reports.completionSummary.closedRequests} closed / archived
          </p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-[#E5E7EB]">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>High / Urgent Priority</span>
            <Calendar className="h-4 w-4 text-amber-700" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-mono font-bold text-amber-700">
            {reports.completionSummary.urgentOrHighCount}
          </p>
          <p className="text-[11px] text-[#64748B] mt-1">Escalated pension &amp; medical cases</p>
        </div>

        <div className="p-4 rounded-xl bg-white border border-[#E5E7EB]">
          <div className="flex items-center justify-between text-xs text-[#64748B]">
            <span>Overdue Follow-Ups</span>
            <Calendar className="h-4 w-4 text-red-600" aria-hidden="true" />
          </div>
          <p className="mt-2 text-2xl font-mono font-bold text-red-600">
            {reports.completionSummary.overdueFollowUps}
          </p>
          <p className="text-[11px] text-[#64748B] mt-1">Reminders past scheduled date</p>
        </div>
      </div>

      {/* 3 Report Sections */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Monthly Request Statistics & Completion Trends */}
        <section className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
          <div className="p-4 border-b border-[#E5E7EB]">
            <h3 className="text-sm font-semibold text-[#202938]">
              Monthly Request Statistics &amp; Completion Trends
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-[#F7F8FA] text-[#64748B] uppercase text-[11px] border-b border-[#E5E7EB]">
                <tr>
                  <th scope="col" className="px-4 py-2.5">Month</th>
                  <th scope="col" className="px-4 py-2.5">Total</th>
                  <th scope="col" className="px-4 py-2.5">Pending</th>
                  <th scope="col" className="px-4 py-2.5">In Progress</th>
                  <th scope="col" className="px-4 py-2.5">Completed</th>
                  <th scope="col" className="px-4 py-2.5 text-right">Trend</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB] text-[#202938]">
                {reports.monthlyStats.map((m) => (
                  <tr key={m.month}>
                    <td className="px-4 py-2.5 font-mono font-semibold text-[#202938]">{m.month}</td>
                    <td className="px-4 py-2.5 font-mono">{m.total}</td>
                    <td className="px-4 py-2.5 font-mono text-amber-700">{m.pending}</td>
                    <td className="px-4 py-2.5 font-mono text-indigo-700">{m.inProgress}</td>
                    <td className="px-4 py-2.5 font-mono text-emerald-700">{m.completed}</td>
                    <td className="px-4 py-2.5 text-right font-mono font-bold text-[#946A20]">
                      {m.completionRate}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Service-wise Request Counts */}
        <section className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-4">
          <h3 className="text-sm font-semibold text-[#202938]">Service-Wise Request Counts</h3>
          <div className="space-y-3">
            {reports.serviceCounts.map((s) => {
              const pct = Math.round((s.total / maxServiceTotal) * 100);
              return (
                <div key={s.serviceSlug} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#202938]">{s.serviceTitle}</span>
                    <span className="font-mono text-[#64748B]">
                      <strong className="text-[#202938]">{s.total}</strong> total ({s.completed} done,{" "}
                      {s.active} active)
                    </span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-[#F7F8FA] overflow-hidden">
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
      <section className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
        <div className="p-4 border-b border-[#E5E7EB] flex items-center gap-2">
          <MapPin className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
          <h3 className="text-sm font-semibold text-[#202938]">
            State &amp; District-Wise Request / Enquiry Distribution
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#F7F8FA] text-[#64748B] uppercase text-[11px] border-b border-[#E5E7EB]">
              <tr>
                <th scope="col" className="px-4 py-2.5">District / Location</th>
                <th scope="col" className="px-4 py-2.5">Service Requests</th>
                <th scope="col" className="px-4 py-2.5">General Enquiries</th>
                <th scope="col" className="px-4 py-2.5 text-right">Total Volume</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB] text-[#202938]">
              {reports.locationBreakdown.map((l) => (
                <tr key={l.location}>
                  <td className="px-4 py-2.5 font-medium text-[#202938]">{l.location}</td>
                  <td className="px-4 py-2.5 font-mono text-[#64748B]">{l.requests}</td>
                  <td className="px-4 py-2.5 font-mono text-[#64748B]">{l.enquiries}</td>
                  <td className="px-4 py-2.5 text-right font-mono font-bold text-[#946A20]">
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
