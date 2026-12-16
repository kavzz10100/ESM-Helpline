"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  FileText,
  HelpCircle,
  Mail,
  MessageCircle,
  Phone,
  RefreshCw,
  Search,
  Shield,
  ShieldAlert,
  ShieldCheck,
  UserCheck,
  XCircle,
} from "lucide-react";
import { site } from "@/lib/site";
import { normaliseMobile, trackSchema } from "@/lib/validation";

interface TimelineStage {
  key: string;
  step: number;
  label: string;
  shortLabel: string;
  description: string;
}

interface TrackedRequest {
  request_id: string;
  service_slug: string;
  service_name: string;
  service_category: string;
  applicant_name: string;
  relationship: string;
  preferred_contact: string;
  status: string;
  status_label: string;
  status_description: string;
  next_action: string;
  current_step: number;
  public_note: string | null;
  assigned_volunteer: string;
  created_at: string;
  updated_at: string;
  timeline_stages: TimelineStage[];
}

export default function TrackForm() {
  const [requestId, setRequestId] = useState("");
  const [mobile, setMobile] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<TrackedRequest | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const idParam = new URLSearchParams(window.location.search).get("id");
    if (idParam) {
      setRequestId(idParam.trim().toUpperCase());
    }
  }, []);

  async function handleTrack(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    setResult(null);

    const parsed = trackSchema.safeParse({
      requestId: requestId.trim().toUpperCase(),
      mobile: mobile.trim(),
    });
    if (!parsed.success) {
      setError("Please enter a valid Request ID and the 10-digit mobile number used when submitting it.");
      setBusy(false);
      return;
    }

    try {
      const res = await fetch("/api/track", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          requestId: parsed.data.requestId,
          mobile: normaliseMobile(parsed.data.mobile),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (res.ok && data.success && data.request) {
        setResult(data.request);
      } else {
        setError(data.error || "No matching request found with those details.");
      }
    } catch {
      setError("Unable to connect to the tracking server. Please check your network and try again.");
    } finally {
      setBusy(false);
    }
  }

  const copyId = () => {
    if (!result) return;
    navigator.clipboard.writeText(result.request_id);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-8">
      {/* Search & Verification Form Card */}
      <div className="rounded-3xl border border-brand-100 bg-white p-6 sm:p-8 shadow-card">
        <div className="max-w-2xl">
          <span className="chip">Secure Status Verification</span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
            Track Your Assistance Request
          </h2>
          <p className="mt-2 text-sm sm:text-base text-muted">
            Enter your 12-character Request ID and the mobile number provided during submission to view live progress.
          </p>
        </div>

        <form onSubmit={handleTrack} className="mt-6 space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label htmlFor="requestId" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                Request ID <span className="text-red-600">*</span>
              </label>
              <input
                id="requestId"
                name="requestId"
                type="text"
                required
                value={requestId}
                onChange={(e) => setRequestId(e.target.value.toUpperCase())}
                placeholder="HLP-7K9M2X4P"
                autoComplete="off"
                className="w-full rounded-xl border border-brand-200 bg-paper px-4 py-3 font-mono text-sm uppercase text-ink placeholder:text-muted focus:border-brand-700 focus:bg-white focus:outline-none"
              />
              <span className="mt-1 block text-xs text-muted">12-character reference starting with HLP-</span>
            </div>

            <div>
              <label htmlFor="mobile" className="block text-xs font-bold uppercase tracking-wider text-ink mb-1.5">
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <input
                id="mobile"
                name="mobile"
                type="tel"
                inputMode="numeric"
                required
                value={mobile}
                onChange={(e) => setMobile(e.target.value)}
                placeholder="e.g. 9840123456"
                className="w-full rounded-xl border border-brand-200 bg-paper px-4 py-3 text-sm text-ink placeholder:text-muted focus:border-brand-700 focus:bg-white focus:outline-none"
              />
              <span className="mt-1 block text-xs text-muted">Verification against applicant record</span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <button
              type="submit"
              disabled={busy}
              className="btn-glossy inline-flex items-center justify-center gap-2 px-8 py-3.5 text-sm sm:text-base font-bold shadow-md disabled:opacity-60"
            >
              {busy ? (
                <>
                  <RefreshCw className="h-4 w-4 animate-spin" />
                  <span>Checking status…</span>
                </>
              ) : (
                <>
                  <Search className="h-4 w-4" />
                  <span>Track Request Status</span>
                </>
              )}
            </button>

            <span className="text-xs text-muted flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-brand-700 shrink-0" />
              <span>Strict privacy — only authorized applicant data is displayed</span>
            </span>
          </div>
        </form>
      </div>

      {/* Error / Empty State */}
      {error && (
        <div
          role="alert"
          className="flex items-start gap-3.5 rounded-2xl border-2 border-red-300 bg-red-50 p-5 text-red-900 shadow-sm"
        >
          <XCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
          <div className="flex-1 text-sm sm:text-base">
            <strong className="block font-bold">Request Lookup Failed</strong>
            <p className="mt-1 text-red-800 leading-relaxed">{error}</p>
            {site.contact.phone ? (
              <p className="mt-2 text-xs text-red-700">
                Need assistance? Call our veteran desk directly at{" "}
                <a href={`tel:${site.contact.phone}`} className="font-semibold underline">
                  {site.contact.phoneDisplay ?? site.contact.phone}
                </a>{" "}
                or message us on WhatsApp.
              </p>
            ) : (
              <p className="mt-2 text-xs text-red-700">
                Need assistance? Send us an inquiry via our{" "}
                <Link href="/contact" className="font-semibold underline">
                  Contact Page
                </Link>
                .
              </p>
            )}
          </div>
        </div>
      )}

      {/* Result Display: Full Comprehensive Request Experience */}
      {result && (
        <div className="space-y-6">
          {/* Top Summary Banner */}
          <div className="rounded-3xl border-2 border-brand-700 bg-white p-6 sm:p-8 shadow-lift">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-brand-100 pb-5">
              <div>
                <span className="rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-900 uppercase tracking-wider">
                  {result.service_category}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-ink sm:text-3xl">
                  {result.service_name}
                </h3>
              </div>

              {/* Request ID badge with one-click copy */}
              <div className="flex items-center gap-2 rounded-2xl border border-brand-200 bg-paper px-4 py-2.5">
                <div>
                  <span className="block text-[10px] uppercase font-bold text-muted">Tracking ID</span>
                  <span className="font-mono text-base font-bold text-ink">{result.request_id}</span>
                </div>
                <button
                  onClick={copyId}
                  className="rounded-lg border border-brand-200 bg-white p-2 text-muted hover:text-brand-800 hover:border-brand-400 transition-colors"
                  title="Copy Request ID"
                  aria-label="Copy Request ID"
                >
                  {copied ? <Check className="h-4 w-4 text-emerald-600" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            {/* Key Metadata Grid */}
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 text-sm">
              <div className="rounded-xl border border-brand-100 bg-paper p-3.5">
                <span className="text-xs text-muted block flex items-center gap-1.5">
                  <UserCheck className="h-3.5 w-3.5 text-brand-700" />
                  Applicant Name
                </span>
                <span className="mt-1 block font-bold text-ink">{result.applicant_name}</span>
                <span className="text-xs text-muted capitalize">Relation: {result.relationship}</span>
              </div>

              <div className="rounded-xl border border-brand-100 bg-paper p-3.5">
                <span className="text-xs text-muted block flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-brand-700" />
                  Submission Date
                </span>
                <span className="mt-1 block font-bold text-ink">
                  {new Date(result.created_at).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <span className="text-xs text-muted">
                  {new Date(result.created_at).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>

              <div className="rounded-xl border border-brand-100 bg-paper p-3.5">
                <span className="text-xs text-muted block flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5 text-brand-700" />
                  Last Updated
                </span>
                <span className="mt-1 block font-bold text-ink">
                  {new Date(result.updated_at).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </span>
                <span className="text-xs text-muted">
                  {new Date(result.updated_at).toLocaleTimeString("en-IN", {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>

              <div className="rounded-xl border border-brand-100 bg-paper p-3.5">
                <span className="text-xs text-muted block flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 text-brand-700" />
                  Volunteer Support
                </span>
                <span className="mt-1 block font-bold text-ink">{result.assigned_volunteer}</span>
                <span className="text-xs text-muted capitalize">Contact: {result.preferred_contact}</span>
              </div>
            </div>

            {/* Current Status Callout */}
            <div className="mt-6 rounded-2xl border-2 border-brass-500/70 bg-brass-50/60 p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brass-800">
                    Current Stage: Stage {result.current_step} of 7
                  </span>
                  <h4 className="text-xl sm:text-2xl font-bold text-ink mt-0.5">
                    {result.status_label}
                  </h4>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-brass-600 px-4 py-1 text-xs font-bold text-ink shrink-0">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Active Progress
                </span>
              </div>

              <p className="mt-3 text-sm sm:text-base text-ink leading-relaxed">
                {result.status_description}
              </p>

              {result.public_note && (
                <div className="mt-4 rounded-xl border border-brass-300 bg-white p-4 text-sm text-ink space-y-1">
                  <strong className="text-brass-900 block font-bold">
                    Official Guidance / Note from Volunteer Desk:
                  </strong>
                  <p className="leading-relaxed text-muted">{result.public_note}</p>
                </div>
              )}

              {/* Next Action Required */}
              <div className="mt-4 pt-4 border-t border-brass-200/80 flex items-start gap-2.5 text-sm text-ink">
                <ArrowRight className="h-4 w-4 text-brass-800 shrink-0 mt-0.5" />
                <p>
                  <strong className="text-brass-900">Next Action Required: </strong>
                  {result.next_action}
                </p>
              </div>
            </div>
          </div>

          {/* Mobile-Friendly Visual 7-Stage Progress Timeline */}
          <div className="rounded-3xl border border-brand-100 bg-white p-6 sm:p-8 shadow-card">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="chip">Progress Roadmap</span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-ink mt-1">
                  7-Stage Assistance Timeline
                </h3>
              </div>
              <span className="text-xs font-semibold text-muted">
                Step {result.current_step} of 7
              </span>
            </div>

            {/* Timeline Steps Container */}
            <ol className="relative border-l-2 border-brand-200 ml-4 sm:ml-6 space-y-8 pb-2">
              {result.timeline_stages.map((st) => {
                const isPassed = st.step < result.current_step;
                const isCurrent = st.step === result.current_step;
                const isUpcoming = st.step > result.current_step;

                return (
                  <li key={st.key} className="relative pl-6 sm:pl-8 group">
                    {/* Step Icon / Circle */}
                    <span
                      className={`absolute -left-[17px] top-0 flex h-8 w-8 items-center justify-center rounded-full border-2 transition-all ${
                        isCurrent
                          ? "border-brass-600 bg-brass-500 text-ink shadow-md ring-4 ring-brass-100"
                          : isPassed
                          ? "border-brand-700 bg-brand-800 text-white"
                          : "border-brand-200 bg-white text-muted"
                      }`}
                      aria-hidden="true"
                    >
                      {isPassed ? (
                        <Check className="h-4 w-4 stroke-[3]" />
                      ) : (
                        <span className="text-xs font-bold font-mono">{st.step}</span>
                      )}
                    </span>

                    {/* Step Content */}
                    <div
                      className={`rounded-2xl border p-4 sm:p-5 transition-all ${
                        isCurrent
                          ? "border-brass-500 bg-brass-50/40 shadow-sm"
                          : isPassed
                          ? "border-brand-100 bg-paper/60"
                          : "border-brand-50 bg-white opacity-70"
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <h4
                          className={`text-base sm:text-lg font-bold ${
                            isCurrent
                              ? "text-brand-900"
                              : isPassed
                              ? "text-ink"
                              : "text-muted"
                          }`}
                        >
                          {st.step}. {st.label}
                        </h4>
                        {isCurrent && (
                          <span className="rounded-full bg-brass-600 px-2.5 py-0.5 text-xs font-bold text-ink">
                            Current Stage
                          </span>
                        )}
                        {isPassed && (
                          <span className="text-xs font-semibold text-brand-800 flex items-center gap-1">
                            <Check className="h-3 w-3" /> Completed
                          </span>
                        )}
                      </div>
                      <p className="mt-1.5 text-xs sm:text-sm text-muted leading-relaxed">
                        {st.description}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Direct Support & Escalation Contact Card */}
          <div className="rounded-3xl border border-brand-100 bg-brand-900 text-white p-6 sm:p-8 shadow-lift">
            <div className="max-w-3xl">
              <span className="inline-block rounded-full bg-brass-500 px-3 py-1 text-xs font-bold uppercase tracking-wider text-black">
                Direct Veteran Support
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-white sm:text-3xl">
                Have Questions About Your Request?
              </h3>
              <p className="mt-2 text-sm sm:text-base text-paper/85 leading-relaxed">
                If your request status has not progressed, or if you need to submit additional documents, reach our volunteer helpline desk directly with your Request ID <strong className="text-brass-300 font-mono">({result.request_id})</strong>.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                {site.contact.phone && (
                  <a
                    href={`tel:${site.contact.phone}`}
                    className="btn-glossy inline-flex items-center gap-2 px-6 py-3 text-sm sm:text-base font-bold shadow-md no-underline"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {site.contact.phoneDisplay ?? site.contact.phone}</span>
                  </a>
                )}

                {site.contact.whatsapp && (
                  <a
                    href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}?text=Hello%20ESM%20Network,%20I%20am%20inquiring%20about%20my%20request%20${result.request_id}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-xl border border-white/30 bg-[#183D2B] px-6 py-3 text-sm sm:text-base font-semibold text-white transition-all hover:bg-[#10291D] no-underline"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-400" />
                    <span>WhatsApp Message</span>
                  </a>
                )}

                <Link
                  href="/contact"
                  className="text-sm font-semibold text-paper/80 underline hover:text-white"
                >
                  Send Enquiry
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
