"use client";

import { useState, useEffect, useMemo, useId } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  BadgeCheck,
  BookmarkCheck,
  BookOpen,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Filter,
  HeartPulse,
  Info,
  PenLine,
  Printer,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Users,
} from "lucide-react";
import type {
  ChecklistServiceKey,
  ServiceChecklistConfig,
} from "@/lib/checklistData";
import { generateChecklistPdfBlob } from "@/lib/pdfChecklist";

interface DocumentChecklistGeneratorProps {
  checklists: ServiceChecklistConfig[];
  initialService?: string;
}

const STORAGE_KEY = "esm_helpline_doc_checklist_v1";

const serviceIcons: Record<ChecklistServiceKey, typeof BadgeCheck> = {
  "sparsh-ppo-guidance": FileText,
  "life-certificate": BadgeCheck,
  "death-report": FileText,
  "family-pension": Users,
  "nok-dob-correction": PenLine,
  "echs-card": HeartPulse,
  "other-welfare": Award,
};

export function DocumentChecklistGenerator({
  checklists,
  initialService,
}: DocumentChecklistGeneratorProps) {
  const progressId = useId();

  // Resolve initial service key safely
  const resolvedInitialKey = useMemo<ChecklistServiceKey>(() => {
    const match = checklists.find(
      (c) =>
        c.key === initialService ||
        (initialService === "initiate-family-pension" && c.key === "family-pension") ||
        (initialService === "name-dob-correction-nok" && c.key === "nok-dob-correction")
    );
    return match ? match.key : checklists[0]?.key || "life-certificate";
  }, [checklists, initialService]);

  const [selectedKey, setSelectedKey] = useState<ChecklistServiceKey>(resolvedInitialKey);
  const [checkedMap, setCheckedMap] = useState<Record<string, Record<string, boolean>>>({});
  const [filterMode, setFilterMode] = useState<"all" | "mandatory" | "conditional">("all");
  const [statusMessage, setStatusMessage] = useState<string>("");
  const [saveNotice, setSaveNotice] = useState<{ type: "success" | "auth" | "error"; text: string } | null>(null);
  const [savingToProfile, setSavingToProfile] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Load saved ticks client-side after mount so SSR and initial render match cleanly
  useEffect(() => {
    setHydrated(true);
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          setCheckedMap(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  // Persist checked state whenever modified after hydration
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(checkedMap));
    } catch {
      // ignore storage errors
    }
  }, [checkedMap, hydrated]);

  const activeChecklist = useMemo(
    () => checklists.find((c) => c.key === selectedKey) || checklists[0],
    [checklists, selectedKey]
  );

  const activeChecked = useMemo(
    () => checkedMap[activeChecklist.key] || {},
    [checkedMap, activeChecklist.key]
  );

  // Statistics
  const stats = useMemo(() => {
    const docs = activeChecklist.documents;
    const total = docs.length;
    const completed = docs.filter((d) => activeChecked[d.id]).length;
    const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    const mandatoryDocs = docs.filter((d) => d.requirement === "mandatory");
    const mandatoryCompleted = mandatoryDocs.filter((d) => activeChecked[d.id]).length;

    const conditionalDocs = docs.filter((d) => d.requirement === "conditional");
    const conditionalCompleted = conditionalDocs.filter((d) => activeChecked[d.id]).length;

    return {
      total,
      completed,
      percentage,
      mandatoryTotal: mandatoryDocs.length,
      mandatoryCompleted,
      conditionalTotal: conditionalDocs.length,
      conditionalCompleted,
    };
  }, [activeChecklist, activeChecked]);

  const visibleDocuments = useMemo(() => {
    return activeChecklist.documents.filter((doc) =>
      filterMode === "all" ? true : doc.requirement === filterMode
    );
  }, [activeChecklist, filterMode]);

  const toggleDocument = (docId: string, docName: string) => {
    const currentVal = !!activeChecked[docId];
    const nextVal = !currentVal;
    setCheckedMap((prev) => ({
      ...prev,
      [activeChecklist.key]: {
        ...(prev[activeChecklist.key] || {}),
        [docId]: nextVal,
      },
    }));
    setStatusMessage(
      `${docName} marked as ${nextVal ? "available" : "not yet ready"}.`
    );
  };

  const handleRestartChecklist = () => {
    setCheckedMap((prev) => ({
      ...prev,
      [activeChecklist.key]: {},
    }));
    setFilterMode("all");
    setStatusMessage(`Checklist restarted for ${activeChecklist.shortTitle}. Completion is 0%.`);
  };

  const handleDownloadPdf = () => {
    const blob = generateChecklistPdfBlob(activeChecklist, activeChecked, filterMode);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `esm-helpline-${activeChecklist.key}-checklist.pdf`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    setStatusMessage(`Downloaded PDF checklist for ${activeChecklist.shortTitle}.`);
  };

  const handlePrint = () => {
    setStatusMessage(`Opening print dialog for ${activeChecklist.shortTitle} checklist.`);
    window.print();
  };

  const handleSaveToProfile = async () => {
    setSavingToProfile(true);
    setSaveNotice(null);
    try {
      const res = await fetch("/api/profile/checklists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          serviceKey: activeChecklist.key,
          title: activeChecklist.title,
          officialAuthority: activeChecklist.officialAuthority,
          officialPortalUrl: activeChecklist.officialPortalUrl,
          checkedIds: activeChecked,
          completedCount: stats.completed,
          totalCount: stats.total,
        }),
      });
      const data = await res.json();
      if (res.status === 401) {
        setSaveNotice({
          type: "auth",
          text: "Sign in to save this checklist directly to your Profile.",
        });
        return;
      }
      if (!res.ok || !data.success) {
        setSaveNotice({
          type: "error",
          text: data.error || "Could not save checklist right now.",
        });
        return;
      }
      setSaveNotice({
        type: "success",
        text: "Saved to your Profile under Saved Checklists.",
      });
      setStatusMessage(`Saved ${activeChecklist.shortTitle} checklist to your profile.`);
    } catch {
      setSaveNotice({ type: "error", text: "Network error saving checklist." });
    } finally {
      setSavingToProfile(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Polite Live Region for screen reader feedback */}
      <div role="status" aria-live="polite" className="sr-only">
        {statusMessage}
      </div>

      {/* 1. SERVICE SELECTOR SECTION (Clean Open Page Content) */}
      <section
        aria-labelledby="select-service-heading"
        className="no-print border-b border-[#D8DFD2] pb-10"
      >
        <div className="flex flex-col gap-2 border-b border-[#E5E9E1] pb-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#7A5D1E]">
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              Step 1: Select Welfare Service
            </span>
            <h2
              id="select-service-heading"
              className="mt-1.5 font-heading text-2xl font-bold text-[#183D2B] sm:text-3xl"
            >
              Generate Your Document Preparation Checklist
            </h2>
          </div>
          <span className="text-xs font-semibold text-[#4B574E]">
            No document upload required &bull; Preparation guide only
          </span>
        </div>

        {/* 6 Service Selection Tabs */}
        <div
          role="radiogroup"
          aria-labelledby="select-service-heading"
          className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
        >
          {checklists.map((item) => {
            const active = item.key === activeChecklist.key;
            const Icon = serviceIcons[item.key] || FileText;
            const itemCheckedCount = item.documents.filter(
              (d) => (checkedMap[item.key] || {})[d.id]
            ).length;

            return (
              <button
                key={item.key}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => {
                  setSelectedKey(item.key);
                  setFilterMode("all");
                  setStatusMessage(`Selected ${item.title} checklist.`);
                }}
                className={`flex min-h-[74px] items-start gap-3 rounded-2xl border-2 p-4 text-left transition-all ${
                  active
                    ? "border-brand-900 bg-brand-900 text-white shadow-sm"
                    : "border-brand-200 bg-brand-50/40 text-brand-950 hover:border-brass-500 hover:bg-white"
                }`}
              >
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                    active ? "bg-brass-500 text-brand-950" : "bg-brand-100 text-brand-800"
                  }`}
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block font-serif text-sm font-bold leading-snug sm:text-base">
                    {item.shortTitle}
                  </span>
                  <span
                    className={`mt-1 block text-xs ${
                      active ? "text-white/80" : "text-muted"
                    }`}
                  >
                    {item.documents.length} items &bull;{" "}
                    {itemCheckedCount > 0 ? `${itemCheckedCount} marked ready` : "Not started"}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. ACTIVE CHECKLIST CONTENT (Clean Editorial Flow, No Boxed Cards) */}
      <section
        aria-labelledby="active-checklist-heading"
        className="print-container space-y-6"
      >
        {/* Checklist Header & Official Authority Info */}
        <div className="border-b border-[#D8DFD2] pb-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#183D2B]">
              <ShieldCheck className="h-4 w-4 text-[#183D2B]" aria-hidden="true" />
              Official source links &bull; Checklist updated {activeChecklist.lastUpdatedDate}
            </span>

            <a
              href={activeChecklist.officialPortalUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="no-print inline-flex items-center gap-1.5 text-xs font-bold text-[#7A5D1E] hover:underline"
            >
              <span>{activeChecklist.officialPortalLabel}</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>

          <h2
            id="active-checklist-heading"
            className="mt-3 font-heading text-2xl font-bold text-[#183D2B] sm:text-3xl"
          >
            {activeChecklist.title}
          </h2>

          <p className="mt-2 max-w-4xl text-sm leading-relaxed text-[#4B574E] sm:text-base">
            {activeChecklist.summary}
          </p>

          <p className="mt-2 text-xs font-semibold text-[#183D2B]">
            <strong>Applicable Official Authority:</strong> {activeChecklist.officialAuthority}
          </p>
        </div>

        {/* Completion Progress Bar & Action Toolbar */}
        <div className="grid gap-6 border-b border-[#D8DFD2] pb-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor={progressId}
                className="font-serif text-base font-bold text-brand-950"
              >
                Checklist Completion: {stats.percentage}%
              </label>
              <span className="text-xs font-bold text-brand-800">
                {stats.completed} of {stats.total} documents ready
              </span>
            </div>

            <progress
              id={progressId}
              className="checklist-progress"
              max={100}
              value={stats.percentage}
            />

            <div className="flex flex-wrap gap-x-4 gap-y-1 text-xs text-muted">
              <span>
                <strong>Mandatory:</strong> {stats.mandatoryCompleted}/{stats.mandatoryTotal} ready
              </span>
              <span>
                <strong>Conditional:</strong> {stats.conditionalCompleted}/{stats.conditionalTotal} ready
              </span>
              {stats.percentage === 100 && (
                <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  All listed items marked available!
                </span>
              )}
            </div>
          </div>

          {/* Action Buttons: Print, Download PDF, Restart */}
          <div className="no-print flex flex-wrap items-center gap-2.5 lg:justify-end">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border-2 border-brand-900 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-brand-950 transition-colors hover:bg-brand-50"
            >
              <Printer className="h-4 w-4 text-brand-800" aria-hidden="true" />
              <span>Print Checklist</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              className="btn-glossy min-h-[44px] px-4 py-2 text-xs sm:text-sm font-bold"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              <span>Download PDF</span>
            </button>

            <button
              type="button"
              onClick={handleSaveToProfile}
              disabled={savingToProfile}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#183D2B] bg-[#183D2B] px-4 py-2 text-xs font-bold text-white transition-colors hover:bg-[#10291D] disabled:opacity-60 sm:text-sm"
            >
              <BookmarkCheck className="h-4 w-4 text-[#D5B66A]" aria-hidden="true" />
              <span>{savingToProfile ? "Saving..." : "Save Checklist"}</span>
            </button>

            <button
              type="button"
              onClick={handleRestartChecklist}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-xs font-bold text-stone-700 transition-colors hover:bg-stone-100"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restart</span>
            </button>
          </div>
        </div>

        {saveNotice && (
          <div
            role={saveNotice.type === "error" ? "alert" : "status"}
            className={`no-print mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs sm:text-sm font-medium ${
              saveNotice.type === "success"
                ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                : saveNotice.type === "auth"
                  ? "border-[#D5B66A]/60 bg-[#FAF9F6] text-[#202A24]"
                  : "border-red-200 bg-red-50 text-red-800"
            }`}
          >
            <span>{saveNotice.text}</span>
            {saveNotice.type === "success" && (
              <Link
                href="/profile?tab=checklists"
                className="font-bold text-[#183D2B] underline hover:text-[#7A5D1E]"
              >
                View Saved Checklists &rarr;
              </Link>
            )}
            {saveNotice.type === "auth" && (
              <Link
                href="/login?redirect=/document-checklist"
                className="font-bold text-[#183D2B] underline hover:text-[#7A5D1E]"
              >
                Sign In to Save &rarr;
              </Link>
            )}
          </div>
        )}

        {/* Mandatory Disclaimer Strip */}
        <div className="border-l-4 border-[#C7A34F] bg-[#FAF6EB] px-4 py-3.5 text-xs text-amber-950 sm:text-sm">
          <div className="flex items-start gap-3">
            <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-amber-800" aria-hidden="true" />
            <div className="space-y-1 leading-relaxed">
              <p className="font-bold">
                Important Disclaimer — Requirements May Vary
              </p>
              <p className="text-[#4B3A12]">
                Document requirements may vary based on individual circumstances, rank/branch records, migration status, and the applicable official authority ({activeChecklist.officialAuthority}). Always confirm final requirements on the official portal before submission. <strong>No document upload is requested here</strong> — this tool is solely a personal preparation checklist.
              </p>
            </div>
          </div>
        </div>

        {/* Filter Bar: All / Mandatory / Conditional */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-[#D8DFD2] pb-4 pt-2">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#4B574E]">
            <Filter className="h-4 w-4 text-[#7A5D1E]" aria-hidden="true" />
            <span>Filter Requirements:</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {[
              { id: "all", label: `All Documents (${stats.total})` },
              { id: "mandatory", label: `Mandatory (${stats.mandatoryTotal})` },
              { id: "conditional", label: `Conditional (${stats.conditionalTotal})` },
            ].map((tab) => {
              const active = filterMode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterMode(tab.id as any)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-colors ${
                    active
                      ? "bg-[#183D2B] text-white"
                      : "border border-[#CFD8C9] bg-white text-[#183D2B] hover:border-[#183D2B]"
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Checklist Items List (Clean Page Content Rows) */}
        <ul className="divide-y divide-[#D8DFD2] border-b border-[#D8DFD2]">
          {visibleDocuments.map((doc, idx) => {
            const isChecked = !!activeChecked[doc.id];
            const isMandatory = doc.requirement === "mandatory";
            const inputId = `chk-${activeChecklist.key}-${doc.id}`;

            return (
              <li
                key={doc.id}
                className={`py-5 transition-colors ${
                  isChecked
                    ? "border-l-4 border-l-[#183D2B] bg-[#EEF2EA]/50 pl-4 pr-3"
                    : "pl-1"
                }`}
              >
                <div className="flex items-start gap-3.5 sm:gap-4">
                  {/* Accessible Checkbox (>= 48px clickable area around checkbox) */}
                  <div className="pt-0.5">
                    <label
                      htmlFor={inputId}
                      className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl hover:bg-[#EEF2EA]"
                      title={`Mark "${doc.name}" as available`}
                    >
                      <input
                        id={inputId}
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => toggleDocument(doc.id, doc.name)}
                        className="checklist-checkbox h-6 w-6 cursor-pointer rounded border-2 border-[#183D2B]"
                      />
                    </label>
                  </div>

                  {/* Document Content */}
                  <div className="min-w-0 flex-1 space-y-2.5">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <label
                        htmlFor={inputId}
                        className={`cursor-pointer font-heading text-base font-bold leading-snug sm:text-lg ${
                          isChecked ? "text-[#183D2B]" : "text-[#202A24]"
                        }`}
                      >
                        <span className="mr-1.5 text-sm font-sans font-bold text-[#4B574E]">
                          {idx + 1}.
                        </span>
                        {doc.name}
                      </label>

                      <div className="flex items-center gap-2">
                        {isChecked && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-0.5 text-[11px] font-bold text-emerald-900">
                            <CheckCircle2 className="h-3 w-3 text-emerald-700" aria-hidden="true" />
                            Available
                          </span>
                        )}
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider ${
                            isMandatory
                              ? "border border-rose-200 bg-rose-50 text-rose-900"
                              : "border border-amber-200 bg-amber-50 text-amber-900"
                          }`}
                        >
                          {isMandatory ? (
                            <AlertTriangle className="h-3 w-3 text-rose-700" aria-hidden="true" />
                          ) : (
                            <Info className="h-3 w-3 text-amber-700" aria-hidden="true" />
                          )}
                          {isMandatory ? "Mandatory" : "Conditional"}
                        </span>
                      </div>
                    </div>

                    {/* Description */}
                    <p className="text-sm leading-relaxed text-[#202A24]">
                      {doc.description}
                    </p>

                    {/* Additional Instructions */}
                    <div className="border-l-2 border-[#C7A34F] pl-3.5 text-xs leading-relaxed text-[#4B574E] sm:text-sm">
                      <strong className="text-[#7A5D1E]">Additional Instructions: </strong>
                      <span>{doc.instructions}</span>
                    </div>

                    {/* Official Source Reference */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5 text-xs text-[#4B574E]">
                      <span>
                        <strong>Official Source Reference:</strong> {doc.sourceLabel}
                      </span>
                      <a
                        href={doc.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-bold text-[#183D2B] hover:text-[#7A5D1E] hover:underline"
                      >
                        <span>Verify Official Source</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>

        {/* Bottom Helpful Action Bar */}
        <div className="no-print mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-brand-100 pt-6">
          <div>
            <p className="font-serif text-base font-bold text-brand-950">
              Ready to submit or need help verifying a document?
            </p>
            <p className="text-xs text-muted">
              ESM Network volunteers can clarify discrepancies before you submit to official portals.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            {activeChecklist.relatedServicePath && (
              <Link
                href={activeChecklist.relatedServicePath}
                className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-brand-200 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-brand-900 no-underline hover:bg-brand-50"
              >
                <span>Read Step-by-Step Guide</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            )}

            <Link
              href={`/contact?scheme=${encodeURIComponent(activeChecklist.title)}`}
              className="btn-glossy min-h-[44px] px-5 py-2 text-xs sm:text-sm font-bold"
            >
              <span>Request Assistance</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
