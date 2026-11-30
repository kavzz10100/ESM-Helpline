"use client";

import { useState } from "react";
import {
  Search,
  Filter,
  Eye,
  Phone,
  MessageCircle,
  FileCheck,
  ChevronLeft,
  ChevronRight,
  RefreshCw,
  X,
} from "lucide-react";
import type { ServiceRequestRecord, RequestHistoryRecord } from "@/lib/adminStore";
import { RequestDetailModal } from "./RequestDetailModal";

interface RequestsManagerProps {
  initialRequests: ServiceRequestRecord[];
  total: number;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  serviceFilter: string;
  onServiceFilterChange: (service: string) => void;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (p: number) => void;
  onRefresh: () => void;
  loading: boolean;
}

const statusBadgeStyles: Record<string, string> = {
  received: "bg-blue-900/60 text-blue-200 border-blue-600/40",
  in_review: "bg-amber-900/60 text-amber-200 border-amber-600/40",
  awaiting_documents: "bg-purple-900/60 text-purple-200 border-purple-600/40",
  in_progress: "bg-indigo-900/60 text-indigo-200 border-indigo-600/40",
  completed: "bg-emerald-900/60 text-emerald-200 border-emerald-600/40",
  closed: "bg-stone-800 text-stone-300 border-stone-600/40",
};

const statusLabels: Record<string, string> = {
  received: "New Request",
  in_review: "Under Review",
  awaiting_documents: "Awaiting Info",
  in_progress: "In Progress",
  completed: "Completed",
  closed: "Closed",
};

const serviceNames: Record<string, string> = {
  "life-certificate": "Life Certificate / DLC",
  "death-report": "Death Report & PPO",
  "initiate-family-pension": "Family Pension",
  "name-dob-correction-nok": "NOK Name / DOB Correction",
  "echs-card": "New ECHS 64KB Card",
};

export function RequestsManager({
  initialRequests,
  total,
  selectedStatus,
  onStatusChange,
  serviceFilter,
  onServiceFilterChange,
  searchQuery,
  onSearchQueryChange,
  currentPage,
  totalPages,
  onPageChange,
  onRefresh,
  loading,
}: RequestsManagerProps) {
  const [activeRequest, setActiveRequest] = useState<ServiceRequestRecord | null>(null);
  const [activeHistory, setActiveHistory] = useState<RequestHistoryRecord[]>([]);
  const [loadingDetails, setLoadingDetails] = useState(false);

  const openDetails = async (req: ServiceRequestRecord) => {
    setActiveRequest(req);
    setLoadingDetails(true);
    try {
      const res = await fetch(`/api/admin/requests/${req.request_id}`);
      const data = await res.json();
      if (res.ok && data.history) {
        setActiveHistory(data.history);
      }
    } catch {
      setActiveHistory([]);
    } finally {
      setLoadingDetails(false);
    }
  };

  const handleRequestUpdated = (updated: ServiceRequestRecord) => {
    setActiveRequest(updated);
    onRefresh();
  };

  const clearFilters = () => {
    onStatusChange("all");
    onServiceFilterChange("all");
    onSearchQueryChange("");
  };

  const hasActiveFilters = selectedStatus !== "all" || serviceFilter !== "all" || searchQuery !== "";

  return (
    <div className="space-y-4">
      {/* Search & Filter Toolbar */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          {/* Search Input */}
          <div className="md:col-span-5 relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Search by ID, applicant name, mobile, email..."
              className="w-full rounded-lg border border-stone-700 bg-stone-800 pl-10 pr-3.5 py-2 text-xs text-stone-100 placeholder-stone-400 focus:border-brass-500 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchQueryChange("")}
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-stone-400 hover:text-white"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          {/* Status Dropdown */}
          <div className="md:col-span-3">
            <select
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full rounded-lg border border-stone-700 bg-stone-800 py-2 px-3 text-xs text-stone-200 focus:border-brass-500 focus:outline-none"
            >
              <option value="all">All Statuses ({total})</option>
              <option value="received">New Requests</option>
              <option value="in_review">Under Review</option>
              <option value="awaiting_documents">Awaiting Information</option>
              <option value="in_progress">In Progress</option>
              <option value="completed">Completed</option>
              <option value="closed">Closed / Rejected</option>
            </select>
          </div>

          {/* Service Dropdown */}
          <div className="md:col-span-3">
            <select
              value={serviceFilter}
              onChange={(e) => onServiceFilterChange(e.target.value)}
              className="w-full rounded-lg border border-stone-700 bg-stone-800 py-2 px-3 text-xs text-stone-200 focus:border-brass-500 focus:outline-none"
            >
              <option value="all">All Services</option>
              <option value="life-certificate">1. Life Certificate / DLC</option>
              <option value="death-report">2. Death Report & PPO</option>
              <option value="initiate-family-pension">3. Family Pension</option>
              <option value="name-dob-correction-nok">4. NOK Name / DOB Correction</option>
              <option value="echs-card">5. New ECHS 64KB Card</option>
            </select>
          </div>

          {/* Actions */}
          <div className="md:col-span-1 flex items-center justify-end">
            {hasActiveFilters && (
              <button
                type="button"
                onClick={clearFilters}
                title="Clear all filters"
                className="p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-400 hover:text-white transition-colors border border-stone-700"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>
        </div>

        {/* Quick Filter Badges */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
          <span className="text-stone-400 text-[11px] uppercase tracking-wider font-semibold mr-1">
            Status:
          </span>
          {["all", "received", "in_review", "awaiting_documents", "in_progress", "completed", "closed"].map(
            (s) => (
              <button
                key={s}
                type="button"
                onClick={() => onStatusChange(s)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-colors whitespace-nowrap ${
                  selectedStatus === s
                    ? "bg-brass-500 text-stone-950 font-bold"
                    : "bg-stone-800 hover:bg-stone-700 text-stone-300"
                }`}
              >
                {s === "all" ? "All Requests" : statusLabels[s] || s}
              </button>
            )
          )}
        </div>
      </div>

      {/* Requests Table */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-950 text-stone-400 uppercase tracking-wider border-b border-stone-800 text-[11px]">
              <tr>
                <th className="px-4 py-3 font-semibold">Request ID</th>
                <th className="px-4 py-3 font-semibold">Applicant / Veteran</th>
                <th className="px-4 py-3 font-semibold">Service</th>
                <th className="px-4 py-3 font-semibold">Contact & Location</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Assigned To</th>
                <th className="px-4 py-3 font-semibold">Submitted</th>
                <th className="px-4 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800/80 text-stone-200">
              {loading ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-stone-400">
                    <RefreshCw className="h-6 w-6 animate-spin mx-auto mb-2 text-brass-400" />
                    <span>Loading cases...</span>
                  </td>
                </tr>
              ) : initialRequests.length === 0 ? (
                <tr>
                  <td colSpan={8} className="px-4 py-12 text-center text-stone-400">
                    <FileCheck className="h-8 w-8 mx-auto mb-2 text-stone-600" />
                    <p className="font-semibold text-stone-300 text-sm">No requests match your filter.</p>
                    <p className="text-xs text-stone-500 mt-1">
                      Try clearing or broadening your search parameters.
                    </p>
                    {hasActiveFilters && (
                      <button
                        type="button"
                        onClick={clearFilters}
                        className="mt-3 px-3 py-1.5 rounded-lg bg-stone-800 text-brass-400 hover:bg-stone-700 text-xs font-medium"
                      >
                        Reset All Filters
                      </button>
                    )}
                  </td>
                </tr>
              ) : (
                initialRequests.map((req) => {
                  const cleanMobile = req.mobile.replace(/\D/g, "").slice(-10);
                  const isReceived = req.status === "received";

                  return (
                    <tr
                      key={req.id}
                      className={`hover:bg-stone-800/60 transition-colors ${
                        isReceived ? "bg-blue-950/20" : ""
                      }`}
                    >
                      {/* Request ID */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="font-mono font-bold text-brass-400 flex items-center gap-1.5">
                          {req.request_id}
                          {isReceived && (
                            <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" title="New" />
                          )}
                        </div>
                      </td>

                      {/* Applicant & Relationship */}
                      <td className="px-4 py-3">
                        <div className="font-semibold text-white">{req.full_name}</div>
                        <div className="text-[11px] text-stone-400 capitalize">
                          Relation: {req.relationship}
                        </div>
                      </td>

                      {/* Service Category */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="text-stone-300 font-medium">
                          {serviceNames[req.service_slug] || req.service_slug}
                        </div>
                      </td>

                      {/* Contact & District */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-stone-300">+91 {cleanMobile}</span>
                          <a
                            href={`https://wa.me/91${cleanMobile}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-green-400 hover:text-green-300"
                            title="Chat on WhatsApp"
                          >
                            <MessageCircle className="h-3.5 w-3.5" />
                          </a>
                        </div>
                        <div className="text-[11px] text-stone-400 truncate max-w-[120px]">
                          {req.location || "Tamil Nadu"}
                        </div>
                      </td>

                      {/* Status */}
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                            statusBadgeStyles[req.status] || "bg-stone-800 text-stone-300"
                          }`}
                        >
                          {statusLabels[req.status] || req.status}
                        </span>
                      </td>

                      {/* Assigned Officer */}
                      <td className="px-4 py-3 whitespace-nowrap text-stone-400 text-[11px]">
                        {req.assigned_to || (
                          <span className="text-stone-600 italic">Unassigned</span>
                        )}
                      </td>

                      {/* Submitted Date */}
                      <td className="px-4 py-3 whitespace-nowrap text-stone-400 text-[11px]">
                        {new Date(req.created_at).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}
                      </td>

                      {/* Action */}
                      <td className="px-4 py-3 whitespace-nowrap text-right">
                        <button
                          type="button"
                          onClick={() => openDetails(req)}
                          className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-brass-600 hover:text-stone-950 text-stone-200 transition-colors border border-stone-700 text-xs font-medium inline-flex items-center gap-1.5 shadow-sm"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Manage</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Bar */}
        <div className="px-4 py-3 bg-stone-950 border-t border-stone-800 flex items-center justify-between text-xs text-stone-400">
          <div>
            Showing <strong className="text-stone-200">{initialRequests.length}</strong> of{" "}
            <strong className="text-stone-200">{total}</strong> total requests
          </div>

          <div className="flex items-center gap-2">
            <span>
              Page <strong className="text-stone-200">{currentPage}</strong> of{" "}
              <strong className="text-stone-200">{totalPages}</strong>
            </span>

            <div className="flex items-center gap-1">
              <button
                type="button"
                disabled={currentPage <= 1 || loading}
                onClick={() => onPageChange(currentPage - 1)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-40 disabled:cursor-not-allowed text-stone-200"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                disabled={currentPage >= totalPages || loading}
                onClick={() => onPageChange(currentPage + 1)}
                className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 disabled:opacity-40 disabled:cursor-not-allowed text-stone-200"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal Drawer */}
      {activeRequest && (
        <RequestDetailModal
          request={activeRequest}
          history={activeHistory}
          serviceTitle={serviceNames[activeRequest.service_slug] || activeRequest.service_slug}
          onClose={() => setActiveRequest(null)}
          onUpdated={handleRequestUpdated}
        />
      )}
    </div>
  );
}
