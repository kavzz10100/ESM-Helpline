"use client";

import { useState } from "react";
import { Check, CheckSquare, FileText, Info, ShieldCheck, Sparkles } from "lucide-react";
import type { Doc } from "@/lib/services";

export default function ServiceDocumentChecklist({
  documents,
  serviceTitle,
}: {
  documents: Doc[];
  serviceTitle: string;
}) {
  const [checked, setChecked] = useState<Record<string, boolean>>({});

  const toggle = (key: string) => {
    setChecked((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  // Group explicitly into Mandatory official documents and Conditional / Case-dependent documents
  const mandatoryDocs = documents.filter(
    (d) => d.requirement === "mandatory" || (d.category === "authority" && d.requirement !== "conditional")
  );
  const conditionalDocs = documents.filter(
    (d) => d.requirement === "conditional" && d.source === "official"
  );
  const helplineInfo = documents.filter(
    (d) => d.source === "helpline" || d.category === "helpline"
  );

  const totalCount = documents.length;
  const checkedCount = Object.values(checked).filter(Boolean).length;

  return (
    <div className="space-y-8">
      {/* Interactive Progress tracker banner */}
      <div className="flex flex-col gap-3 rounded-2xl border border-brand-200 bg-brand-50/70 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-800 text-white">
            <CheckSquare className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <p className="font-sans text-sm sm:text-base font-bold text-ink">
              Interactive Readiness Checklist
            </p>
            <p className="text-xs sm:text-sm text-muted">
              Tick off documents as you gather them. Separated clearly into Mandatory and Conditional records.
            </p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="font-mono text-sm font-bold text-brand-900">
              {checkedCount} of {totalCount}
            </span>
            <span className="block text-xs text-muted">Gathered</span>
          </div>
          <div className="h-2 w-24 sm:w-32 rounded-full bg-brand-200 overflow-hidden">
            <div
              className="h-full bg-brass-600 transition-all duration-300 rounded-full"
              style={{
                width: `${totalCount > 0 ? (checkedCount / totalCount) * 100 : 0}%`,
              }}
            />
          </div>
        </div>
      </div>

      {/* 1. Mandatory Official Documents */}
      {mandatoryDocs.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-800 text-white text-xs font-bold">
              1
            </span>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-ink">
                Mandatory Official Documents (Required for All Cases)
              </h3>
              <p className="text-xs sm:text-sm text-muted">
                These core records are strictly required by the official authority (PCDA, Record Office, or ECHS) to process any submission.
              </p>
            </div>
          </div>
          <ul className="grid gap-3">
            {mandatoryDocs.map((doc, idx) => {
              const id = `mand-${idx}-${doc.name.replace(/\s+/g, "-")}`;
              const isChecked = Boolean(checked[id]);
              return (
                <li
                  key={id}
                  onClick={() => toggle(id)}
                  className={`group flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-all ${
                    isChecked
                      ? "border-brand-600 bg-brand-50/50 shadow-sm"
                      : "border-brand-100 bg-white hover:border-brand-300 hover:shadow-card"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      isChecked
                        ? "border-brand-700 bg-brand-800 text-white"
                        : "border-brand-300 bg-white group-hover:border-brand-600"
                    }`}
                  >
                    {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-semibold text-base ${
                          isChecked ? "text-brand-900 line-through opacity-85" : "text-ink"
                        }`}
                      >
                        {doc.name}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-red-100 px-2 py-0.5 text-xs font-bold text-red-800">
                        Mandatory
                      </span>
                    </div>
                    {doc.note && (
                      <span className="mt-1 block text-sm leading-relaxed text-muted">
                        {doc.note}
                      </span>
                    )}
                    <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-brand-700 bg-brand-100/60 px-2 py-0.5 rounded">
                      <ShieldCheck className="h-3 w-3" />
                      Statutory requirement
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* 2. Conditional Documents (Case-Dependent) */}
      {conditionalDocs.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-brand-100">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brass-600 text-ink text-xs font-bold">
              2
            </span>
            <div>
              <h3 className="text-lg sm:text-xl font-bold text-ink">
                Conditional Documents (Case-Dependent / Situational)
              </h3>
              <p className="text-xs sm:text-sm text-muted">
                These documents are required only under specific circumstances (e.g. name discrepancies, physical submission, replacement vs new card, or special dependency categories).
              </p>
            </div>
          </div>
          <ul className="grid gap-3">
            {conditionalDocs.map((doc, idx) => {
              const id = `cond-${idx}-${doc.name.replace(/\s+/g, "-")}`;
              const isChecked = Boolean(checked[id]);
              return (
                <li
                  key={id}
                  onClick={() => toggle(id)}
                  className={`group flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-all ${
                    isChecked
                      ? "border-brass-600 bg-brass-50/50 shadow-sm"
                      : "border-brand-100 bg-white hover:border-brass-300 hover:shadow-card"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      isChecked
                        ? "border-brass-600 bg-brass-600 text-ink"
                        : "border-brand-300 bg-white group-hover:border-brass-500"
                    }`}
                  >
                    {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`font-semibold text-base ${
                          isChecked ? "text-brass-900 line-through opacity-85" : "text-ink"
                        }`}
                      >
                        {doc.name}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded bg-amber-100 px-2 py-0.5 text-xs font-bold text-amber-900">
                        Conditional
                      </span>
                    </div>
                    {doc.note && (
                      <span className="mt-1 block text-sm leading-relaxed text-muted">
                        {doc.note}
                      </span>
                    )}
                    <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-brass-700 bg-brass-50 px-2 py-0.5 rounded">
                      <Sparkles className="h-3 w-3" />
                      Applies if applicable to your specific case
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* 3. Information Needed by Helpline */}
      {helplineInfo.length > 0 && (
        <div className="space-y-4 pt-4 border-t border-brand-100">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-brand-600 text-white text-xs font-bold">
              3
            </span>
            <h3 className="text-lg sm:text-xl font-bold text-ink">
              Information Needed by Our Helpline
            </h3>
          </div>
          <p className="text-sm text-muted">
            Details that help our veteran volunteers understand your query and advise you on the correct official channel. No sensitive passwords, PINs, or OTPs needed.
          </p>
          <ul className="grid gap-3">
            {helplineInfo.map((doc, idx) => {
              const id = `help-${idx}-${doc.name.replace(/\s+/g, "-")}`;
              const isChecked = Boolean(checked[id]);
              return (
                <li
                  key={id}
                  onClick={() => toggle(id)}
                  className={`group flex cursor-pointer items-start gap-3.5 rounded-xl border p-4 transition-all ${
                    isChecked
                      ? "border-brand-600 bg-brand-50/50 shadow-sm"
                      : "border-brand-100 bg-white hover:border-brand-300 hover:shadow-card"
                  }`}
                >
                  <div
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded border transition-colors ${
                      isChecked
                        ? "border-brand-700 bg-brand-700 text-white"
                        : "border-brand-300 bg-white group-hover:border-brand-500"
                    }`}
                  >
                    {isChecked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                  </div>
                  <div className="flex-1">
                    <span
                      className={`block font-semibold text-base ${
                        isChecked ? "text-brand-900 line-through opacity-85" : "text-ink"
                      }`}
                    >
                      {doc.name}
                    </span>
                    {doc.note && (
                      <span className="mt-1 block text-sm leading-relaxed text-muted">
                        {doc.note}
                      </span>
                    )}
                    <span className="mt-1.5 inline-flex items-center gap-1 text-xs font-medium text-brand-700 bg-brand-50 px-2 py-0.5 rounded">
                      <FileText className="h-3 w-3" />
                      For helpline guidance
                    </span>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      )}

      {/* Checklist privacy notice */}
      <div className="flex items-start gap-3 rounded-xl border border-brand-100 bg-white p-4 text-xs sm:text-sm text-muted">
        <Info className="h-4 w-4 shrink-0 text-brand-700 mt-0.5" aria-hidden="true" />
        <p>
          <strong>Privacy Notice:</strong> This checklist runs entirely in your local browser for your convenience. Documents and ticked items are not uploaded or saved on our servers. Please keep your original documents secure.
        </p>
      </div>
    </div>
  );
}
