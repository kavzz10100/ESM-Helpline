"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  Archive,
  BellRing,
  CheckCircle2,
  Edit3,
  ExternalLink,
  Eye,
  Plus,
  RotateCcw,
  Save,
  Search,
  Trash2,
  X,
} from "lucide-react";
import {
  UPDATE_CATEGORIES,
  type UpdateCategory,
  type UpdateStatus,
  type WelfareUpdateRecord,
} from "@/lib/updatesData";
import { formatCalendarDate, getTodayIsoDate } from "@/lib/dateUtils";

function getEmptyForm() {
  const today = getTodayIsoDate();
  return {
    id: "",
    title: "",
    slug: "",
    shortDescription: "",
    category: UPDATE_CATEGORIES[0] as UpdateCategory,
    publishedDate: today,
    issuingAuthority: "",
    circularReference: "",
    officialSourceUrl: "",
    pdfUrl: "",
    lastVerifiedDate: today,
    officialCircularText: "",
    esmHelplineSummary: "",
    actionStepsText: "",
    featured: false,
    status: "published" as UpdateStatus,
  };
}

export function UpdatesManager() {
  const [updates, setUpdates] = useState<WelfareUpdateRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<UpdateStatus | "all">("all");
  const [categoryFilter, setCategoryFilter] = useState<string>("all");

  const [isEditing, setIsEditing] = useState(false);
  const [form, setForm] = useState(getEmptyForm);
  const [modalOpen, setModalOpen] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);
  const [formError, setFormError] = useState<string | null>(null);

  const dialogRef = useRef<HTMLDialogElement>(null);

  const loadUpdates = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/updates");
      if (res.ok) {
        const data = await res.json();
        setUpdates(data.updates || []);
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to load welfare updates." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUpdates();
  }, [loadUpdates]);

  // Sync native <dialog> open/close + closedby fallback for Safari
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (modalOpen && !dialog.open) {
      dialog.showModal();
    } else if (!modalOpen && dialog.open) {
      dialog.close();
    }
  }, [modalOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if ("closedBy" in HTMLDialogElement.prototype) return;

    let pressedOutside = false;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", onDown);
    dialog.addEventListener("pointerup", onUp);
    return () => {
      dialog.removeEventListener("pointerdown", onDown);
      dialog.removeEventListener("pointerup", onUp);
    };
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return updates.filter((u) => {
      if (statusFilter !== "all" && u.status !== statusFilter) return false;
      if (categoryFilter !== "all" && u.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        u.title.toLowerCase().includes(q) ||
        u.issuingAuthority.toLowerCase().includes(q) ||
        u.shortDescription.toLowerCase().includes(q)
      );
    });
  }, [updates, searchQuery, statusFilter, categoryFilter]);

  const openCreateModal = () => {
    setIsEditing(false);
    setForm(getEmptyForm());
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (item: WelfareUpdateRecord) => {
    setIsEditing(true);
    setFormError(null);
    setForm({
      id: item.id,
      title: item.title,
      slug: item.slug,
      shortDescription: item.shortDescription,
      category: item.category,
      publishedDate: item.publishedDate,
      issuingAuthority: item.issuingAuthority,
      circularReference: item.circularReference || "",
      officialSourceUrl: item.officialSourceUrl,
      pdfUrl: item.pdfUrl || "",
      lastVerifiedDate: item.lastVerifiedDate,
      officialCircularText: item.officialCircularText,
      esmHelplineSummary: item.esmHelplineSummary,
      actionStepsText: (item.actionSteps || []).join("\n"),
      featured: Boolean(item.featured),
      status: item.status,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);

    const payload = {
      ...(isEditing ? { id: form.id } : {}),
      title: form.title,
      slug: form.slug || undefined,
      shortDescription: form.shortDescription,
      category: form.category,
      publishedDate: form.publishedDate,
      issuingAuthority: form.issuingAuthority,
      circularReference: form.circularReference || undefined,
      officialSourceUrl: form.officialSourceUrl,
      pdfUrl: form.pdfUrl || undefined,
      lastVerifiedDate: form.lastVerifiedDate,
      officialCircularText: form.officialCircularText,
      esmHelplineSummary: form.esmHelplineSummary,
      actionSteps: form.actionStepsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      featured: form.featured,
      status: form.status,
    };

    try {
      const res = await fetch("/api/admin/updates", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Failed to save circular.");
        return;
      }
      setModalOpen(false);
      setStatusMsg({
        type: "success",
        text: isEditing
          ? `Updated "${data.update.title}".`
          : `Created "${data.update.title}".`,
      });
      await loadUpdates();
    } catch {
      setFormError("Network error while saving circular.");
    } finally {
      setSaving(false);
    }
  };

  const handleStatusChange = async (item: WelfareUpdateRecord, nextStatus: UpdateStatus) => {
    try {
      const res = await fetch("/api/admin/updates", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: item.id, status: nextStatus }),
      });
      if (res.ok) {
        setStatusMsg({
          type: "success",
          text: `Marked "${item.title}" as ${nextStatus}.`,
        });
        await loadUpdates();
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to change update status." });
    }
  };

  const handleDelete = async (item: WelfareUpdateRecord) => {
    try {
      const res = await fetch(`/api/admin/updates?id=${encodeURIComponent(item.id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setStatusMsg({ type: "success", text: `Removed "${item.title}".` });
        await loadUpdates();
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to delete update." });
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Toolbar */}
      <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-serif font-bold text-white flex items-center gap-2">
            <BellRing className="h-4 w-4 text-brass-400" aria-hidden="true" />
            <span>Welfare Updates &amp; Official Circulars CMS</span>
          </h2>
          <p className="text-xs text-stone-300">
            Add, edit, publish, and archive verified circulars. Never publish unverified claims;
            always separate issuing authority facts from ESM Helpline summaries.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/updates"
            target="_blank"
            className="px-3 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-xs font-medium text-stone-200 inline-flex items-center gap-1.5"
          >
            <span>View Public /updates</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={openCreateModal}
            className="px-3.5 py-2 rounded-lg bg-brass-500 hover:bg-brass-400 text-stone-950 text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Circular / Update</span>
          </button>
        </div>
      </div>

      {/* Live Status Feedback */}
      {statusMsg && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
            statusMsg.type === "success"
              ? "bg-emerald-950/60 border-emerald-700/60 text-emerald-200"
              : "bg-red-950/60 border-red-700/60 text-red-200"
          }`}
        >
          <span className="flex items-center gap-2">
            {statusMsg.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-400" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-400" aria-hidden="true" />
            )}
            {statusMsg.text}
          </span>
          <button
            type="button"
            onClick={() => setStatusMsg(null)}
            aria-label="Dismiss notification"
            className="text-stone-400 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="admin-upd-search" className="block text-[11px] font-semibold text-stone-400 mb-1">
            Search circulars
          </label>
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="admin-upd-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Title or authority..."
              className="w-full pl-8 pr-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-xs text-stone-100"
            />
          </div>
        </div>

        <div>
          <label htmlFor="admin-upd-cat" className="block text-[11px] font-semibold text-stone-400 mb-1">
            Category
          </label>
          <select
            id="admin-upd-cat"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-xs text-stone-100"
          >
            <option value="all">All Categories</option>
            {UPDATE_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="admin-upd-status" className="block text-[11px] font-semibold text-stone-400 mb-1">
            Publication Status
          </label>
          <select
            id="admin-upd-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as UpdateStatus | "all")}
            className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-xs text-stone-100"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Table */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <caption className="sr-only">Welfare Updates and Official Circulars</caption>
            <thead className="bg-stone-950 text-stone-400 uppercase tracking-wider border-b border-stone-800 text-[11px]">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Title &amp; Authority</th>
                <th scope="col" className="px-4 py-3 font-semibold">Category</th>
                <th scope="col" className="px-4 py-3 font-semibold">Published / Verified</th>
                <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-800/80 text-stone-200">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-stone-400">
                    Loading circulars...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-stone-400">
                    No circulars match your current filters.
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr key={item.id} className="hover:bg-stone-800/50 transition-colors">
                    <td className="px-4 py-3 max-w-md">
                      <p className="font-semibold text-white line-clamp-1">{item.title}</p>
                      <p className="text-[11px] text-stone-400 line-clamp-1">
                        {item.issuingAuthority}
                      </p>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="inline-block px-2 py-0.5 rounded bg-stone-800 border border-stone-700 text-[10px] text-stone-300">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-[11px] text-stone-300">
                      <div>Pub: {formatCalendarDate(item.publishedDate)}</div>
                      <div className="text-emerald-400">
                        Ver: {formatCalendarDate(item.lastVerifiedDate)}
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          item.status === "published"
                            ? "bg-emerald-900/60 text-emerald-300 border border-emerald-700/60"
                            : item.status === "draft"
                            ? "bg-amber-900/60 text-amber-300 border border-amber-700/60"
                            : "bg-stone-800 text-stone-400 border border-stone-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-right">
                      <div className="inline-flex items-center gap-1.5">
                        {item.status === "published" && (
                          <Link
                            href={`/updates/${item.slug}`}
                            target="_blank"
                            aria-label={`Preview ${item.title}`}
                            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 border border-stone-700"
                          >
                            <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                        )}
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          aria-label={`Edit ${item.title}`}
                          className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-brass-300 border border-stone-700"
                        >
                          <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        {item.status !== "published" ? (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(item, "published")}
                            title="Publish update"
                            aria-label={`Publish ${item.title}`}
                            className="p-1.5 rounded-lg bg-emerald-900/50 hover:bg-emerald-800 text-emerald-200 border border-emerald-700/60"
                          >
                            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleStatusChange(item, "archived")}
                            title="Archive update"
                            aria-label={`Archive ${item.title}`}
                            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300 border border-stone-700"
                          >
                            <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => handleDelete(item)}
                          title="Delete update"
                          aria-label={`Delete ${item.title}`}
                          className="p-1.5 rounded-lg bg-stone-800 hover:bg-red-900/60 text-red-300 border border-stone-700"
                        >
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Native Modal Dialog for Add / Edit */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="update-modal-title"
        onClose={() => setModalOpen(false)}
        className="w-[95vw] max-w-3xl rounded-2xl bg-stone-900 text-stone-100 border border-stone-700 p-0 shadow-2xl m-auto"
      >
        <div className="flex items-center justify-between border-b border-stone-800 px-6 py-4">
          <h1 id="update-modal-title" className="text-lg font-serif font-bold text-white">
            {isEditing ? "Edit Welfare Circular / Update" : "Add Verified Welfare Circular"}
          </h1>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            aria-label="Close modal"
            className="p-1.5 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-300"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
          {formError && (
            <div
              role="alert"
              className="rounded-lg bg-red-950/70 border border-red-700 px-3.5 py-2.5 text-red-200"
            >
              {formError}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="upd-title" className="block font-semibold text-stone-300 mb-1">
                Circular / Update Title *
              </label>
              <input
                id="upd-title"
                name="title"
                type="text"
                required
                autoFocus
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div>
              <label htmlFor="upd-category" className="block font-semibold text-stone-300 mb-1">
                Category *
              </label>
              <select
                id="upd-category"
                name="category"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as UpdateCategory })}
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              >
                {UPDATE_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="upd-status" className="block font-semibold text-stone-300 mb-1">
                Status *
              </label>
              <select
                id="upd-status"
                name="status"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as UpdateStatus })}
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div>
              <label htmlFor="upd-authority" className="block font-semibold text-stone-300 mb-1">
                Issuing Authority *
              </label>
              <input
                id="upd-authority"
                name="issuingAuthority"
                type="text"
                required
                value={form.issuingAuthority}
                onChange={(e) => setForm({ ...form, issuingAuthority: e.target.value })}
                placeholder="e.g. PCDA (Pensions) Prayagraj"
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div>
              <label htmlFor="upd-ref" className="block font-semibold text-stone-300 mb-1">
                Circular Reference (Optional)
              </label>
              <input
                id="upd-ref"
                name="circularReference"
                type="text"
                value={form.circularReference}
                onChange={(e) => setForm({ ...form, circularReference: e.target.value })}
                placeholder="e.g. Circular No. / Portal Section"
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div>
              <label htmlFor="upd-pub-date" className="block font-semibold text-stone-300 mb-1">
                Publishing Date *
              </label>
              <input
                id="upd-pub-date"
                name="publishedDate"
                type="date"
                required
                value={form.publishedDate}
                onChange={(e) => setForm({ ...form, publishedDate: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div>
              <label htmlFor="upd-ver-date" className="block font-semibold text-stone-300 mb-1">
                Last Verified Date *
              </label>
              <input
                id="upd-ver-date"
                name="lastVerifiedDate"
                type="date"
                required
                value={form.lastVerifiedDate}
                onChange={(e) => setForm({ ...form, lastVerifiedDate: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div>
              <label htmlFor="upd-source-url" className="block font-semibold text-stone-300 mb-1">
                Official Source URL *
              </label>
              <input
                id="upd-source-url"
                name="officialSourceUrl"
                type="url"
                required
                value={form.officialSourceUrl}
                onChange={(e) => setForm({ ...form, officialSourceUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div>
              <label htmlFor="upd-pdf-url" className="block font-semibold text-stone-300 mb-1">
                Original PDF / Document URL (Optional)
              </label>
              <input
                id="upd-pdf-url"
                name="pdfUrl"
                type="url"
                value={form.pdfUrl}
                onChange={(e) => setForm({ ...form, pdfUrl: e.target.value })}
                placeholder="https://.../circular.pdf"
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="upd-short-desc" className="block font-semibold text-stone-300 mb-1">
                Short Description *
              </label>
              <textarea
                id="upd-short-desc"
                name="shortDescription"
                rows={2}
                required
                value={form.shortDescription}
                onChange={(e) => setForm({ ...form, shortDescription: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="upd-official-text" className="block font-semibold text-stone-300 mb-1">
                Official Authority Provisions (Attributed to Issuing Authority) *
              </label>
              <textarea
                id="upd-official-text"
                name="officialCircularText"
                rows={3}
                required
                value={form.officialCircularText}
                onChange={(e) => setForm({ ...form, officialCircularText: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="upd-esm-summary" className="block font-semibold text-stone-300 mb-1">
                ESM Helpline Summary (Plain-Language Guidance) *
              </label>
              <textarea
                id="upd-esm-summary"
                name="esmHelplineSummary"
                rows={3}
                required
                value={form.esmHelplineSummary}
                onChange={(e) => setForm({ ...form, esmHelplineSummary: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="upd-steps" className="block font-semibold text-stone-300 mb-1">
                Action Steps for Veterans (One per line, optional)
              </label>
              <textarea
                id="upd-steps"
                name="actionSteps"
                rows={3}
                value={form.actionStepsText}
                onChange={(e) => setForm({ ...form, actionStepsText: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-stone-950 border border-stone-700 text-stone-100"
              />
            </div>

            <div className="sm:col-span-2 flex items-center gap-2 pt-1">
              <input
                id="upd-featured"
                name="featured"
                type="checkbox"
                checked={form.featured}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
                className="h-4 w-4 accent-amber-500"
              />
              <label htmlFor="upd-featured" className="text-stone-200 font-medium">
                Highlight in Latest Updates
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-stone-800 pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-stone-200 font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-brass-500 hover:bg-brass-400 text-stone-950 font-bold inline-flex items-center gap-1.5 disabled:opacity-60"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? "Saving..." : isEditing ? "Save Changes" : "Publish Circular"}</span>
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
