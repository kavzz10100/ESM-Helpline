"use client";

import { useState } from "react";
import {
  MessageSquare,
  Search,
  Phone,
  MessageCircle,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
  X,
  Eye,
  Check,
  Copy,
} from "lucide-react";
import type { ContactEnquiryRecord } from "@/lib/adminStore";

interface EnquiriesManagerProps {
  initialEnquiries: ContactEnquiryRecord[];
  total: number;
  selectedStatus: string;
  onStatusChange: (status: string) => void;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  currentPage: number;
  totalPages: number;
  onPageChange: (p: number) => void;
  onRefresh: () => void;
  loading: boolean;
}

const statusBadgeStyles: Record<string, string> = {
  new: "bg-blue-900/60 text-blue-200 border-blue-600/40",
  contacted: "bg-amber-900/60 text-amber-200 border-amber-600/40",
  resolved: "bg-emerald-900/60 text-emerald-200 border-emerald-600/40",
  closed: "bg-stone-800 text-stone-300 border-stone-600/40",
};

const statusLabels: Record<string, string> = {
  new: "New",
  contacted: "Contacted",
  resolved: "Resolved",
  closed: "Closed",
};

export function EnquiriesManager({
  initialEnquiries,
  total,
  selectedStatus,
  onStatusChange,
  searchQuery,
  onSearchQueryChange,
  currentPage,
  totalPages,
  onPageChange,
  onRefresh,
  loading,
}: EnquiriesManagerProps) {
  const [activeEnquiry, setActiveEnquiry] = useState<ContactEnquiryRecord | null>(null);
  const [modalStatus, setModalStatus] = useState<ContactEnquiryRecord["status"]>("new");
  const [modalNotes, setModalNotes] = useState("");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  const openEnquiry = (enq: ContactEnquiryRecord) => {
    setActiveEnquiry(enq);
    setModalStatus(enq.status);
    setModalNotes(enq.admin_notes || "");
    setFeedback(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeEnquiry) return;

    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/admin/enquiries/${activeEnquiry.enquiry_id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status: modalStatus,
          admin_notes: modalNotes.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({ type: "error", text: data.error || "Failed to update enquiry." });
        setSaving(false);
        return;
      }

      setFeedback({ type: "success", text: "Enquiry status updated successfully." });
      setSaving(false);
      setActiveEnquiry(data.enquiry);
      onRefresh();
    } catch {
      setFeedback({ type: "error", text: "Network error while saving." });
      setSaving(false);
    }
  };

  const copyId = (id: string) => {
    navigator.clipboard.writeText(id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-4">
      {/* Search & Filter Toolbar */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl p-4 shadow-sm space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-8 relative">
            <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-stone-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="Search enquiries by name, subject, mobile, or email..."
              className="w-full rounded-lg border border-stone-700 bg-stone-800 pl-10 pr-3.5 py-2 text-xs text-stone-100 placeholder-stone-400 focus:border-brass-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-4">
            <select
              value={selectedStatus}
              onChange={(e) => onStatusChange(e.target.value)}
              className="w-full rounded-lg border border-stone-700 bg-stone-800 py-2 px-3 text-xs text-stone-200 focus:border-brass-500 focus:outline-none"
            >
              <option value="all">All Enquiries ({total})</option>
              <option value="new">New Enquiries</option>
              <option value="contacted">Contacted</option>
              <option value="resolved">Resolved</option>
              <option value="closed">Closed</option>
            </select>
          </div>
        </div>

        {/* Status badges */}
        <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
          <span className="text-stone-400 text-[11px] uppercase tracking-wider font-semibold mr-1">
            Status:
          </span>
          {["all", "new", "contacted", "resolved", "closed"].map((s) => (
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
              {s === "all" ? "All Enquiries" : statusLabels[s] || s}
            </button>
          ))}
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-stone-950 text-stone-400 uppercase tracking-wider border-b border-stone-800 text-[11px]">
              <tr>
                <th className="px-4 py-3 font-semibold">Enquiry ID</th>
                <th className="px-4 py-3 font-semibold">Sender Name</th>
                <th className="px-4 py-3 font-semibold">Contact Details</th>
                <th className="px-4 py-3 font-semibold">Subject</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Received</th>
                <th className="px-4 py-3 text-right font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800/80 text-stone-200">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-stone-400">
                    <Clock className="h-6 w-6 animate-spin mx-auto mb-2 text-brass-400" />
                    <span>Loading enquiries...</span>
                  </td>
                </tr>
              ) : initialEnquiries.length === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-12 text-center text-stone-400">
                    <MessageSquare className="h-8 w-8 mx-auto mb-2 text-stone-600" />
                    <p className="font-semibold text-stone-300 text-sm">No enquiries found.</p>
                  </td>
                </tr>
              ) : (
                initialEnquiries.map((enq) => {
                  const cleanMobile = enq.mobile.replace(/\D/g, "").slice(-10);
                  const isNew = enq.status === "new";

                  return (
                    <tr
                      key={enq.id}
                      className={`hover:bg-stone-800/60 transition-colors ${
                        isNew ? "bg-blue-950/20" : ""
                      }`}
                    >
                      <td className="px-4 py-3 whitespace-nowrap">
                        <span className="font-mono font-bold text-brass-400 flex items-center gap-1.5">
                          {enq.enquiry_id}
                          {isNew && <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />}
                        </span>
                      </td>

                      <td className="px-4 py-3 font-semibold text-white whitespace-nowrap">
                        {enq.full_name}
                      </td>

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
                        {enq.email && (
                          <div className="text-[11px] text-stone-400 truncate max-w-[140px]">
                            {enq.email}
                          </div>
                        )}
                      </td>

                      <td className="px-4 py-3">
                        <div className="font-medium text-stone-200 line-clamp-1">{enq.subject}</div>
                        <div className="text-[11px] text-stone-400 line-clamp-1">{enq.message}</div>
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap">
                        <span
                          className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                            statusBadgeStyles[enq.status] || "bg-stone-800 text-stone-300"
                          }`}
                        >
                          {statusLabels[enq.status] || enq.status}
                        </span>
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap text-stone-400 text-[11px]">
                        {new Date(enq.created_at).toLocaleDateString("en-IN", {
                          day: "numeric",
                          month: "short",
                        })}
                      </td>

                      <td className="px-4 py-3 whitespace-nowrap text-right">
                        <button
                          type="button"
                          onClick={() => openEnquiry(enq)}
                          className="px-3 py-1.5 rounded-lg bg-stone-800 hover:bg-brass-600 hover:text-stone-950 text-stone-200 transition-colors border border-stone-700 text-xs font-medium inline-flex items-center gap-1.5 shadow-sm"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>View</span>
                        </button>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Enquiry Detail Modal */}
      {activeEnquiry && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-black/60 backdrop-blur-sm flex justify-center p-4 md:p-6 animate-in fade-in">
          <div className="relative w-full max-w-2xl bg-stone-900 text-stone-100 rounded-2xl border border-stone-700 shadow-2xl p-6 space-y-5 my-auto">
            <div className="flex items-center justify-between border-b border-stone-800 pb-3">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-serif font-bold text-white">
                  Enquiry: {activeEnquiry.enquiry_id}
                </h3>
                <button
                  type="button"
                  onClick={() => copyId(activeEnquiry.enquiry_id)}
                  className="p-1 text-stone-400 hover:text-stone-200"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
              </div>
              <button
                type="button"
                onClick={() => setActiveEnquiry(null)}
                className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {feedback && (
              <div
                className={`p-3 rounded-lg border text-xs flex items-center gap-2 ${
                  feedback.type === "success"
                    ? "bg-emerald-950/80 border-emerald-700 text-emerald-200"
                    : "bg-red-950/80 border-red-700 text-red-200"
                }`}
              >
                {feedback.type === "success" ? (
                  <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                ) : (
                  <AlertCircle className="h-4 w-4 text-red-400 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <div className="space-y-3 text-xs bg-stone-800/80 p-4 rounded-xl border border-stone-700/60">
              <div className="flex items-center justify-between">
                <div>
                  <span className="text-stone-400 block text-[11px]">From</span>
                  <strong className="text-white text-sm">{activeEnquiry.full_name}</strong>
                </div>
                <div className="text-right">
                  <span className="text-stone-400 block text-[11px]">Date</span>
                  <span className="text-stone-300">
                    {new Date(activeEnquiry.created_at).toLocaleString("en-IN")}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2 pt-2 border-t border-stone-700/60">
                <a
                  href={`tel:+91${activeEnquiry.mobile.replace(/\D/g, "").slice(-10)}`}
                  className="flex-1 py-1.5 px-3 rounded-lg bg-emerald-700/80 hover:bg-emerald-600 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call: +91 {activeEnquiry.mobile.replace(/\D/g, "").slice(-10)}</span>
                </a>
                <a
                  href={`https://wa.me/91${activeEnquiry.mobile.replace(/\D/g, "").slice(-10)}?text=${encodeURIComponent(
                    `Namaste ${activeEnquiry.full_name}, regarding your enquiry to Ex-Army Helpline.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 py-1.5 px-3 rounded-lg bg-green-600 hover:bg-green-500 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
                {activeEnquiry.email && (
                  <a
                    href={`mailto:${activeEnquiry.email}?subject=${encodeURIComponent(
                      `Re: ${activeEnquiry.subject} - Ex-Army Helpline`
                    )}`}
                    className="py-1.5 px-3 rounded-lg bg-stone-700 hover:bg-stone-600 text-stone-200 text-xs flex items-center justify-center transition-colors"
                  >
                    <Mail className="h-3.5 w-3.5" />
                  </a>
                )}
              </div>

              <div className="pt-2 border-t border-stone-700/60">
                <span className="text-stone-400 block text-[11px] mb-0.5">Subject</span>
                <p className="text-white font-semibold text-sm">{activeEnquiry.subject}</p>
              </div>

              <div className="pt-2 border-t border-stone-700/60">
                <span className="text-stone-400 block text-[11px] mb-1">Message Content</span>
                <div className="p-3 rounded-lg bg-stone-900 border border-stone-700 text-stone-200 leading-relaxed whitespace-pre-wrap">
                  {activeEnquiry.message}
                </div>
              </div>
            </div>

            {/* Status & Resolution Form */}
            <form onSubmit={handleSave} className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Enquiry Status
                </label>
                <select
                  value={modalStatus}
                  onChange={(e) => setModalStatus(e.target.value as ContactEnquiryRecord["status"])}
                  className="w-full rounded-lg border border-stone-600 bg-stone-800 py-2 px-3 text-xs text-stone-100 focus:border-brass-500 focus:outline-none"
                >
                  <option value="new">New Enquiry</option>
                  <option value="contacted">Contacted Applicant</option>
                  <option value="resolved">Resolved / Guidance Provided</option>
                  <option value="closed">Closed</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-300 mb-1">
                  Internal Officer Notes
                </label>
                <textarea
                  rows={2}
                  value={modalNotes}
                  onChange={(e) => setModalNotes(e.target.value)}
                  placeholder="Record resolution notes (e.g. Called veteran, guided on SPARSH portal migration)..."
                  className="w-full rounded-lg border border-stone-600 bg-stone-800 p-2.5 text-xs text-stone-100 focus:border-brass-500 focus:outline-none placeholder-stone-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setActiveEnquiry(null)}
                  className="py-2 px-4 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-medium"
                >
                  Close
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="py-2 px-5 rounded-lg bg-brass-600 hover:bg-brass-500 text-stone-950 font-semibold text-xs transition-colors"
                >
                  {saving ? "Saving..." : "Save Status"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
