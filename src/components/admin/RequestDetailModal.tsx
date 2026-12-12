"use client";

import { useState } from "react";
import {
  X,
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  FileText,
  CheckSquare,
  Square,
  AlertTriangle,
  History,
  Lock,
  Globe,
  User,
  Copy,
  Check,
} from "lucide-react";
import type { ServiceRequestRecord, RequestHistoryRecord } from "@/lib/adminStore";

interface RequestDetailModalProps {
  request: ServiceRequestRecord;
  history: RequestHistoryRecord[];
  serviceTitle: string;
  onClose: () => void;
  onUpdated: (updated: ServiceRequestRecord) => void;
}

// Checklists per service slug
const serviceChecklists: Record<string, string[]> = {
  "life-certificate": [
    "SPARSH PPO Number / Original PPO copy verified",
    "Aadhaar Number linked with SPARSH bank account",
    "Pensioner Aadhaar Face RD biometric app status checked",
    "Digital Life Certificate (DLC) Pramaan ID generated & confirmed",
    "Bank / SPARSH portal annual identification date updated",
  ],
  "death-report": [
    "Original / Digitally signed Death Certificate verified",
    "Pension Disbursing Bank branch intimated immediately to prevent excess credit",
    "SPARSH Portal Death Intimation filed",
    "Service & Discharge Book verified for Next-of-Kin endorsement",
    "Joint Bank Account operation status confirmed with surviving spouse",
  ],
  "initiate-family-pension": [
    "Original Death Certificate of pensioner",
    "Discharge Book with spouse name & DOB properly endorsed",
    "Joint PPO or Corrigendum PPO copy",
    "Form 14 duly completed & signed by surviving spouse",
    "Single/Joint Bank Account passbook / cancelled cheque copy",
    "Spouse Aadhaar & PAN card copies",
  ],
  "name-dob-correction-nok": [
    "Pensioner Discharge Book Record sheet copy",
    "Original Corrigendum PPO copy (if previously issued)",
    "Class 10 / Matriculation certificate showing correct Name & DOB",
    "Aadhaar Card and PAN card of dependent/spouse",
    "Affidavit in prescribed format for spelling variation (if applicable)",
    "Formal application addressed to Record Office / RO liaison",
  ],
  "echs-card": [
    "Original Discharge Book / Ex-Serviceman Identity Card",
    "Retirement PPO / SPARSH Pensioner copy",
    "MRO (Military Receivable Order) / Smart card fee receipt (if required)",
    "Passport size photographs & signatures of self and eligible dependents",
    "Individual Aadhaar cards for all enrolled family members",
    "Income certificate for dependent parents (if applying for coverage)",
  ],
};

const statusLabels: Record<string, string> = {
  received: "1. Request Received",
  in_review: "2. Under Review",
  volunteer_assigned: "3. Volunteer Assigned",
  awaiting_documents: "4. Additional Information Required",
  in_progress: "5. Guidance In Progress",
  completed: "6. Guidance Provided",
  closed: "7. Request Closed",
};

export function RequestDetailModal({
  request,
  history,
  serviceTitle,
  onClose,
  onUpdated,
}: RequestDetailModalProps) {
  const [status, setStatus] = useState<ServiceRequestRecord["status"]>(request.status);
  const [priority, setPriority] = useState<NonNullable<ServiceRequestRecord["priority"]>>(
    request.priority || "normal"
  );
  const [followUpDate, setFollowUpDate] = useState(request.follow_up_date || "");
  const [followUpNote, setFollowUpNote] = useState(request.follow_up_note || "");
  const [publicNote, setPublicNote] = useState(request.public_note || "");
  const [internalNotes, setInternalNotes] = useState(request.internal_notes || "");
  const [assignedTo, setAssignedTo] = useState(request.assigned_to || "");
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; text: string } | null>(null);
  const [copied, setCopied] = useState(false);

  // Local checklist state for admin verification
  const checklistItems = serviceChecklists[request.service_slug] || [
    "Service identity verified",
    "Supporting documentation checked",
    "PPO / SPARSH details confirmed",
  ];
  const [checkedItems, setCheckedItems] = useState<Record<number, boolean>>({});

  const toggleCheck = (index: number) => {
    setCheckedItems((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const copyRequestId = () => {
    navigator.clipboard.writeText(request.request_id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFeedback(null);

    try {
      const res = await fetch(`/api/admin/requests/${request.request_id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          status,
          priority,
          follow_up_date: followUpDate.trim() || null,
          follow_up_note: followUpNote.trim() || null,
          public_note: publicNote.trim() || null,
          internal_notes: internalNotes.trim() || null,
          assigned_to: assignedTo.trim() || null,
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        setFeedback({ type: "error", text: data.error || "Failed to update request." });
        setSaving(false);
        return;
      }

      setFeedback({ type: "success", text: "Case updated successfully and status history logged." });
      setSaving(false);
      onUpdated(data.request);
    } catch {
      setFeedback({ type: "error", text: "Network error while saving updates." });
      setSaving(false);
    }
  };

  const cleanMobile = request.mobile.replace(/\D/g, "").slice(-10);

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-[#10291D]/65 flex justify-center p-2 sm:p-4 md:p-6 animate-in fade-in">
      <div className="relative w-full max-w-4xl bg-white text-[#202938] rounded-2xl border border-[#E5E7EB] shadow-2xl flex flex-col max-h-[92vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E5E7EB] bg-white">
          <div className="flex items-center gap-3">
            <span className="p-2 rounded-xl bg-[#F6EBD1] text-[#946A20] border border-brass-500/30">
              <ShieldCheck className="h-5 w-5" />
            </span>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-sans font-bold text-[#202938] tracking-wide">
                  {request.request_id}
                </h3>
                <button
                  type="button"
                  onClick={copyRequestId}
                  title="Copy Request ID"
                  className="p-1 text-[#64748B] hover:text-[#202938] transition-colors"
                >
                  {copied ? <Check className="h-3.5 w-3.5 text-emerald-700" /> : <Copy className="h-3.5 w-3.5" />}
                </button>
                <span className="text-xs uppercase font-sans font-bold px-2.5 py-0.5 rounded-full bg-brass-500/20 text-[#946A20] border border-brass-500/30">
                  {statusLabels[status] || status}
                </span>
              </div>
              <p className="text-xs text-[#64748B]">
                Service: <strong className="text-[#202938]">{serviceTitle}</strong>
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 text-[#64748B] hover:text-[#202938] rounded-lg hover:bg-[#F7F8FA] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-6">
          {feedback && (
            <div
              className={`p-3.5 rounded-xl border text-sm flex items-start gap-2.5 ${
                feedback.type === "success"
                  ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                  : "bg-red-50 border-red-200 text-red-800"
              }`}
            >
              {feedback.type === "success" ? (
                <ShieldCheck className="h-5 w-5 text-emerald-700 shrink-0" />
              ) : (
                <AlertTriangle className="h-5 w-5 text-red-600 shrink-0" />
              )}
              <span>{feedback.text}</span>
            </div>
          )}

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Customer Details Box */}
            <div className="bg-[#F7F8FA] border border-[#E5E7EB] rounded-xl p-5 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#946A20] flex items-center gap-1.5">
                <User className="h-4 w-4" />
                <span>Customer & Veteran Profile</span>
              </h4>

              <div className="space-y-2.5 text-sm">
                <div>
                  <span className="text-[#64748B] text-xs block">Applicant Name</span>
                  <span className="font-semibold text-[#202938] text-base">{request.full_name}</span>
                  <span className="text-xs text-[#64748B] ml-2">
                    (Relationship: <strong className="text-[#64748B] uppercase">{request.relationship}</strong>)
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E5E7EB]">
                  <div>
                    <span className="text-[#64748B] text-xs block">Mobile Number</span>
                    <span className="font-mono text-[#202938]">+91 {cleanMobile}</span>
                  </div>
                  <div>
                    <span className="text-[#64748B] text-xs block">Preferred Contact</span>
                    <span className="text-[#202938] capitalize font-medium">{request.preferred_contact}</span>
                  </div>
                </div>

                {/* Quick Action Dial / WhatsApp / Mail */}
                <div className="flex items-center gap-2 pt-2">
                  <a
                    href={`tel:+91${cleanMobile}`}
                    className="flex-1 py-1.5 px-3 rounded-lg bg-emerald-700/80 hover:bg-emerald-600 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Veteran</span>
                  </a>
                  <a
                    href={`https://wa.me/91${cleanMobile}?text=${encodeURIComponent(
                      `Namaste ${request.full_name}, this is regarding your ESM Helpline Polur case ${request.request_id} for ${serviceTitle}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 py-1.5 px-3 rounded-lg bg-green-600 hover:bg-green-500 text-white text-xs font-medium flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>WhatsApp</span>
                  </a>
                  {request.email && (
                    <a
                      href={`mailto:${request.email}?subject=${encodeURIComponent(
                        `ESM Helpline Polur: Update on ${request.request_id} - ${serviceTitle}`
                      )}`}
                      className="py-1.5 px-3 rounded-lg bg-[#E5E7EB] hover:bg-[#E5E7EB] text-[#202938] text-xs flex items-center justify-center transition-colors"
                    >
                      <Mail className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E5E7EB] text-xs">
                  <div>
                    <span className="text-[#64748B] block">Email Address</span>
                    <span className="text-[#64748B] truncate block">{request.email || "Not provided"}</span>
                  </div>
                  <div>
                    <span className="text-[#64748B] block">District / Location</span>
                    <span className="text-[#64748B] flex items-center gap-1">
                      <MapPin className="h-3 w-3 text-[#64748B]" />
                      {request.location || "Tamil Nadu"}
                    </span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#E5E7EB] text-xs">
                  <span className="text-[#64748B] block">Preferred Language</span>
                  <span className="text-[#64748B]">{request.preferred_language || "Tamil / English"}</span>
                </div>

                <div className="pt-2 border-t border-[#E5E7EB]">
                  <span className="text-[#64748B] text-xs block mb-1">Customer Message / Help Needed</span>
                  <div className="p-3 rounded-lg bg-white border border-[#E5E7EB] text-[#202938] text-xs leading-relaxed whitespace-pre-wrap">
                    {request.message}
                  </div>
                </div>

                <div className="flex items-center justify-between text-[11px] text-[#64748B] pt-1">
                  <span>Submitted: {new Date(request.created_at).toLocaleString("en-IN")}</span>
                  <span>Consent: {request.consent_version}</span>
                </div>
              </div>
            </div>

            {/* Document Checklist for Officer */}
            <div className="bg-[#F7F8FA] border border-[#E5E7EB] rounded-xl p-5 space-y-4">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-[#946A20] flex items-center gap-1.5">
                <FileText className="h-4 w-4" />
                <span>Service Document Verification Checklist</span>
              </h4>
              <p className="text-xs text-[#64748B]">
                Official documents required before processing this case on SPARSH / ECHS:
              </p>

              <div className="space-y-2">
                {checklistItems.map((item, idx) => {
                  const isChecked = !!checkedItems[idx];
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      className={`w-full text-left p-2.5 rounded-lg border flex items-start gap-3 transition-colors ${
                        isChecked
                          ? "bg-emerald-50 border-emerald-200 text-emerald-800"
                          : "bg-white border-[#E5E7EB] text-[#64748B] hover:border-[#E5E7EB]"
                      }`}
                    >
                      {isChecked ? (
                        <CheckSquare className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="h-4 w-4 text-[#64748B] shrink-0 mt-0.5" />
                      )}
                      <span className={`text-xs ${isChecked ? "line-through opacity-80" : ""}`}>
                        {item}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="p-3 rounded-lg bg-white border border-amber-200 text-xs text-amber-800/90 flex items-start gap-2">
                <Lock className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
                <span>
                  <strong>Data Privacy Notice:</strong> Documents uploaded by veterans are stored securely with
                  restricted officer access. Never share private PPO or Aadhaar copies externally.
                </span>
              </div>
            </div>
          </div>

          {/* Workflow & Status Management Form */}
          <form onSubmit={handleSave} className="bg-[#F7F8FA] border border-[#E5E7EB] rounded-xl p-5 space-y-4">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#946A20] flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4" />
              <span>Update Case Status & Official Notes</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label htmlFor="req-modal-status" className="block text-xs font-semibold text-[#64748B] mb-1">
                  Workflow Status Stage
                </label>
                <select
                  id="req-modal-status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value as ServiceRequestRecord["status"])}
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white py-2.5 px-3 text-sm text-[#202938] focus:border-brass-500 focus:outline-none"
                >
                  <option value="received">1. Request Received</option>
                  <option value="in_review">2. Under Review</option>
                  <option value="volunteer_assigned">3. Volunteer Assigned</option>
                  <option value="awaiting_documents">4. Additional Information Required</option>
                  <option value="in_progress">5. Guidance In Progress</option>
                  <option value="completed">6. Guidance Provided</option>
                  <option value="closed">7. Request Closed</option>
                </select>
                <p className="text-[11px] text-[#64748B] mt-1">
                  Changing status notifies the veteran via configured channels.
                </p>
              </div>

              <div>
                <label htmlFor="req-modal-priority" className="block text-xs font-semibold text-[#64748B] mb-1">
                  Case Priority
                </label>
                <select
                  id="req-modal-priority"
                  value={priority}
                  onChange={(e) =>
                    setPriority(e.target.value as NonNullable<ServiceRequestRecord["priority"]>)
                  }
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white py-2.5 px-3 text-sm text-[#202938] focus:border-brass-500 focus:outline-none"
                >
                  <option value="low">Low Priority</option>
                  <option value="normal">Normal Priority</option>
                  <option value="high">High Priority (Senior / Veer Nari)</option>
                  <option value="urgent">Urgent (Pension Stopped / Medical)</option>
                </select>
                <p className="text-[11px] text-[#64748B] mt-1">
                  Prioritize urgent pension stoppage or Veer Nari claims.
                </p>
              </div>

              <div>
                <label htmlFor="req-modal-assignee" className="block text-xs font-semibold text-[#64748B] mb-1">
                  Assigned Volunteer / Coordinator
                </label>
                <input
                  id="req-modal-assignee"
                  type="text"
                  list="volunteer-presets"
                  value={assignedTo}
                  onChange={(e) => setAssignedTo(e.target.value)}
                  placeholder="e.g. Welfare Support Officer"
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white py-2.5 px-3 text-sm text-[#202938] focus:border-brass-500 focus:outline-none"
                />
                <datalist id="volunteer-presets">
                  <option value="Welfare Support Officer" />
                  <option value="SPARSH Liaison Desk" />
                  <option value="ECHS Polyclinic Coordinator" />
                  <option value="ESM Helpline Polur Administrator" />
                </datalist>
                <p className="text-[11px] text-[#64748B] mt-1">
                  Designate the volunteer or officer handling this case.
                </p>
              </div>
            </div>

            {/* Follow-up Reminder Controls */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E5E7EB]">
              <div>
                <label htmlFor="req-modal-followup-date" className="block text-xs font-semibold text-[#64748B] mb-1">
                  Follow-Up Reminder Date (Optional)
                </label>
                <input
                  id="req-modal-followup-date"
                  type="date"
                  value={followUpDate}
                  onChange={(e) => setFollowUpDate(e.target.value)}
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white py-2 px-3 text-xs text-[#202938] focus:border-brass-500 focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="req-modal-followup-note" className="block text-xs font-semibold text-[#64748B] mb-1">
                  Follow-Up Action Reminder Note
                </label>
                <input
                  id="req-modal-followup-note"
                  type="text"
                  value={followUpNote}
                  onChange={(e) => setFollowUpNote(e.target.value)}
                  placeholder="e.g. Confirm Jeevan Pramaan SMS update on SPARSH"
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white py-2 px-3 text-xs text-[#202938] focus:border-brass-500 focus:outline-none placeholder-[#64748B]"
                />
              </div>
            </div>

            {/* Public Note vs Internal Notes */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-[#E5E7EB]">
              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1 flex items-center gap-1.5">
                  <Globe className="h-3.5 w-3.5 text-blue-700" />
                  <span>Public Status Note (Visible to Customer on /track)</span>
                </label>
                <textarea
                  rows={3}
                  value={publicNote}
                  onChange={(e) => setPublicNote(e.target.value)}
                  placeholder="e.g. Documents under review. Our coordinator will call you regarding Form 14 submission."
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white p-2.5 text-xs text-[#202938] focus:border-brass-500 focus:outline-none placeholder-[#64748B]"
                />
                <p className="text-[11px] text-blue-700 mt-1">
                  â„¹ï¸ This note is displayed when the pensioner looks up their Request ID on the tracking page.
                </p>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#64748B] mb-1 flex items-center gap-1.5">
                  <Lock className="h-3.5 w-3.5 text-amber-700" />
                  <span>Internal Staff Notes (STRICTLY PRIVATE)</span>
                </label>
                <textarea
                  rows={3}
                  value={internalNotes}
                  onChange={(e) => setInternalNotes(e.target.value)}
                  placeholder="e.g. Called veteran on 23-Oct. Awaiting cancelled cheque copy for SPARSH Form 14."
                  className="w-full rounded-lg border border-[#E5E7EB] bg-white p-2.5 text-xs text-[#202938] focus:border-brass-500 focus:outline-none placeholder-[#64748B]"
                />
                <p className="text-[11px] text-amber-700 mt-1">
                  ðŸ”’ Confidential: Internal case notes are never revealed to customers.
                </p>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <button
                type="submit"
                disabled={saving}
                className="py-2.5 px-6 rounded-lg bg-brass-600 hover:bg-brass-500 text-[#202938] font-semibold text-xs transition-colors shadow-md disabled:opacity-50"
              >
                {saving ? "Saving Changes..." : "Save Case Updates"}
              </button>
            </div>
          </form>

          {/* Status History & Audit Log */}
          <div className="bg-[#F7F8FA] border border-[#E5E7EB] rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-[#946A20] flex items-center gap-1.5">
              <History className="h-4 w-4" />
              <span>Case Transition History & Audit Log</span>
            </h4>

            {history.length === 0 ? (
              <p className="text-xs text-[#64748B] italic">No previous status transitions recorded.</p>
            ) : (
              <div className="space-y-3">
                {history.map((h, i) => (
                  <div
                    key={h.id || i}
                    className="p-3 rounded-lg bg-white border border-[#E5E7EB] flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs"
                  >
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-[#202938]">
                          {statusLabels[h.new_status] || h.new_status}
                        </span>
                        {h.previous_status && (
                          <span className="text-[11px] text-[#64748B]">
                            (was {statusLabels[h.previous_status] || h.previous_status})
                          </span>
                        )}
                      </div>
                      {h.note && <p className="text-[#64748B] mt-0.5 text-[11px]">{h.note}</p>}
                    </div>

                    <div className="text-right shrink-0 text-[11px] text-[#64748B]">
                      <div>Updated by: <strong className="text-[#64748B]">{h.changed_by}</strong></div>
                      <div className="flex items-center justify-end gap-1 text-[#64748B] mt-0.5">
                        <Clock className="h-3 w-3" />
                        <span>{new Date(h.created_at).toLocaleString("en-IN")}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#E5E7EB] bg-white flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="py-2 px-5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#64748B] text-xs font-medium transition-colors"
          >
            Close Drawer
          </button>
        </div>
      </div>
    </div>
  );
}
