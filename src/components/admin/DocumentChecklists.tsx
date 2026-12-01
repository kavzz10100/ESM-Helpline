"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import {
  FileCheck2,
  ExternalLink,
  BookOpen,
  Plus,
  Trash2,
  Save,
  RotateCcw,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import type {
  ChecklistDocumentItem,
  ChecklistServiceKey,
  ServiceChecklistConfig,
} from "@/lib/checklistData";

export function DocumentChecklists() {
  const [checklists, setChecklists] = useState<ServiceChecklistConfig[]>([]);
  const [selectedKey, setSelectedKey] = useState<ChecklistServiceKey>("life-certificate");
  const [draft, setDraft] = useState<ServiceChecklistConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: "success" | "error"; text: string } | null>(null);

  const loadChecklists = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/checklists");
      if (res.ok) {
        const data = await res.json();
        const list: ServiceChecklistConfig[] = data.checklists || [];
        setChecklists(list);
        const match = list.find((c) => c.key === selectedKey) || list[0];
        if (match) setDraft(JSON.parse(JSON.stringify(match)));
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to load checklist configurations." });
    } finally {
      setLoading(false);
    }
  }, [selectedKey]);

  useEffect(() => {
    loadChecklists();
  }, [loadChecklists]);

  const handleSelectService = (key: ChecklistServiceKey) => {
    setSelectedKey(key);
    setStatusMsg(null);
    const match = checklists.find((c) => c.key === key);
    if (match) setDraft(JSON.parse(JSON.stringify(match)));
  };

  const handleUpdateDoc = (
    idx: number,
    field: keyof ChecklistDocumentItem,
    value: string
  ) => {
    if (!draft) return;
    const nextDocs = [...draft.documents];
    nextDocs[idx] = { ...nextDocs[idx], [field]: value };
    setDraft({ ...draft, documents: nextDocs });
  };

  const handleAddDoc = () => {
    if (!draft) return;
    const newItem: ChecklistDocumentItem = {
      id: `${draft.key}-${Date.now()}`,
      name: "New Document Requirement",
      description: "Brief explanation of what this document establishes.",
      requirement: "conditional",
      instructions: "Specify when and how the applicant should prepare this record.",
      sourceLabel: draft.officialAuthority,
      sourceUrl: draft.officialPortalUrl,
    };
    setDraft({ ...draft, documents: [...draft.documents, newItem] });
  };

  const handleDeleteDoc = (idx: number) => {
    if (!draft) return;
    setDraft({
      ...draft,
      documents: draft.documents.filter((_, i) => i !== idx),
    });
  };

  const handleSave = async () => {
    if (!draft) return;
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/checklists", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          key: draft.key,
          title: draft.title,
          summary: draft.summary,
          officialAuthority: draft.officialAuthority,
          officialPortalLabel: draft.officialPortalLabel,
          officialPortalUrl: draft.officialPortalUrl,
          documents: draft.documents,
        }),
      });
      const data = await res.json();
      if (res.ok && data.checklist) {
        setStatusMsg({
          type: "success",
          text: `Saved checklist changes for ${draft.shortTitle}. Live /document-checklist page updated.`,
        });
        setChecklists((prev) =>
          prev.map((c) => (c.key === data.checklist.key ? data.checklist : c))
        );
        setDraft(JSON.parse(JSON.stringify(data.checklist)));
      } else {
        setStatusMsg({ type: "error", text: data.error || "Failed to save checklist." });
      }
    } catch {
      setStatusMsg({ type: "error", text: "Network error while saving checklist." });
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!draft) return;
    if (!confirm(`Reset "${draft.shortTitle}" checklist back to verified defaults?`)) {
      return;
    }
    setSaving(true);
    setStatusMsg(null);
    try {
      const res = await fetch("/api/admin/checklists", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reset", key: draft.key }),
      });
      const data = await res.json();
      if (res.ok && data.checklist) {
        setStatusMsg({
          type: "success",
          text: `Reset ${draft.shortTitle} checklist to default verified records.`,
        });
        setChecklists((prev) =>
          prev.map((c) => (c.key === data.checklist.key ? data.checklist : c))
        );
        setDraft(JSON.parse(JSON.stringify(data.checklist)));
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to reset checklist." });
    } finally {
      setSaving(false);
    }
  };

  if (loading && !draft) {
    return (
      <div className="p-8 rounded-xl bg-stone-900 border border-stone-800 text-center text-sm text-stone-400">
        Loading data-driven document checklists...
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="p-5 rounded-xl bg-stone-900 border border-stone-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-serif font-bold text-white flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-brass-400" />
            <span>Dynamic Document Checklist Manager</span>
          </h2>
          <p className="text-xs text-stone-300 mt-0.5">
            Update document requirements, mandatory/conditional flags, instructions, and official source links without editing code.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={selectedKey}
            onChange={(e) => handleSelectService(e.target.value as ChecklistServiceKey)}
            aria-label="Select service checklist to manage"
            className="rounded-lg border border-stone-700 bg-stone-800 py-2 px-3 text-xs font-semibold text-stone-100 focus:border-brass-500 focus:outline-none"
          >
            {checklists.map((c) => (
              <option key={c.key} value={c.key}>
                {c.shortTitle} ({c.documents.length} items)
              </option>
            ))}
          </select>

          <Link
            href={`/document-checklist?service=${selectedKey}`}
            target="_blank"
            className="py-2 px-3 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 text-xs font-semibold flex items-center gap-1.5"
          >
            <span>Preview Live</span>
            <ExternalLink className="h-3.5 w-3.5 text-brass-400" />
          </Link>
        </div>
      </div>

      {/* Feedback Banner */}
      {statusMsg && (
        <div
          className={`flex items-center justify-between rounded-xl p-3.5 text-xs font-semibold border ${
            statusMsg.type === "success"
              ? "bg-emerald-950/70 border-emerald-700 text-emerald-200"
              : "bg-red-950/70 border-red-700 text-red-200"
          }`}
        >
          <span className="flex items-center gap-2">
            {statusMsg.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-400" />
            )}
            {statusMsg.text}
          </span>
          <button
            type="button"
            onClick={() => setStatusMsg(null)}
            className="underline text-xs"
          >
            Dismiss
          </button>
        </div>
      )}

      {draft && (
        <div className="bg-stone-900 border border-stone-800 rounded-xl p-5 sm:p-6 space-y-6">
          {/* Metadata Fields */}
          <div className="grid gap-4 sm:grid-cols-2 border-b border-stone-800 pb-5">
            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">
                Checklist Title
              </label>
              <input
                type="text"
                value={draft.title}
                onChange={(e) => setDraft({ ...draft, title: e.target.value })}
                className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-xs text-white focus:border-brass-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">
                Applicable Official Authority
              </label>
              <input
                type="text"
                value={draft.officialAuthority}
                onChange={(e) => setDraft({ ...draft, officialAuthority: e.target.value })}
                className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-xs text-white focus:border-brass-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">
                Official Portal Label
              </label>
              <input
                type="text"
                value={draft.officialPortalLabel}
                onChange={(e) => setDraft({ ...draft, officialPortalLabel: e.target.value })}
                className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-xs text-white focus:border-brass-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">
                Official Portal URL
              </label>
              <input
                type="url"
                value={draft.officialPortalUrl}
                onChange={(e) => setDraft({ ...draft, officialPortalUrl: e.target.value })}
                className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-xs text-white focus:border-brass-500 focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-[11px] font-bold uppercase text-stone-400 mb-1">
                Summary Description
              </label>
              <textarea
                rows={2}
                value={draft.summary}
                onChange={(e) => setDraft({ ...draft, summary: e.target.value })}
                className="w-full rounded-lg border border-stone-700 bg-stone-800 px-3 py-2 text-xs text-white focus:border-brass-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Document Items Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-brass-400 flex items-center gap-2">
              <FileCheck2 className="h-4 w-4" />
              <span>Checklist Document Items ({draft.documents.length})</span>
            </h3>

            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleAddDoc}
                className="inline-flex items-center gap-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 px-3 py-1.5 text-xs font-bold text-stone-100"
              >
                <Plus className="h-3.5 w-3.5 text-brass-400" />
                <span>Add Document Item</span>
              </button>

              <button
                type="button"
                onClick={handleReset}
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-red-950/60 hover:bg-red-900/60 border border-red-800 px-3 py-1.5 text-xs font-bold text-red-200 disabled:opacity-50"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={handleSave}
                disabled={saving}
                className="inline-flex items-center gap-1.5 rounded-lg bg-brass-600 hover:bg-brass-500 px-4 py-1.5 text-xs font-bold text-stone-950 disabled:opacity-50"
              >
                <Save className="h-3.5 w-3.5" />
                <span>{saving ? "Saving..." : "Save Checklist"}</span>
              </button>
            </div>
          </div>

          {/* Editable Document Rows */}
          <div className="space-y-4">
            {draft.documents.map((doc, idx) => (
              <div
                key={doc.id}
                className="rounded-xl border border-stone-700 bg-stone-800/70 p-4 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-brass-400">
                    Item #{idx + 1}
                  </span>

                  <div className="flex items-center gap-2">
                    <select
                      value={doc.requirement}
                      onChange={(e) => handleUpdateDoc(idx, "requirement", e.target.value)}
                      className="rounded-lg border border-stone-600 bg-stone-900 px-2.5 py-1 text-xs font-bold text-white"
                    >
                      <option value="mandatory">Mandatory</option>
                      <option value="conditional">Conditional</option>
                    </select>

                    <button
                      type="button"
                      onClick={() => handleDeleteDoc(idx)}
                      className="rounded-lg p-1.5 text-red-400 hover:bg-red-950/60"
                      title="Remove document item"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="sm:col-span-2">
                    <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">
                      Required Document Name
                    </label>
                    <input
                      type="text"
                      value={doc.name}
                      onChange={(e) => handleUpdateDoc(idx, "name", e.target.value)}
                      className="w-full rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">
                      Description
                    </label>
                    <textarea
                      rows={2}
                      value={doc.description}
                      onChange={(e) => handleUpdateDoc(idx, "description", e.target.value)}
                      className="w-full rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs text-stone-200"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">
                      Additional Instructions
                    </label>
                    <textarea
                      rows={2}
                      value={doc.instructions}
                      onChange={(e) => handleUpdateDoc(idx, "instructions", e.target.value)}
                      className="w-full rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs text-stone-200"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">
                      Official Source Reference
                    </label>
                    <input
                      type="text"
                      value={doc.sourceLabel}
                      onChange={(e) => handleUpdateDoc(idx, "sourceLabel", e.target.value)}
                      className="w-full rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs text-stone-200"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold uppercase text-stone-400 mb-1">
                      Official Source URL
                    </label>
                    <input
                      type="url"
                      value={doc.sourceUrl}
                      onChange={(e) => handleUpdateDoc(idx, "sourceUrl", e.target.value)}
                      className="w-full rounded-lg border border-stone-700 bg-stone-900 px-3 py-1.5 text-xs text-stone-200"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
