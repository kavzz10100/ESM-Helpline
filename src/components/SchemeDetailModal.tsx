"use client";

import { useEffect } from "react";
import Link from "next/link";
import {
  X,
  ExternalLink,
  ShieldCheck,
  CheckCircle2,
  AlertTriangle,
  BadgeIndianRupee,
  GraduationCap,
  HeartPulse,
  Users,
  Home,
  Briefcase,
  Calendar,
  Building2,
  MessageCircle,
  Phone,
  ArrowRight,
} from "lucide-react";
import type { UnifiedWelfareScheme, SchemeCategory } from "@/lib/stateWelfareSchemesData";
import { site } from "@/lib/site";

interface SchemeDetailModalProps {
  scheme: UnifiedWelfareScheme | null;
  stateName: string;
  stateSlug: string;
  onClose: () => void;
}

const categoryIcons: Record<SchemeCategory, typeof BadgeIndianRupee> = {
  financial: BadgeIndianRupee,
  education: GraduationCap,
  medical: HeartPulse,
  family: Users,
  housing: Home,
  resettlement: Briefcase,
};

const categoryLabels: Record<SchemeCategory, string> = {
  financial: "Financial Assistance & Grants",
  education: "Education & Scholarships",
  medical: "Medical & Healthcare",
  family: "Marriage & Family Welfare",
  housing: "Housing & Land Allotment",
  resettlement: "Resettlement & Employment Quotas",
};

export default function SchemeDetailModal({
  scheme,
  stateName,
  stateSlug,
  onClose,
}: SchemeDetailModalProps) {
  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    if (scheme) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [scheme, onClose]);

  if (!scheme) return null;

  const CategoryIcon = categoryIcons[scheme.category] || BadgeIndianRupee;
  const isVerified = scheme.status === "Verified";

  const whatsappMessage = encodeURIComponent(
    `Hello ESM Helpline, I need guidance regarding ${scheme.name} for ${stateName}. Please help me with eligibility and application documents.`
  );
  const whatsappNumber = (site.contact.whatsapp ?? "").replace(/\D/g, "");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="scheme-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
    >
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal Dialog Card */}
      <div className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-brand-200 bg-white shadow-2xl">
        {/* Modal Header */}
        <div className="sticky top-0 z-10 flex items-start justify-between border-b border-brand-100 bg-white/95 px-6 py-5 backdrop-blur-md sm:px-8">
          <div className="flex-1 pr-4">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className={`rounded-full px-3 py-1 text-xs font-bold uppercase tracking-wider ${
                  scheme.scope === "Central"
                    ? "bg-stone-100 text-stone-800 border border-stone-200"
                    : "bg-[#FDF6E2] text-[#8C6215] border border-[#EEDDB2]"
                }`}
              >
                {scheme.scope} Government Scheme
              </span>
              <span className="inline-flex items-center gap-1 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-900">
                <CategoryIcon className="h-3.5 w-3.5" aria-hidden="true" />
                {categoryLabels[scheme.category]}
              </span>
            </div>
            <h3
              id="scheme-modal-title"
              className="mt-3 font-serif text-2xl font-bold leading-snug text-brand-950 sm:text-3xl"
            >
              {scheme.name}
            </h3>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-full p-2 text-muted transition-colors hover:bg-brand-50 hover:text-brand-950"
            aria-label="Close scheme details"
          >
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-6 px-6 py-6 sm:px-8">
          {/* Summary */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-wider text-muted">
              Scheme Overview
            </h4>
            <p className="mt-2 text-base leading-relaxed text-ink/90 sm:text-lg">
              {scheme.summary}
            </p>
          </div>

          {/* Benefit or Assistance Amount Box */}
          <div className="rounded-2xl border border-brass-200 bg-brass-50/70 p-5 sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brass-800">
                  Benefit / Assistance Amount
                </span>
                <p className="mt-1.5 font-serif text-xl font-bold text-brand-950 sm:text-2xl">
                  {scheme.amount}
                </p>
                {scheme.note && (
                  <p className="mt-2 text-xs leading-relaxed text-brass-900">
                    {scheme.note}
                  </p>
                )}
              </div>
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-brass-600 text-white shadow-sm">
                <BadgeIndianRupee className="h-6 w-6" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Who Can Apply */}
          <div className="rounded-2xl border border-brand-100 bg-brand-50/40 p-5">
            <h4 className="flex items-center gap-2 text-sm font-bold text-brand-950">
              <Users className="h-4 w-4 text-brass-700" aria-hidden="true" />
              Who Can Apply (Eligible Beneficiaries)
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink/90 sm:text-base">
              {scheme.whoCanApply}
            </p>
          </div>

          {/* Eligibility Requirements */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-950">
              Eligibility Conditions & Criteria
            </h4>
            <ul className="mt-3 space-y-2.5">
              {scheme.eligibility.map((crit, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-ink/90 sm:text-base"
                >
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  <span>{crit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Required Documents */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-950">
              Mandatory Documents Checklist
            </h4>
            <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {scheme.documents.map((doc, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-2 rounded-xl border border-brand-100 bg-brand-50/30 p-3"
                >
                  <span className="font-mono text-xs font-bold text-brass-700">
                    {String(idx + 1).padStart(2, "0")}.
                  </span>
                  <span className="text-xs font-medium text-brand-950 sm:text-sm">
                    {doc}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Application Procedure */}
          <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-xs">
            <h4 className="text-sm font-bold uppercase tracking-wider text-brand-950">
              How to Apply (Procedure)
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-ink/90 sm:text-base">
              {scheme.procedure}
            </p>
          </div>

          {/* Official Verification Details & Outbound Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-brand-100 pt-5 text-xs text-muted">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 font-semibold text-brand-900">
                <Building2 className="h-4 w-4 text-brass-700" aria-hidden="true" />
                <span>Source: {scheme.sourcePublisher}</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="inline-flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Source last reviewed: {scheme.verifiedDate}
                </span>
                <span>&bull;</span>
                <span
                  className={`inline-flex items-center gap-1 font-semibold ${
                    isVerified ? "text-emerald-700" : "text-amber-700"
                  }`}
                >
                  {isVerified ? (
                    <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  ) : (
                    <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  )}
                  {scheme.status}
                </span>
              </div>
            </div>

            <a
              href={scheme.officialUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl border border-brass-600 bg-brass-50 px-4 py-2 text-xs font-bold text-brass-800 transition-colors hover:bg-brass-100"
            >
              <span>Visit Official Government Portal</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          {/* Request Assistance Card */}
          <div className="rounded-2xl bg-brand-900 p-6 text-white shadow-lift">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-brass-400">
                  ESM Helpline Guidance
                </span>
                <h4 className="mt-1 font-serif text-xl font-bold text-white">
                  Need Help Applying for this Scheme?
                </h4>
                <p className="mt-1 text-xs leading-relaxed text-white/80 sm:text-sm">
                  ESM Helpline can provide procedural information. Confirm eligibility and application requirements with the relevant official authority.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-2.5">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-[#25D366] px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#20ba5a]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp Us
                </a>
                <Link
                  href={`/contact?state=${stateSlug}&scheme=${scheme.slug}`}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-brass-600 px-4 py-2 text-xs font-bold text-white shadow-sm transition-colors hover:bg-brass-500"
                >
                  <span>Request Assistance</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
