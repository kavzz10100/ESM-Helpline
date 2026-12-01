"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Building2,
  Calendar,
  CheckCircle2,
  ExternalLink,
  FileDown,
  Filter,
  Info,
  RotateCcw,
  Search,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import {
  UPDATE_CATEGORIES,
  type UpdateCategory,
  type WelfareUpdateRecord,
} from "@/lib/updatesData";
import {
  addDaysToIsoDate,
  compareIsoDates,
  formatCalendarDate,
  getTodayIsoDate,
} from "@/lib/dateUtils";
import ShareButton from "@/components/ShareButton";

interface UpdatesPortalProps {
  initialUpdates: WelfareUpdateRecord[];
}

type DatePreset = "all" | "30d" | "90d" | "this-year" | "custom";

export default function UpdatesPortal({ initialUpdates }: UpdatesPortalProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<UpdateCategory | "All">("All");
  const [datePreset, setDatePreset] = useState<DatePreset>("all");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");

  const todayIso = useMemo(() => getTodayIsoDate(), []);

  // Latest 3 updates for the highlighted Latest Updates section
  const latestUpdates = useMemo(() => initialUpdates.slice(0, 3), [initialUpdates]);

  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { All: initialUpdates.length };
    for (const cat of UPDATE_CATEGORIES) {
      counts[cat] = initialUpdates.filter((u) => u.category === cat).length;
    }
    return counts;
  }, [initialUpdates]);

  const filteredUpdates = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const cut30 = addDaysToIsoDate(todayIso, -30);
    const cut90 = addDaysToIsoDate(todayIso, -90);
    const currentYearStart = `${todayIso.slice(0, 4)}-01-01`;

    return initialUpdates.filter((u) => {
      if (selectedCategory !== "All" && u.category !== selectedCategory) {
        return false;
      }

      if (datePreset === "30d" && compareIsoDates(u.publishedDate, cut30) < 0) {
        return false;
      }
      if (datePreset === "90d" && compareIsoDates(u.publishedDate, cut90) < 0) {
        return false;
      }
      if (
        datePreset === "this-year" &&
        compareIsoDates(u.publishedDate, currentYearStart) < 0
      ) {
        return false;
      }
      if (datePreset === "custom") {
        if (fromDate && compareIsoDates(u.publishedDate, fromDate) < 0) return false;
        if (toDate && compareIsoDates(u.publishedDate, toDate) > 0) return false;
      }

      if (!q) return true;

      return (
        u.title.toLowerCase().includes(q) ||
        u.shortDescription.toLowerCase().includes(q) ||
        u.issuingAuthority.toLowerCase().includes(q) ||
        u.category.toLowerCase().includes(q) ||
        (u.circularReference?.toLowerCase().includes(q) ?? false) ||
        u.esmHelplineSummary.toLowerCase().includes(q)
      );
    });
  }, [initialUpdates, searchQuery, selectedCategory, datePreset, fromDate, toDate, todayIso]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    datePreset !== "all" ||
    fromDate !== "" ||
    toDate !== "";

  const handleReset = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setDatePreset("all");
    setFromDate("");
    setToDate("");
  };

  return (
    <div className="space-y-12">
      {/* Authority vs Summary Distinction Banner */}
      <aside
        role="note"
        className="flex gap-4 rounded-2xl border border-brand-200 bg-brand-50/90 p-5 sm:p-6"
      >
        <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-brand-800" aria-hidden="true" />
        <div className="space-y-1.5 text-sm leading-relaxed text-ink sm:text-base">
          <p className="font-bold text-brand-900">
            Verified Circulars &amp; Clear Source Attribution
          </p>
          <p>
            Every circular listed here is manually verified against official portals (PCDA, SPARSH,
            ECHS, KSB, DGR, and State Sainik Boards) with its{" "}
            <strong className="font-semibold">Issuing Authority</strong>,{" "}
            <strong className="font-semibold">Official Source URL</strong>, and{" "}
            <strong className="font-semibold">Last Verified Date</strong>. Plain-language{" "}
            <em>ESM Helpline Summaries</em> are clearly separated from official authority text.
          </p>
        </div>
      </aside>

      {/* Latest Updates Section */}
      {latestUpdates.length > 0 && (
        <section aria-labelledby="latest-updates-heading" className="space-y-5">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-brass-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-brass-700 border border-brass-100">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Latest Verified Updates</span>
              </div>
              <h2 id="latest-updates-heading" className="mt-2">
                Recent Welfare Notifications &amp; Circulars
              </h2>
            </div>
            <p className="text-sm text-muted">
              Showing the {latestUpdates.length} most recently published official updates
            </p>
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {latestUpdates.map((item) => (
              <article
                key={`latest-${item.id}`}
                className="flex flex-col justify-between rounded-2xl border border-brass-200 bg-white p-6 shadow-card transition-shadow hover:shadow-lift"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-800">
                      <BellRing className="h-3.5 w-3.5 text-brass-600" aria-hidden="true" />
                      {item.category}
                    </span>
                    <span className="text-xs font-medium text-muted">
                      {formatCalendarDate(item.publishedDate)}
                    </span>
                  </div>

                  <h3 className="mt-3 text-lg font-bold leading-snug text-ink">
                    <Link
                      href={`/updates/${item.slug}`}
                      className="no-underline hover:text-brand-800 hover:underline"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted line-clamp-3">
                    {item.shortDescription}
                  </p>
                </div>

                <div className="mt-5 space-y-3 border-t border-brand-100 pt-4">
                  <div className="flex items-start gap-2 text-xs text-ink">
                    <Building2
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-brand-700"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold">Authority:</strong> {item.issuingAuthority}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-800">
                      <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                      Verified {formatCalendarDate(item.lastVerifiedDate)}
                    </span>
                    <Link
                      href={`/updates/${item.slug}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-brand-800 hover:text-brass-700"
                    >
                      <span>Details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Search & Filter Toolbar */}
      <section aria-labelledby="all-circulars-heading" className="space-y-6">
        <div className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 id="all-circulars-heading" className="text-xl sm:text-2xl">
                Search &amp; Filter Official Circulars
              </h2>
              <p className="mt-1 text-sm text-muted">
                Browse {initialUpdates.length} verified welfare circulars across 8 official defence
                welfare categories
              </p>
            </div>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex min-h-[40px] items-center gap-1.5 self-start rounded-xl border border-brand-200 bg-brand-50 px-3.5 py-2 text-xs font-semibold text-brand-800 hover:bg-brand-100"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Reset Filters</span>
              </button>
            )}
          </div>

          <search className="mt-6 space-y-5">
            <form
              onSubmit={(e) => e.preventDefault()}
              className="grid gap-4 lg:grid-cols-12"
            >
              {/* Keyword Search */}
              <div className="lg:col-span-5">
                <label htmlFor="updates-search" className="label">
                  Search circulars or issuing authority
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
                    aria-hidden="true"
                  />
                  <input
                    id="updates-search"
                    name="q"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="e.g. SPARSH DLC, ECHS smart card, PMSS, KSB..."
                    className="input pl-10"
                  />
                </div>
              </div>

              {/* Date Filter Preset */}
              <div className="lg:col-span-3">
                <label htmlFor="updates-date-preset" className="label">
                  Publishing timeframe
                </label>
                <select
                  id="updates-date-preset"
                  name="datePreset"
                  value={datePreset}
                  onChange={(e) => setDatePreset(e.target.value as DatePreset)}
                  className="input"
                >
                  <option value="all">All Publishing Dates</option>
                  <option value="30d">Last 30 Days</option>
                  <option value="90d">Last 90 Days</option>
                  <option value="this-year">Published This Year</option>
                  <option value="custom">Custom Date Range</option>
                </select>
              </div>

              {/* Category Select (mobile/quick select) */}
              <div className="lg:col-span-4">
                <label htmlFor="updates-category-select" className="label">
                  Category
                </label>
                <select
                  id="updates-category-select"
                  name="category"
                  value={selectedCategory}
                  onChange={(e) =>
                    setSelectedCategory(e.target.value as UpdateCategory | "All")
                  }
                  className="input"
                >
                  <option value="All">All Categories ({categoryCounts.All})</option>
                  {UPDATE_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat} ({categoryCounts[cat] ?? 0})
                    </option>
                  ))}
                </select>
              </div>

              {/* Custom Date Range Inputs */}
              {datePreset === "custom" && (
                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-12">
                  <div>
                    <label htmlFor="updates-from-date" className="label">
                      Published from
                    </label>
                    <input
                      id="updates-from-date"
                      name="fromDate"
                      type="date"
                      value={fromDate}
                      onChange={(e) => setFromDate(e.target.value)}
                      className="input"
                    />
                  </div>
                  <div>
                    <label htmlFor="updates-to-date" className="label">
                      Published up to
                    </label>
                    <input
                      id="updates-to-date"
                      name="toDate"
                      type="date"
                      value={toDate}
                      onChange={(e) => setToDate(e.target.value)}
                      className="input"
                    />
                  </div>
                </div>
              )}
            </form>

            {/* Category Filter Chips */}
            <fieldset className="border-t border-brand-100 pt-4">
              <legend className="mb-2.5 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                <Filter className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Filter by Update Category</span>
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
                  All ({categoryCounts.All})
                </button>
                {UPDATE_CATEGORIES.map((cat) => {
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

        {/* Live Result Count */}
        <div
          aria-live="polite"
          className="flex flex-wrap items-center justify-between gap-2 text-sm text-muted"
        >
          <p>
            Showing <strong className="text-ink">{filteredUpdates.length}</strong>{" "}
            {filteredUpdates.length === 1 ? "official update" : "official updates"}
            {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
          </p>
        </div>

        {/* Updates Feed */}
        {filteredUpdates.length === 0 ? (
          <div className="rounded-3xl border border-brand-100 bg-white p-10 text-center shadow-card">
            <Info className="mx-auto h-10 w-10 text-brand-600" aria-hidden="true" />
            <h3 className="mt-3 text-lg font-bold text-ink">
              No matching circulars found
            </h3>
            <p className="mx-auto mt-1 max-w-md text-sm text-muted">
              Try adjusting your search keywords, date range, or category filter to view all
              verified welfare circulars.
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="btn-glossy mt-5 text-sm"
            >
              Show All Welfare Updates
            </button>
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2">
            {filteredUpdates.map((item) => (
              <article
                key={item.id}
                className="flex flex-col justify-between rounded-2xl border border-brand-100 bg-white p-6 shadow-card transition-all hover:border-brand-200 hover:shadow-lift"
              >
                <div className="space-y-4">
                  {/* Top Badges & Publishing Date */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="chip text-xs">{item.category}</span>
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      Published: {formatCalendarDate(item.publishedDate)}
                    </span>
                  </div>

                  {/* Title & Short Description */}
                  <div>
                    <h3 className="text-xl font-bold leading-snug text-ink">
                      <Link
                        href={`/updates/${item.slug}`}
                        className="no-underline hover:text-brand-800 hover:underline"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {item.shortDescription}
                    </p>
                  </div>

                  {/* Official Issuing Authority vs ESM Helpline Summary Distinction */}
                  <div className="space-y-2.5 rounded-xl border border-brand-100 bg-paper p-4 text-xs">
                    <div className="flex items-start gap-2">
                      <Building2
                        className="mt-0.5 h-4 w-4 shrink-0 text-brand-800"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-bold uppercase tracking-wider text-brand-800">
                          Issuing Authority
                        </p>
                        <p className="mt-0.5 text-sm font-semibold text-ink">
                          {item.issuingAuthority}
                        </p>
                        {item.circularReference && (
                          <p className="text-xs text-muted">Ref: {item.circularReference}</p>
                        )}
                      </div>
                    </div>

                    <div className="border-t border-brand-200/70 pt-2.5">
                      <p className="font-bold uppercase tracking-wider text-brass-700">
                        ESM Helpline Summary (Plain-Language Guidance)
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-ink line-clamp-2">
                        {item.esmHelplineSummary}
                      </p>
                    </div>
                  </div>
                </div>

                {/* Metadata Links & Actions */}
                <div className="mt-5 space-y-4 border-t border-brand-100 pt-4">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-800">
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      Last Verified: {formatCalendarDate(item.lastVerifiedDate)}
                    </span>

                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={item.officialSourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 font-semibold text-brand-800 underline hover:text-brass-700"
                      >
                        <span>Official Source</span>
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>

                      {item.pdfUrl && (
                        <a
                          href={item.pdfUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-semibold text-brass-700 underline hover:text-brand-900"
                        >
                          <FileDown className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>PDF / Document</span>
                        </a>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <ShareButton
                      title={item.title}
                      text={`${item.title} — ${item.issuingAuthority}`}
                      path={`/updates/${item.slug}`}
                    />
                    <Link
                      href={`/updates/${item.slug}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-brand-800 px-4 py-2 text-xs font-bold text-white no-underline transition-colors hover:bg-brand-900"
                    >
                      <span>View Full Circular</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
