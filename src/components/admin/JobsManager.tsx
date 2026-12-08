"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  AlertTriangle,
  Archive,
  Briefcase,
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
  EXPERIENCE_BUCKETS,
  isJobExpired,
  JOB_CATEGORIES,
  QUALIFICATION_BUCKETS,
  type ExperienceBucket,
  type JobCategory,
  type JobStatus,
  type QualificationBucket,
  type VeteranJobRecord,
} from "@/lib/jobsData";
import { formatCalendarDate, getTodayIsoDate } from "@/lib/dateUtils";

function getEmptyForm() {
  const today = getTodayIsoDate();
  return {
    id: "",
    jobTitle: "",
    slug: "",
    organization: "",
    location: "",
    state: "All India",
    qualification: "",
    qualificationBucket: QUALIFICATION_BUCKETS[4] as QualificationBucket,
    experience: "",
    experienceBucket: EXPERIENCE_BUCKETS[4] as ExperienceBucket,
    jobType: "",
    category: JOB_CATEGORIES[0] as JobCategory,
    eligibilityConditions: "",
    lastDateToApply: "",
    deadlineNote: "",
    officialApplicationLink: "",
    sourceName: "",
    sourceUrl: "",
    lastVerifiedDate: today,
    overview: "",
    applicationStepsText: "",
    manuallyMarkedExpired: false,
    status: "published" as JobStatus,
  };
}

export function JobsManager() {
  const [jobs, setJobs] = useState<VeteranJobRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<JobStatus | "all">("all");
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

  const loadJobs = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/jobs");
      if (res.ok) {
        const data = await res.json();
        setJobs(data.jobs || []);
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to load veteran job listings." });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadJobs();
  }, [loadJobs]);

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
    return jobs.filter((j) => {
      if (statusFilter !== "all" && j.status !== statusFilter) return false;
      if (categoryFilter !== "all" && j.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        j.jobTitle.toLowerCase().includes(q) ||
        j.organization.toLowerCase().includes(q) ||
        j.location.toLowerCase().includes(q) ||
        j.state.toLowerCase().includes(q)
      );
    });
  }, [jobs, searchQuery, statusFilter, categoryFilter]);

  const openCreateModal = () => {
    setIsEditing(false);
    setForm(getEmptyForm());
    setFormError(null);
    setModalOpen(true);
  };

  const openEditModal = (job: VeteranJobRecord) => {
    setIsEditing(true);
    setFormError(null);
    setForm({
      id: job.id,
      jobTitle: job.jobTitle,
      slug: job.slug,
      organization: job.organization,
      location: job.location,
      state: job.state,
      qualification: job.qualification,
      qualificationBucket: job.qualificationBucket,
      experience: job.experience,
      experienceBucket: job.experienceBucket,
      jobType: job.jobType,
      category: job.category,
      eligibilityConditions: job.eligibilityConditions,
      lastDateToApply: job.lastDateToApply || "",
      deadlineNote: job.deadlineNote || "",
      officialApplicationLink: job.officialApplicationLink,
      sourceName: job.sourceName,
      sourceUrl: job.sourceUrl,
      lastVerifiedDate: job.lastVerifiedDate,
      overview: job.overview,
      applicationStepsText: (job.applicationSteps || []).join("\n"),
      manuallyMarkedExpired: Boolean(job.manuallyMarkedExpired),
      status: job.status,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setFormError(null);

    const payload = {
      ...(isEditing ? { id: form.id } : {}),
      jobTitle: form.jobTitle,
      slug: form.slug || undefined,
      organization: form.organization,
      location: form.location,
      state: form.state,
      qualification: form.qualification,
      qualificationBucket: form.qualificationBucket,
      experience: form.experience,
      experienceBucket: form.experienceBucket,
      jobType: form.jobType,
      category: form.category,
      eligibilityConditions: form.eligibilityConditions,
      lastDateToApply: form.lastDateToApply ? form.lastDateToApply : null,
      deadlineNote: form.deadlineNote || undefined,
      officialApplicationLink: form.officialApplicationLink,
      sourceName: form.sourceName,
      sourceUrl: form.sourceUrl,
      lastVerifiedDate: form.lastVerifiedDate,
      overview: form.overview,
      applicationSteps: form.applicationStepsText
        .split("\n")
        .map((s) => s.trim())
        .filter(Boolean),
      manuallyMarkedExpired: form.manuallyMarkedExpired,
      status: form.status,
    };

    try {
      const res = await fetch("/api/admin/jobs", {
        method: isEditing ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setFormError(data.error || "Failed to save opportunity.");
        return;
      }
      setModalOpen(false);
      setStatusMsg({
        type: "success",
        text: isEditing
          ? `Updated "${data.job.jobTitle}".`
          : `Published "${data.job.jobTitle}".`,
      });
      await loadJobs();
    } catch {
      setFormError("Network error while saving opportunity.");
    } finally {
      setSaving(false);
    }
  };

  const handlePatch = async (
    job: VeteranJobRecord,
    patch: { status?: JobStatus; manuallyMarkedExpired?: boolean },
    msg: string
  ) => {
    try {
      const res = await fetch("/api/admin/jobs", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: job.id, ...patch }),
      });
      if (res.ok) {
        setStatusMsg({ type: "success", text: msg });
        await loadJobs();
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to update opportunity." });
    }
  };

  const handleDelete = async (job: VeteranJobRecord) => {
    if (!window.confirm(`Delete "${job.jobTitle}" from the veteran jobs list?`)) return;
    try {
      const res = await fetch(`/api/admin/jobs?id=${encodeURIComponent(job.id)}`, {
        method: "DELETE",
      });
      if (res.ok) {
        setStatusMsg({ type: "success", text: `Removed "${job.jobTitle}".` });
        await loadJobs();
      }
    } catch {
      setStatusMsg({ type: "error", text: "Failed to remove listing." });
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Toolbar */}
      <div className="p-4 rounded-xl bg-white border border-[#E5E7EB] flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-base font-sans font-bold text-[#202938] flex items-center gap-2">
            <Briefcase className="h-4 w-4 text-[#946A20]" aria-hidden="true" />
            <span>Veteran Employment &amp; Resettlement Portal CMS</span>
          </h2>
          <p className="text-xs text-[#64748B]">
            Publish, update, mark expired, or archive verified official &amp; employer resettlement
            opportunities. Never invent vacancies, salaries, or deadlines.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            href="/veteran-jobs"
            target="_blank"
            className="px-3 py-2 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] border border-[#E5E7EB] text-xs font-medium text-[#202938] inline-flex items-center gap-1.5"
          >
            <span>View Public /veteran-jobs</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={openCreateModal}
            className="px-3.5 py-2 rounded-lg bg-brass-500 hover:bg-brass-400 text-[#202938] text-xs font-bold inline-flex items-center gap-1.5"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Verified Opportunity</span>
          </button>
        </div>
      </div>

      {statusMsg && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
            statusMsg.type === "success"
              ? "bg-emerald-50 border-emerald-200 text-emerald-800"
              : "bg-red-50 border-red-200 text-red-800"
          }`}
        >
          <span className="flex items-center gap-2">
            {statusMsg.type === "success" ? (
              <CheckCircle2 className="h-4 w-4 text-emerald-700" aria-hidden="true" />
            ) : (
              <AlertCircle className="h-4 w-4 text-red-600" aria-hidden="true" />
            )}
            {statusMsg.text}
          </span>
          <button
            type="button"
            onClick={() => setStatusMsg(null)}
            aria-label="Dismiss notification"
            className="text-[#64748B] hover:text-[#202938]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {/* Filter Bar */}
      <div className="p-4 rounded-xl bg-white border border-[#E5E7EB] grid gap-3 sm:grid-cols-3">
        <div>
          <label htmlFor="admin-job-search" className="block text-[11px] font-semibold text-[#64748B] mb-1">
            Search opportunities
          </label>
          <div className="relative">
            <Search className="h-3.5 w-3.5 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" aria-hidden="true" />
            <input
              id="admin-job-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Title, org, state..."
              className="w-full pl-8 pr-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-xs text-[#202938]"
            />
          </div>
        </div>

        <div>
          <label htmlFor="admin-job-cat" className="block text-[11px] font-semibold text-[#64748B] mb-1">
            Category
          </label>
          <select
            id="admin-job-cat"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-xs text-[#202938]"
          >
            <option value="all">All Categories</option>
            {JOB_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="admin-job-status" className="block text-[11px] font-semibold text-[#64748B] mb-1">
            Publication Status
          </label>
          <select
            id="admin-job-status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as JobStatus | "all")}
            className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-xs text-[#202938]"
          >
            <option value="all">All Statuses</option>
            <option value="published">Published</option>
            <option value="draft">Draft</option>
            <option value="archived">Archived</option>
          </select>
        </div>
      </div>

      {/* Jobs Table */}
      <div className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <caption className="sr-only">Veteran Jobs and Resettlement Opportunities</caption>
            <thead className="bg-[#F7F8FA] text-[#64748B] uppercase tracking-wider border-b border-[#E5E7EB] text-[11px]">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold">Job Title &amp; Organization</th>
                <th scope="col" className="px-4 py-3 font-semibold">Category &amp; State</th>
                <th scope="col" className="px-4 py-3 font-semibold">Deadline / Verified</th>
                <th scope="col" className="px-4 py-3 font-semibold">Status</th>
                <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]/80 text-[#202938]">
              {loading ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#64748B]">
                    Loading opportunities...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-4 py-8 text-center text-[#64748B]">
                    No opportunities match your filters.
                  </td>
                </tr>
              ) : (
                filtered.map((job) => {
                  const expired = isJobExpired(job);
                  return (
                    <tr key={job.id} className="hover:bg-[#F7F8FA] transition-colors">
                      <td className="px-4 py-3 max-w-md">
                        <p className="font-semibold text-[#202938] line-clamp-1">{job.jobTitle}</p>
                        <p className="text-[11px] text-[#64748B] line-clamp-1">
                          {job.organization}
                        </p>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap">
                        <div className="text-[11px] font-medium text-[#202938]">{job.category}</div>
                        <div className="text-[10px] text-[#64748B]">{job.state}</div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-[11px]">
                        <div className={expired ? "text-red-600 font-semibold" : "text-[#64748B]"}>
                          {job.lastDateToApply
                            ? formatCalendarDate(job.lastDateToApply)
                            : "Ongoing / Portal"}
                          {expired && " (Expired)"}
                        </div>
                        <div className="text-emerald-700">
                          Ver: {formatCalendarDate(job.lastVerifiedDate)}
                        </div>
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap space-y-1">
                        <span
                          className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                            job.status === "published"
                              ? "bg-emerald-100 text-emerald-700 border border-emerald-200"
                              : job.status === "draft"
                              ? "bg-amber-100 text-amber-700 border border-amber-200"
                              : "bg-[#F7F8FA] text-[#64748B] border border-[#E5E7EB]"
                          }`}
                        >
                          {job.status}
                        </span>
                        {expired && (
                          <div>
                            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold uppercase bg-red-50 text-red-700 border border-red-200">
                              <AlertTriangle className="h-2.5 w-2.5" aria-hidden="true" />
                              Expired
                            </span>
                          </div>
                        )}
                      </td>
                      <td className="px-4 py-3 whitespace-nowrap text-right">
                        <div className="inline-flex items-center gap-1.5">
                          {job.status === "published" && (
                            <Link
                              href={`/veteran-jobs/${job.slug}`}
                              target="_blank"
                              aria-label={`Preview ${job.jobTitle}`}
                              className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#202938] border border-[#E5E7EB]"
                            >
                              <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                            </Link>
                          )}
                          <button
                            type="button"
                            onClick={() => openEditModal(job)}
                            aria-label={`Edit ${job.jobTitle}`}
                            className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#946A20] border border-[#E5E7EB]"
                          >
                            <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              handlePatch(
                                job,
                                { manuallyMarkedExpired: !job.manuallyMarkedExpired },
                                job.manuallyMarkedExpired
                                  ? `Cleared manual expired flag on "${job.jobTitle}".`
                                  : `Marked "${job.jobTitle}" as expired.`
                              )
                            }
                            title={job.manuallyMarkedExpired ? "Mark active" : "Mark expired"}
                            aria-label={
                              job.manuallyMarkedExpired
                                ? `Clear expired flag on ${job.jobTitle}`
                                : `Mark ${job.jobTitle} expired`
                            }
                            className={`p-1.5 rounded-lg border ${
                              job.manuallyMarkedExpired
                                ? "bg-red-50 border-red-200 text-red-700"
                                : "bg-[#F7F8FA] hover:bg-[#E5E7EB] border-[#E5E7EB] text-amber-700"
                            }`}
                          >
                            <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          {job.status !== "published" ? (
                            <button
                              type="button"
                              onClick={() =>
                                handlePatch(
                                  job,
                                  { status: "published" },
                                  `Published "${job.jobTitle}".`
                                )
                              }
                              title="Publish opportunity"
                              aria-label={`Publish ${job.jobTitle}`}
                              className="p-1.5 rounded-lg bg-emerald-100 hover:bg-emerald-200 text-emerald-800 border border-emerald-200"
                            >
                              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                handlePatch(
                                  job,
                                  { status: "archived" },
                                  `Archived "${job.jobTitle}".`
                                )
                              }
                              title="Archive opportunity"
                              aria-label={`Archive ${job.jobTitle}`}
                              className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#64748B] border border-[#E5E7EB]"
                            >
                              <Archive className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          )}
                          <button
                            type="button"
                            onClick={() => handleDelete(job)}
                            title="Delete opportunity"
                            aria-label={`Delete ${job.jobTitle}`}
                            className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-red-100 text-red-700 border border-[#E5E7EB]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Native Modal Dialog for Add / Edit Job */}
      <dialog
        ref={dialogRef}
        {...({ closedby: "any" } as Record<string, string>)}
        aria-labelledby="job-modal-title"
        onClose={() => setModalOpen(false)}
        className="w-[95vw] max-w-3xl rounded-2xl bg-white text-[#202938] border border-[#E5E7EB] p-0 shadow-2xl m-auto"
      >
        <div className="flex items-center justify-between border-b border-[#E5E7EB] px-6 py-4">
          <h1 id="job-modal-title" className="text-lg font-sans font-bold text-[#202938]">
            {isEditing ? "Edit Veteran Opportunity" : "Publish Verified Veteran Opportunity"}
          </h1>
          <button
            type="button"
            onClick={() => setModalOpen(false)}
            aria-label="Close modal"
            className="p-1.5 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#64748B]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto text-xs">
          {formError && (
            <div
              role="alert"
              className="rounded-lg bg-red-50 border border-red-200 px-3.5 py-2.5 text-red-800"
            >
              {formError}
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label htmlFor="job-title-input" className="block font-semibold text-[#64748B] mb-1">
                Job Title / Programme Name *
              </label>
              <input
                id="job-title-input"
                name="jobTitle"
                type="text"
                required
                autoFocus
                value={form.jobTitle}
                onChange={(e) => setForm({ ...form, jobTitle: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-cat-input" className="block font-semibold text-[#64748B] mb-1">
                Job Category *
              </label>
              <select
                id="job-cat-input"
                name="category"
                required
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value as JobCategory })}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              >
                {JOB_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="job-status-input" className="block font-semibold text-[#64748B] mb-1">
                Status *
              </label>
              <select
                id="job-status-input"
                name="status"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value as JobStatus })}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              >
                <option value="published">Published</option>
                <option value="draft">Draft</option>
                <option value="archived">Archived</option>
              </select>
            </div>

            <div>
              <label htmlFor="job-org-input" className="block font-semibold text-[#64748B] mb-1">
                Organization *
              </label>
              <input
                id="job-org-input"
                name="organization"
                type="text"
                required
                value={form.organization}
                onChange={(e) => setForm({ ...form, organization: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-type-input" className="block font-semibold text-[#64748B] mb-1">
                Job Type *
              </label>
              <input
                id="job-type-input"
                name="jobType"
                type="text"
                required
                value={form.jobType}
                onChange={(e) => setForm({ ...form, jobType: e.target.value })}
                placeholder="e.g. Government Recruitment / Contract / Training"
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-location-input" className="block font-semibold text-[#64748B] mb-1">
                Location *
              </label>
              <input
                id="job-location-input"
                name="location"
                type="text"
                required
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. Chennai, Tamil Nadu or Pan-India"
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-state-input" className="block font-semibold text-[#64748B] mb-1">
                State (for Filter) *
              </label>
              <input
                id="job-state-input"
                name="state"
                type="text"
                required
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                placeholder="e.g. All India or Tamil Nadu"
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-qual-input" className="block font-semibold text-[#64748B] mb-1">
                Qualification Details *
              </label>
              <input
                id="job-qual-input"
                name="qualification"
                type="text"
                required
                value={form.qualification}
                onChange={(e) => setForm({ ...form, qualification: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-qual-bucket" className="block font-semibold text-[#64748B] mb-1">
                Qualification Filter Group *
              </label>
              <select
                id="job-qual-bucket"
                name="qualificationBucket"
                value={form.qualificationBucket}
                onChange={(e) =>
                  setForm({
                    ...form,
                    qualificationBucket: e.target.value as QualificationBucket,
                  })
                }
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              >
                {QUALIFICATION_BUCKETS.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="job-exp-input" className="block font-semibold text-[#64748B] mb-1">
                Experience Details *
              </label>
              <input
                id="job-exp-input"
                name="experience"
                type="text"
                required
                value={form.experience}
                onChange={(e) => setForm({ ...form, experience: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-exp-bucket" className="block font-semibold text-[#64748B] mb-1">
                Experience Filter Group *
              </label>
              <select
                id="job-exp-bucket"
                name="experienceBucket"
                value={form.experienceBucket}
                onChange={(e) =>
                  setForm({
                    ...form,
                    experienceBucket: e.target.value as ExperienceBucket,
                  })
                }
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              >
                {EXPERIENCE_BUCKETS.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="job-deadline-input" className="block font-semibold text-[#64748B] mb-1">
                Last Date to Apply (Leave blank if rolling/ongoing)
              </label>
              <input
                id="job-deadline-input"
                name="lastDateToApply"
                type="date"
                value={form.lastDateToApply}
                onChange={(e) => setForm({ ...form, lastDateToApply: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-deadline-note" className="block font-semibold text-[#64748B] mb-1">
                Deadline Note (Optional)
              </label>
              <input
                id="job-deadline-note"
                name="deadlineNote"
                type="text"
                value={form.deadlineNote}
                onChange={(e) => setForm({ ...form, deadlineNote: e.target.value })}
                placeholder="e.g. Rolling registration / Batch-wise"
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-apply-link" className="block font-semibold text-[#64748B] mb-1">
                Official Application Link *
              </label>
              <input
                id="job-apply-link"
                name="officialApplicationLink"
                type="url"
                required
                value={form.officialApplicationLink}
                onChange={(e) =>
                  setForm({ ...form, officialApplicationLink: e.target.value })
                }
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-verified-date" className="block font-semibold text-[#64748B] mb-1">
                Last Verified Date *
              </label>
              <input
                id="job-verified-date"
                name="lastVerifiedDate"
                type="date"
                required
                value={form.lastVerifiedDate}
                onChange={(e) => setForm({ ...form, lastVerifiedDate: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-source-name" className="block font-semibold text-[#64748B] mb-1">
                Official Source Name *
              </label>
              <input
                id="job-source-name"
                name="sourceName"
                type="text"
                required
                value={form.sourceName}
                onChange={(e) => setForm({ ...form, sourceName: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div>
              <label htmlFor="job-source-url" className="block font-semibold text-[#64748B] mb-1">
                Official Source URL *
              </label>
              <input
                id="job-source-url"
                name="sourceUrl"
                type="url"
                required
                value={form.sourceUrl}
                onChange={(e) => setForm({ ...form, sourceUrl: e.target.value })}
                placeholder="https://..."
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="job-eligibility" className="block font-semibold text-[#64748B] mb-1">
                Eligibility Conditions *
              </label>
              <textarea
                id="job-eligibility"
                name="eligibilityConditions"
                rows={3}
                required
                value={form.eligibilityConditions}
                onChange={(e) =>
                  setForm({ ...form, eligibilityConditions: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="job-overview" className="block font-semibold text-[#64748B] mb-1">
                Resettlement Overview &amp; Verified Details *
              </label>
              <textarea
                id="job-overview"
                name="overview"
                rows={3}
                required
                value={form.overview}
                onChange={(e) => setForm({ ...form, overview: e.target.value })}
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="job-steps" className="block font-semibold text-[#64748B] mb-1">
                Application Steps (One per line, optional)
              </label>
              <textarea
                id="job-steps"
                name="applicationSteps"
                rows={3}
                value={form.applicationStepsText}
                onChange={(e) =>
                  setForm({ ...form, applicationStepsText: e.target.value })
                }
                className="w-full px-3 py-2 rounded-lg bg-[#F7F8FA] border border-[#E5E7EB] text-[#202938]"
              />
            </div>

            <div className="sm:col-span-2 flex items-center gap-2 pt-1">
              <input
                id="job-expired-flag"
                name="manuallyMarkedExpired"
                type="checkbox"
                checked={form.manuallyMarkedExpired}
                onChange={(e) =>
                  setForm({ ...form, manuallyMarkedExpired: e.target.checked })
                }
                className="h-4 w-4 accent-red-500"
              />
              <label htmlFor="job-expired-flag" className="text-[#202938] font-medium">
                Explicitly mark as Expired Opportunity (automatically triggered if deadline passes)
              </label>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2 border-t border-[#E5E7EB] pt-4">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="px-4 py-2 rounded-lg bg-[#F7F8FA] hover:bg-[#E5E7EB] text-[#202938] font-semibold"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="px-4 py-2 rounded-lg bg-brass-500 hover:bg-brass-400 text-[#202938] font-bold inline-flex items-center gap-1.5 disabled:opacity-60"
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>{saving ? "Saving..." : isEditing ? "Save Changes" : "Publish Opportunity"}</span>
            </button>
          </div>
        </form>
      </dialog>
    </div>
  );
}
