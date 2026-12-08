"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  Filter,
  GraduationCap,
  Info,
  MapPin,
  RotateCcw,
  Search,
  ShieldCheck,
} from "lucide-react";
import {
  EXPERIENCE_BUCKETS,
  getJobCategoryGroups,
  isJobExpired,
  JOB_CATEGORY_GROUPS,
  QUALIFICATION_BUCKETS,
  type ExperienceBucket,
  type JobCategoryGroup,
  type QualificationBucket,
  type VeteranJobRecord,
} from "@/lib/jobsData";
import {
  diffDaysBetweenIsoDates,
  formatCalendarDate,
  getTodayIsoDate,
} from "@/lib/dateUtils";
import { indianStatesAndUTs } from "@/lib/statesData";
import ShareButton from "@/components/ShareButton";

interface VeteranJobsPortalProps {
  initialJobs: VeteranJobRecord[];
}

type DeadlineFilter =
  | "active"
  | "closing-30"
  | "ongoing"
  | "all"
  | "expired";

export default function VeteranJobsPortal({
  initialJobs,
}: VeteranJobsPortalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<JobCategoryGroup | "All">("All");
  const [selectedState, setSelectedState] = useState<string>("All");
  const [selectedQualification, setSelectedQualification] = useState<
    QualificationBucket | "All"
  >("All");
  const [selectedExperience, setSelectedExperience] = useState<
    ExperienceBucket | "All"
  >("All");
  const [deadlineFilter, setDeadlineFilter] = useState<DeadlineFilter>("active");

  const todayIso = useMemo(() => getTodayIsoDate(), []);

  // Build state options: "All India" + any custom state from listings + all 36 States/UTs
  const stateOptions = useMemo(() => {
    const set = new Set<string>(["All India", ...indianStatesAndUTs]);
    for (const j of initialJobs) {
      if (j.state) set.add(j.state);
    }
    return Array.from(set);
  }, [initialJobs]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialJobs.length };
    for (const cat of JOB_CATEGORY_GROUPS) {
      counts[cat] = initialJobs.filter((j) => getJobCategoryGroups(j.category).includes(cat)).length;
    }
    return counts;
  }, [initialJobs]);

  const activeCount = useMemo(
    () => initialJobs.filter((j) => !isJobExpired(j)).length,
    [initialJobs]
  );
  const expiredCount = initialJobs.length - activeCount;

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    return initialJobs.filter((job) => {
      const expired = isJobExpired(job);

      if (selectedCategory !== "All" && !getJobCategoryGroups(job.category).includes(selectedCategory)) {
        return false;
      }
      if (selectedState !== "All") {
        // When filtering a specific state, show exact state matches or Pan-India ("All India") if user selects All India
        if (selectedState === "All India") {
          if (job.state !== "All India") return false;
        } else if (job.state !== selectedState && job.state !== "All India") {
          return false;
        }
      }
      if (
        selectedQualification !== "All" &&
        job.qualificationBucket !== selectedQualification
      ) {
        return false;
      }
      if (
        selectedExperience !== "All" &&
        job.experienceBucket !== selectedExperience
      ) {
        return false;
      }

      if (deadlineFilter === "active" && expired) return false;
      if (deadlineFilter === "expired" && !expired) return false;
      if (deadlineFilter === "ongoing" && (expired || job.lastDateToApply !== null)) {
        return false;
      }
      if (deadlineFilter === "closing-30") {
        if (expired || !job.lastDateToApply) return false;
        const diff = diffDaysBetweenIsoDates(todayIso, job.lastDateToApply);
        if (diff === null || diff < 0 || diff > 30) return false;
      }

      if (!q) return true;

      return (
        job.jobTitle.toLowerCase().includes(q) ||
        job.organization.toLowerCase().includes(q) ||
        job.location.toLowerCase().includes(q) ||
        job.qualification.toLowerCase().includes(q) ||
        job.eligibilityConditions.toLowerCase().includes(q) ||
        job.category.toLowerCase().includes(q) ||
        job.jobType.toLowerCase().includes(q)
      );
    });
  }, [
    initialJobs,
    searchQuery,
    selectedCategory,
    selectedState,
    selectedQualification,
    selectedExperience,
    deadlineFilter,
    todayIso,
  ]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    selectedState !== "All" ||
    selectedQualification !== "All" ||
    selectedExperience !== "All" ||
    deadlineFilter !== "active";

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSelectedState("All");
    setSelectedQualification("All");
    setSelectedExperience("All");
    setDeadlineFilter("active");
  };

  return (
    <div className="space-y-10">
      {/* Verification & Integrity Notice */}
      <aside
        role="note"
        className="flex gap-4 rounded-2xl border border-brand-200 bg-brand-50/90 p-5 sm:p-6"
      >
        <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-brand-800" aria-hidden="true" />
        <div className="space-y-1.5 text-sm leading-relaxed text-ink sm:text-base">
          <p className="font-bold text-brand-900">
            Official-source-linked Employment &amp; Resettlement Information
          </p>
          <p>
            This directory combines job notices with standing recruitment channels, policy references,
            and training information. Review eligibility, location, and deadlines on the linked official
            application source before acting.{" "}
            <strong className="font-semibold">
              Never pay placement fees or bribes.
            </strong>{" "}
            Expired opportunities are clearly marked and kept only for reference.
          </p>
        </div>
      </aside>

      {/* Summary Strip */}
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-card">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">
            Current Records Without a Closed Deadline
          </p>
          <p className="mt-1 font-serif text-3xl font-bold text-brand-800">
            {activeCount}
          </p>
        </div>
        <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-card">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">
            Job &amp; Resettlement Categories
          </p>
          <p className="mt-1 font-serif text-3xl font-bold text-brass-700">
            {JOB_CATEGORY_GROUPS.length}
          </p>
        </div>
        <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-card">
          <p className="text-xs font-bold uppercase tracking-wider text-muted">
            Archived / Expired Records
          </p>
          <p className="mt-1 font-serif text-3xl font-bold text-alert-700">
            {expiredCount}
          </p>
        </div>
      </div>

      {/* Multi-Facet Search & Filter Box */}
      <div className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-xl sm:text-2xl">
              Search Opportunities, Reservations &amp; Training
            </h2>
            <p className="mt-1 text-sm text-muted">
              Filter by state, qualification, experience, job category, and application deadline
            </p>
          </div>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-xs font-semibold text-brand-800 hover:bg-brand-100"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        <search className="mt-6 space-y-5">
          <form
            onSubmit={(e) => e.preventDefault()}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-12"
          >
            {/* Keyword Search */}
            <div className="sm:col-span-2 lg:col-span-4">
              <label htmlFor="jobs-search" className="label">
                Search job title, organization, or keyword
              </label>
              <div className="relative">
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                  aria-hidden="true"
                />
                <input
                  id="jobs-search"
                  name="q"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="e.g. DGR, security, SSC, reservation, skill..."
                  className="input pl-10"
                />
              </div>
            </div>

            {/* State Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="jobs-state" className="label">
                State / Coverage
              </label>
              <select
                id="jobs-state"
                name="state"
                value={selectedState}
                onChange={(e) => setSelectedState(e.target.value)}
                className="input"
              >
                <option value="All">All States &amp; Pan-India</option>
                {stateOptions.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </div>

            {/* Qualification Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="jobs-qualification" className="label">
                Qualification
              </label>
              <select
                id="jobs-qualification"
                name="qualification"
                value={selectedQualification}
                onChange={(e) =>
                  setSelectedQualification(e.target.value as QualificationBucket | "All")
                }
                className="input"
              >
                <option value="All">All Qualifications</option>
                {QUALIFICATION_BUCKETS.map((q) => (
                  <option key={q} value={q}>
                    {q}
                  </option>
                ))}
              </select>
            </div>

            {/* Experience Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="jobs-experience" className="label">
                Experience
              </label>
              <select
                id="jobs-experience"
                name="experience"
                value={selectedExperience}
                onChange={(e) =>
                  setSelectedExperience(e.target.value as ExperienceBucket | "All")
                }
                className="input"
              >
                <option value="All">All Experience Levels</option>
                {EXPERIENCE_BUCKETS.map((exp) => (
                  <option key={exp} value={exp}>
                    {exp}
                  </option>
                ))}
              </select>
            </div>

            {/* Application Deadline Filter */}
            <div className="lg:col-span-2">
              <label htmlFor="jobs-deadline" className="label">
                Application Deadline
              </label>
              <select
                id="jobs-deadline"
                name="deadline"
                value={deadlineFilter}
                onChange={(e) => setDeadlineFilter(e.target.value as DeadlineFilter)}
                className="input"
              >
                <option value="all">All Current &amp; Archived</option>
                <option value="active">Active &amp; Open Only</option>
                <option value="closing-30">Closing Within 30 Days</option>
                <option value="ongoing">Ongoing / Rolling</option>
                <option value="expired">Archived / Expired Only</option>
              </select>
            </div>
          </form>

          {/* Job Category Filter Chips */}
          <fieldset className="border-t border-brand-100 pt-4">
            <legend className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
              <Filter className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Job &amp; Resettlement Category</span>
            </legend>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setSelectedCategory("All")}
                aria-pressed={selectedCategory === "All"}
                className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  selectedCategory === "All"
                    ? "bg-brand-800 text-white shadow-sm"
                    : "border border-brand-200 bg-paper text-ink hover:bg-brand-50"
                }`}
              >
                All Categories ({categoryCounts.All})
              </button>
              {JOB_CATEGORY_GROUPS.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    aria-pressed={active}
                    className={`min-h-[38px] rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-brand-800 text-white shadow-sm"
                        : "border border-brand-200 bg-paper text-ink hover:bg-brand-50"
                    }`}
                  >
                    {cat} ({categoryCounts[cat] ?? 0})
                  </button>
                );
              })}
            </div>
          </fieldset>
        </search>
      </div>

      {/* Live Result Summary */}
      <div
        aria-live="polite"
        className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted"
      >
        <p>
          Showing <strong className="text-ink">{filteredJobs.length}</strong>{" "}
          {filteredJobs.length === 1 ? "opportunity" : "opportunities"}
          {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
        </p>
      </div>

      {/* Job Cards List */}
      {filteredJobs.length === 0 ? (
        <div className="rounded-3xl border border-brand-100 bg-white p-10 text-center shadow-card">
          <Info className="mx-auto h-10 w-10 text-brand-600" aria-hidden="true" />
          <h3 className="mt-3 text-lg font-bold text-ink">
            No matching veteran opportunities found
          </h3>
          <p className="mx-auto mt-1 max-w-md text-sm text-muted">
            Broaden your state, qualification, experience, or deadline filters to view all
            published resettlement opportunities.
          </p>
          <button
            type="button"
            onClick={handleReset}
            className="btn-glossy mt-5 text-sm"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid gap-6">
          {filteredJobs.map((job) => {
            const expired = isJobExpired(job);
            const daysRemaining =
              !expired && job.lastDateToApply
                ? diffDaysBetweenIsoDates(todayIso, job.lastDateToApply)
                : null;

            return (
              <article
                key={job.id}
                className={`rounded-2xl border p-6 shadow-card transition-all sm:p-7 ${
                  expired
                    ? "border-alert-700/35 bg-alert-50/40"
                    : "border-brand-100 bg-white hover:border-brand-200 hover:shadow-lift"
                }`}
              >
                <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
                  <div className="flex-1 space-y-3">
                    {/* Badges Row */}
                    <div className="flex flex-wrap items-center gap-2">
                      {getJobCategoryGroups(job.category).map((category) => (
                        <span className="chip text-xs" key={category}>{category}</span>
                      ))}
                      <span className="inline-flex items-center gap-1 rounded-full bg-brass-50 px-3 py-1 text-xs font-semibold text-brass-700 border border-brass-100">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        {job.jobType}
                      </span>
                      {expired ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-alert-700 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                          <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                          Archived — deadline passed
                        </span>
                      ) : daysRemaining !== null && daysRemaining <= 14 ? (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900 border border-amber-300">
                          <CalendarClock className="h-3.5 w-3.5" aria-hidden="true" />
                          Closes in {daysRemaining} {daysRemaining === 1 ? "day" : "days"}
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200">
                          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                          {job.lastDateToApply ? "Deadline not passed" : "Check current cycle"}
                        </span>
                      )}
                    </div>

                    {/* Title & Organization */}
                    <div>
                      <h3 className="text-xl font-bold leading-snug text-ink sm:text-2xl">
                        <Link
                          href={`/veteran-jobs/${job.slug}`}
                          className="no-underline hover:text-brand-800 hover:underline"
                        >
                          {job.jobTitle}
                        </Link>
                      </h3>
                      <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-brand-800">
                        <Building2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span>{job.organization}</span>
                      </p>
                    </div>

                    {/* Structured Key Fields Grid */}
                    <dl className="grid gap-3 rounded-xl border border-brand-100 bg-paper/70 p-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
                      <div>
                        <dt className="flex items-center gap-1 font-bold uppercase tracking-wider text-muted">
                          <MapPin className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                          Location
                        </dt>
                        <dd className="mt-1 font-semibold text-ink">{job.location}</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1 font-bold uppercase tracking-wider text-muted">
                          <GraduationCap
                            className="h-3.5 w-3.5 text-brand-700"
                            aria-hidden="true"
                          />
                          Qualification
                        </dt>
                        <dd className="mt-1 font-semibold text-ink">{job.qualification}</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1 font-bold uppercase tracking-wider text-muted">
                          <Award className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
                          Experience
                        </dt>
                        <dd className="mt-1 font-semibold text-ink">{job.experience}</dd>
                      </div>
                      <div>
                        <dt className="flex items-center gap-1 font-bold uppercase tracking-wider text-muted">
                          <CalendarClock
                            className="h-3.5 w-3.5 text-brand-700"
                            aria-hidden="true"
                          />
                          Last Date to Apply
                        </dt>
                        <dd
                          className={`mt-1 font-bold ${
                            expired ? "text-alert-700" : "text-ink"
                          }`}
                        >
                          {job.lastDateToApply
                            ? formatCalendarDate(job.lastDateToApply)
                            : job.deadlineNote || "No individual closing date listed; confirm on the official source"}
                          {expired && " (Closed)"}
                        </dd>
                      </div>
                    </dl>

                    {/* Eligibility Conditions */}
                    <p className="text-sm leading-relaxed text-ink">
                      <strong className="font-semibold text-brand-900">
                        Eligibility Conditions:{" "}
                      </strong>
                      {job.eligibilityConditions}
                    </p>

                    {/* Source & Verification */}
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-muted">
                      <span>
                        <strong className="font-semibold text-ink">Official source:</strong>{" "}
                        <a
                          href={job.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline hover:text-brand-800"
                        >
                          {job.sourceName}
                        </a>
                      </span>
                      <span className="inline-flex items-center gap-1 font-semibold text-emerald-800">
                        <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Source checked: {formatCalendarDate(job.lastVerifiedDate)}
                      </span>
                    </div>
                  </div>

                  {/* Action Column */}
                  <div className="flex shrink-0 flex-row flex-wrap items-center gap-2.5 lg:w-56 lg:flex-col lg:items-stretch">
                    <Link
                      href={`/veteran-jobs/${job.slug}`}
                      className="btn-glossy min-h-[44px] px-4 py-2 text-sm font-bold text-center"
                    >
                      <span>View Job Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>

                    <a
                      href={job.officialApplicationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl border px-4 py-2 text-xs font-bold no-underline transition-colors ${
                        expired
                          ? "border-alert-700/40 bg-white text-alert-700 hover:bg-alert-50"
                          : "border-brand-300 bg-brand-50 text-brand-900 hover:bg-brand-100"
                      }`}
                    >
                      <span>
                        {expired ? "Official Archive / Portal" : "Official Application Link"}
                      </span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>

                    <ShareButton
                      title={job.jobTitle}
                      text={`${job.jobTitle} — ${job.organization}`}
                      path={`/veteran-jobs/${job.slug}`}
                      className="justify-center"
                    />
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
