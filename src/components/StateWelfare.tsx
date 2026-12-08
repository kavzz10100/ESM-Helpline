"use client";

import { useEffect, useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { KeyboardEvent } from "react";
import {
  ArrowRight,
  BadgeIndianRupee,
  Briefcase,
  Building2,
  Calendar,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Filter,
  GraduationCap,
  HeartPulse,
  Home,
  Info,
  Landmark,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import {
  centralWelfareSchemes,
  getFullStateProfile,
  type SchemeCategory,
  type SchemeScope,
  type StateWelfareProfile,
  type UnifiedWelfareScheme,
} from "@/lib/stateWelfareSchemesData";
import { indianStatesAndUTs } from "@/lib/statesData";
import { indiaStatePaths } from "@/lib/indiaStatePaths";
import SchemeDetailModal from "@/components/SchemeDetailModal";
import { site } from "@/lib/site";

const categoryMeta: Record<
  SchemeCategory,
  { icon: typeof BadgeIndianRupee; label: string; bg: string; text: string }
> = {
  financial: {
    icon: BadgeIndianRupee,
    label: "Financial Grants",
    bg: "bg-emerald-50 border-emerald-200/60",
    text: "text-emerald-800",
  },
  education: {
    icon: GraduationCap,
    label: "Education & Scholarships",
    bg: "bg-blue-50 border-blue-200/60",
    text: "text-blue-800",
  },
  medical: {
    icon: HeartPulse,
    label: "Medical & Healthcare",
    bg: "bg-rose-50 border-rose-200/60",
    text: "text-rose-800",
  },
  family: {
    icon: Users,
    label: "Marriage & Family",
    bg: "bg-purple-50 border-purple-200/60",
    text: "text-purple-800",
  },
  housing: {
    icon: Home,
    label: "Housing & Land",
    bg: "bg-amber-50 border-amber-200/60",
    text: "text-amber-800",
  },
  resettlement: {
    icon: Briefcase,
    label: "Resettlement & Jobs",
    bg: "bg-stone-100 border-stone-200/60",
    text: "text-stone-800",
  },
};

const mapColors = [
  "#D9E6D4", "#E7D8C8", "#D5E2E8", "#E9E2C9", "#D8DFD0", "#E8D5D5",
  "#D5E4DE", "#E6DCCB", "#D7DCEA", "#E9DDC8", "#DCE6D8", "#E7D8E2",
];

function stateSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

const popularStateSlugs = [
  "tamil-nadu",
  "punjab",
  "rajasthan",
  "haryana",
  "karnataka",
  "maharashtra",
  "uttar-pradesh",
  "kerala",
  "himachal-pradesh",
  "uttarakhand",
];

/* -------------------------------------------------------------------------- */
/*             AUTHENTIC GEOGRAPHIC STATE-PATH INDIA VECTOR MAP               */
/* -------------------------------------------------------------------------- */
function IndiaGeographicMap({
  selectedSlug,
  onSelect,
}: {
  selectedSlug: string;
  onSelect: (slug: string) => void;
}) {
  const [hoveredState, setHoveredState] = useState<string | null>(null);
  const hovered = indiaStatePaths.find((st) => st.slug === hoveredState);

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-[#E3DAC7] bg-[#F7F5EF] p-4 shadow-sm">
      <div className="flex items-center justify-between border-b border-brand-200/60 pb-3">
        <div className="flex items-center gap-2">
          <MapPin className="h-4 w-4 text-brass-700" aria-hidden="true" />
          <span className="text-xs font-bold uppercase tracking-wider text-brand-900">
            Interactive India Map
          </span>
        </div>
        <span className="text-[11px] font-semibold text-muted">
          Click any state to view benefits
        </span>
      </div>

      <div className="relative mt-2 flex min-h-[340px] items-center justify-center sm:min-h-[440px]">
        <svg
          viewBox="0 20 650 650"
          role="group"
          aria-label="Interactive Map of India. Click a state or union territory to explore its ex-servicemen welfare schemes."
          className="h-full max-h-[480px] w-full overflow-visible"
        >
          {indiaStatePaths.map((st, index) => {
            const slug = st.slug === "andaman-and-nicobar" ? "andaman-and-nicobar-islands" : st.slug;
            const isSelected = selectedSlug === slug;
            const isHovered = hoveredState === st.slug;

            const onKeyDown = (event: KeyboardEvent<SVGPathElement>) => {
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onSelect(slug);
              }
            };

            return (
              <path
                key={slug}
                d={st.d}
                onClick={() => onSelect(slug)}
                onMouseEnter={() => setHoveredState(st.slug)}
                onMouseLeave={() => setHoveredState(null)}
                onFocus={() => setHoveredState(st.slug)}
                onBlur={() => setHoveredState(null)}
                onKeyDown={onKeyDown}
                tabIndex={0}
                role="link"
                aria-label={`View welfare information for ${st.name}`}
                aria-current={isSelected ? "page" : undefined}
                className="cursor-pointer outline-none transition-colors duration-200 focus-visible:stroke-brand-950 focus-visible:stroke-[2.5]"
                fill={
                  isSelected
                    ? "#C28E26"
                    : isHovered
                    ? "#E7A55B"
                    : mapColors[index % mapColors.length]
                }
                stroke={isSelected ? "#162816" : isHovered ? "#8C6215" : "#FFFFFF"}
                strokeWidth={isSelected ? "2.5" : isHovered ? "2.0" : "1.2"}
                strokeLinejoin="round"
              >
                <title>{st.name}</title>
              </path>
            );
          })}
        </svg>

        {/* Hover / Selected Live Indicator Pill */}
        <div
          aria-live="polite"
          className="pointer-events-none absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full border border-brand-200 bg-white/95 px-4 py-1.5 text-xs font-bold text-brand-950 shadow-md backdrop-blur-sm"
        >
          {hovered ? (
            <span className="text-brass-800">{hovered.name}</span>
          ) : (
            <span>Selected: {selectedSlug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase())}</span>
          )}
        </div>
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                               MAIN COMPONENT                               */
/* -------------------------------------------------------------------------- */
export default function StateWelfare({ initialSlug = "tamil-nadu" }: { initialSlug?: string }) {
  const router = useRouter();
  const [selectedSlug, setSelectedSlug] = useState(initialSlug);
  const [stateSearch, setStateSearch] = useState("");
  const [schemeQuery, setSchemeQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<SchemeCategory | "all">("all");
  const [selectedScope, setSelectedScope] = useState<SchemeScope | "all">("all");
  const [activeModalScheme, setActiveModalScheme] = useState<UnifiedWelfareScheme | null>(null);

  useEffect(() => {
    setSelectedSlug(initialSlug);
  }, [initialSlug]);

  const profile = useMemo(() => getFullStateProfile(selectedSlug), [selectedSlug]);

  // Combine state-specific schemes with universal central schemes
  const allSchemesForState = useMemo(() => {
    return [...profile.schemes, ...centralWelfareSchemes];
  }, [profile]);

  // Filter schemes by search query, category, and scope
  const filteredSchemes = useMemo(() => {
    const q = schemeQuery.trim().toLowerCase();
    return allSchemesForState.filter((s) => {
      // Scope match
      if (selectedScope !== "all" && s.scope !== selectedScope) return false;

      // Category match
      if (selectedCategory !== "all" && s.category !== selectedCategory) return false;

      // Keyword match
      if (!q) return true;
      const nameMatch = s.name.toLowerCase().includes(q);
      const summaryMatch = s.summary.toLowerCase().includes(q);
      const amountMatch = s.amount.toLowerCase().includes(q);
      const whoMatch = s.whoCanApply.toLowerCase().includes(q);
      const eligMatch = s.eligibility.some((e) => e.toLowerCase().includes(q));

      return nameMatch || summaryMatch || amountMatch || whoMatch || eligMatch;
    });
  }, [allSchemesForState, schemeQuery, selectedCategory, selectedScope]);

  // Scheme counts by category
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { all: allSchemesForState.length };
    for (const cat of Object.keys(categoryMeta) as SchemeCategory[]) {
      counts[cat] = allSchemesForState.filter((s) => s.category === cat).length;
    }
    return counts;
  }, [allSchemesForState]);

  // States matching search
  const filteredStatesList = useMemo(() => {
    const q = stateSearch.trim().toLowerCase();
    if (!q) return indianStatesAndUTs;
    return indianStatesAndUTs.filter((s) => s.toLowerCase().includes(q));
  }, [stateSearch]);

  const navigateToState = (slug: string) => {
    setSelectedSlug(slug);
    setStateSearch("");
    router.push(`/state-wise-welfare/${slug}`);
  };

  const stateSchemesList = filteredSchemes.filter((s) => s.scope === "State");
  const centralSchemesList = filteredSchemes.filter((s) => s.scope === "Central");

  const whatsappInquiryUrl = encodeURIComponent(
    `Hello ESM Helpline, I am inquiring about Ex-Servicemen Welfare Schemes in ${profile.name}. Can you please assist me?`
  );

  return (
    <section
      className="bg-[#FAF8F5] pb-20 pt-10 sm:pb-24 sm:pt-14"
      aria-labelledby="state-welfare-heading"
    >
      <div className="container-x space-y-10">
        {/* Intro Header & Purpose Banner */}
        <div className="rounded-3xl border border-brand-200/80 bg-white p-6 shadow-card sm:p-8">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-brass-300 bg-brass-50 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-brass-800">
                <Landmark className="h-3.5 w-3.5" aria-hidden="true" />
                State-by-State Welfare Directory
              </span>
              <h2
                id="state-welfare-heading"
                className="mt-3 font-serif text-2xl font-bold tracking-tight text-brand-950 sm:text-3xl lg:text-4xl"
              >
                State-wise Ex-Servicemen Welfare Schemes in India
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                Welfare benefits, ex-gratia relief, and educational concessions for Ex-Servicemen, Veer Naris, and their dependents differ significantly across Indian states. While central schemes (such as SPARSH and ECHS) apply nationwide, each State Government administers distinct grants through its Rajya Sainik Board (RSB) and local Zila Sainik Welfare Offices (ZSBs).
              </p>
            </div>

            {/* State Search and Dropdown Controls */}
            <div className="flex w-full flex-col gap-3 sm:max-w-xs lg:shrink-0">
              <label htmlFor="state-select-dropdown" className="text-xs font-bold uppercase tracking-wider text-muted">
                Select Your State / UT:
              </label>
              <div className="relative">
                <MapPin className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-brass-700" aria-hidden="true" />
                <select
                  id="state-select-dropdown"
                  value={selectedSlug}
                  onChange={(e) => navigateToState(e.target.value)}
                  className="w-full appearance-none rounded-2xl border border-brand-200 bg-brand-50/50 py-3 pl-10 pr-10 text-sm font-semibold text-brand-950 outline-none transition focus:border-brand-600 focus:bg-white focus:ring-2 focus:ring-brand-500/20"
                >
                  {indianStatesAndUTs.map((name) => (
                    <option key={name} value={stateSlug(name)}>
                      {name}
                    </option>
                  ))}
                </select>
                <ChevronRight className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 rotate-90 text-muted" aria-hidden="true" />
              </div>

              {/* State Search Input */}
              <div className="relative">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted" aria-hidden="true" />
                <input
                  type="text"
                  value={stateSearch}
                  onChange={(e) => setStateSearch(e.target.value)}
                  placeholder="Type state name (e.g. Punjab)..."
                  className="w-full rounded-xl border border-brand-200 bg-white py-2 pl-9 pr-8 text-xs font-medium text-brand-950 placeholder:text-muted focus:border-brand-600 focus:outline-none"
                />
                {stateSearch && (
                  <button
                    type="button"
                    onClick={() => setStateSearch("")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-muted hover:text-brand-950"
                    aria-label="Clear state search"
                  >
                    <X className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Quick-Access Popular State Buttons */}
          <div className="mt-6 border-t border-brand-100 pt-5">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase tracking-wider text-muted">
                Popular Veteran States:
              </span>
              {popularStateSlugs.map((slug) => {
                const name = slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
                const isActive = selectedSlug === slug;
                return (
                  <button
                    key={slug}
                    type="button"
                    onClick={() => navigateToState(slug)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition-all ${
                      isActive
                        ? "bg-brand-900 text-white shadow-sm ring-2 ring-brand-900 ring-offset-1"
                        : "border border-brand-200 bg-brand-50/60 text-brand-800 hover:border-brand-400 hover:bg-white"
                    }`}
                  >
                    {name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2-Column Core Interface: Map (Left) + Selected State Details (Right) */}
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(320px,0.85fr)_minmax(0,1.8fr)]">
          {/* Left Column: Interactive Map & Universal Benefits Card */}
          <div className="space-y-6 lg:sticky lg:top-24">
            <IndiaGeographicMap selectedSlug={selectedSlug} onSelect={navigateToState} />

            {/* Universal Central Benefits Card */}
            <div className="rounded-3xl border border-brand-200 bg-white p-6 shadow-card">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-brass-700">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>Central Entitlements</span>
              </div>
              <h3 className="mt-1 font-serif text-lg font-bold text-brand-950">
                Nationwide Central Coverage
              </h3>
              <p className="mt-1.5 text-xs text-muted">
                Available to eligible Armed Forces pensioners and dependents across every Indian state:
              </p>

              <ul className="mt-4 space-y-2 text-xs leading-relaxed text-ink/90">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span><strong>SPARSH Pension:</strong> Centralized digital life certificate (DLC) and monthly pension disbursals.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span><strong>ECHS Medical Scheme:</strong> 64-KB smart card cashless outpatient &amp; inpatient hospital treatment.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span><strong>KSB PMSS Scholarships:</strong> ₹3,000 to ₹3,600 monthly aid for professional technical degree courses.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span><strong>CSD Canteen &amp; DGR:</strong> Canteen facilities and self-employment quotas through DESW.</span>
                </li>
              </ul>

              <div className="mt-5 border-t border-brand-100 pt-4">
                <Link
                  href="/services"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-brand-800 hover:text-brass-700 hover:underline"
                >
                  <span>Explore Central Service Checklists</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column: Selected State Profile & Schemes Hub */}
          <div className="space-y-8">
            {/* State Profile Banner */}
            <div className="overflow-hidden rounded-3xl border border-brand-200 bg-white shadow-card">
              <div className="grid sm:grid-cols-[200px_1fr] lg:grid-cols-[220px_1fr]">
                <div className="relative min-h-[180px] w-full overflow-hidden bg-brand-900 sm:min-h-full">
                  <Image
                    src={profile.image}
                    alt={`${profile.name} representative military illustration`}
                    fill
                    sizes="(min-width: 1024px) 25vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-black/40" />
                  <div className="absolute bottom-3 left-4 text-white sm:hidden">
                    <p className="font-serif text-2xl font-bold">{profile.name}</p>
                    {profile.nativeName && (
                      <p className="text-xs text-white/80">{profile.nativeName}</p>
                    )}
                  </div>
                </div>

                <div className="flex flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-serif text-2xl font-bold text-brand-950 sm:text-3xl">
                          {profile.name}
                        </h3>
                        {profile.nativeName && (
                          <span className="rounded-md border border-brass-300 bg-brass-50 px-2.5 py-0.5 text-xs font-bold text-brass-800">
                            {profile.nativeName}
                          </span>
                        )}
                      </div>

                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-100 px-3 py-1 text-xs font-bold text-brand-900">
                        <Building2 className="h-3.5 w-3.5 text-brass-700" aria-hidden="true" />
                        State Welfare Hub
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {profile.description}
                    </p>

                    {/* RSB Department Contact Card */}
                    <div className="mt-4 rounded-2xl border border-brand-100 bg-brand-50/50 p-4 text-xs">
                      <div className="font-bold text-brand-950">
                        {profile.boardInfo.boardName}
                      </div>
                      {profile.boardInfo.address && (
                        <p className="mt-1 text-muted">
                          <strong>Address:</strong> {profile.boardInfo.address}
                        </p>
                      )}
                      <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1">
                        {profile.boardInfo.phone && (
                          <a
                            href={`tel:${profile.boardInfo.phone}`}
                            className="inline-flex items-center gap-1 font-semibold text-brand-800 hover:underline"
                          >
                            <Phone className="h-3 w-3" aria-hidden="true" />
                            {profile.boardInfo.phone}
                          </a>
                        )}
                        {profile.boardInfo.email && (
                          <a
                            href={`mailto:${profile.boardInfo.email}`}
                            className="inline-flex items-center gap-1 font-semibold text-brand-800 hover:underline"
                          >
                            <Mail className="h-3 w-3" aria-hidden="true" />
                            {profile.boardInfo.email}
                          </a>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-brand-100 pt-4 text-xs font-semibold">
                    <span className="rounded-xl border border-brand-200 bg-brand-50 px-3 py-1.5 text-brand-800">
                      {allSchemesForState.length} Welfare Schemes Available
                    </span>
                    <a
                      href={profile.boardInfo.officialWebsite}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-brass-700 hover:underline"
                    >
                      <span>Official State Portal</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Scheme Search & Category Filters */}
            <div className="space-y-4 rounded-3xl border border-brand-200 bg-white p-6 shadow-card sm:p-7">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <h4 className="font-serif text-xl font-bold text-brand-950">
                    Welfare Schemes &amp; Benefits in {profile.name}
                  </h4>
                  <p className="text-xs text-muted">
                    Filter by welfare category or search by benefit name
                  </p>
                </div>

                {/* Scheme Search Bar */}
                <div className="relative w-full md:max-w-xs">
                  <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" aria-hidden="true" />
                  <input
                    type="text"
                    value={schemeQuery}
                    onChange={(e) => setSchemeQuery(e.target.value)}
                    placeholder="Search marriage, pension, grant..."
                    className="w-full rounded-2xl border border-brand-200 bg-brand-50/50 py-2.5 pl-10 pr-9 text-xs font-medium text-brand-950 placeholder:text-muted focus:border-brand-600 focus:bg-white focus:outline-none"
                  />
                  {schemeQuery && (
                    <button
                      type="button"
                      onClick={() => setSchemeQuery("")}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-brand-950"
                      aria-label="Clear scheme search"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  )}
                </div>
              </div>

              {/* Category Pills */}
              <div className="border-t border-brand-100 pt-4">
                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedCategory("all")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                      selectedCategory === "all"
                        ? "bg-brand-900 text-white shadow-xs"
                        : "border border-brand-200 bg-brand-50/60 text-brand-800 hover:bg-white"
                    }`}
                  >
                    <span>All Schemes</span>
                    <span className="rounded-full bg-white/20 px-1.5 py-0.2 text-[10px] font-bold">
                      {categoryCounts.all}
                    </span>
                  </button>

                  {(Object.keys(categoryMeta) as SchemeCategory[]).map((cat) => {
                    const meta = categoryMeta[cat];
                    const active = selectedCategory === cat;
                    const count = categoryCounts[cat] || 0;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                          active
                            ? "bg-brand-900 text-white shadow-xs"
                            : "border border-brand-200 bg-brand-50/60 text-brand-800 hover:bg-white"
                        }`}
                      >
                        <span>{meta.label}</span>
                        <span className="rounded-full bg-white/20 px-1.5 py-0.2 text-[10px] font-bold">
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scope Switcher: All / State Only / Central Only */}
              <div className="flex items-center gap-3 border-t border-brand-100 pt-3 text-xs">
                <span className="font-bold text-muted">Filter By Level:</span>
                <div className="flex gap-1.5">
                  {(["all", "State", "Central"] as const).map((sc) => (
                    <button
                      key={sc}
                      type="button"
                      onClick={() => setSelectedScope(sc)}
                      className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                        selectedScope === sc
                          ? "bg-brass-700 text-white"
                          : "text-brand-800 hover:bg-brand-100"
                      }`}
                    >
                      {sc === "all" ? "All Levels" : `${sc} Level`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Scheme Cards Grid */}
            <div className="space-y-8">
              {/* 1. State Schemes Section */}
              {stateSchemesList.length > 0 && (
                <section aria-labelledby="state-schemes-heading" className="space-y-4">
                  <div className="flex items-center justify-between border-b border-brand-200 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-[#FDF6E2] text-xs font-bold text-[#8C6215]">
                        S
                      </span>
                      <h4 id="state-schemes-heading" className="font-serif text-xl font-bold text-brand-950">
                        {profile.name} State Government Schemes
                      </h4>
                    </div>
                    <span className="text-xs font-semibold text-muted">
                      {stateSchemesList.length} {stateSchemesList.length === 1 ? "Scheme" : "Schemes"}
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {stateSchemesList.map((scheme) => {
                      const meta = categoryMeta[scheme.category];
                      const Icon = meta.icon;
                      return (
                        <div
                          key={scheme.id}
                          onClick={() => setActiveModalScheme(scheme)}
                          className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-brand-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brass-600 hover:shadow-md"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${meta.bg} ${meta.text}`}>
                                <Icon className="h-5 w-5" aria-hidden="true" />
                              </span>
                              <span className="rounded-full border border-[#EEDDB2] bg-[#FDF6E2] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#8C6215]">
                                State Scheme
                              </span>
                            </div>

                            <h5 className="mt-3 font-serif text-lg font-bold text-brand-950 transition-colors group-hover:text-brass-800">
                              {scheme.name}
                            </h5>

                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                              {scheme.summary}
                            </p>

                            <div className="mt-3 rounded-xl bg-brand-50/70 p-2.5 text-xs">
                              <span className="font-bold text-brand-900">Amount: </span>
                              <span className="font-semibold text-brass-800">{scheme.amount}</span>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-brand-100 pt-3 text-xs font-semibold text-brand-800">
                            <span>{meta.label}</span>
                            <span className="inline-flex items-center gap-1 text-brass-700 transition-transform group-hover:translate-x-1">
                              View Details &amp; Checklist <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* 2. Central Schemes Section */}
              {centralSchemesList.length > 0 && (
                <section aria-labelledby="central-schemes-heading" className="space-y-4">
                  <div className="flex items-center justify-between border-b border-brand-200 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className="flex h-6 w-6 items-center justify-center rounded-md bg-stone-100 text-xs font-bold text-stone-700">
                        C
                      </span>
                      <h4 id="central-schemes-heading" className="font-serif text-xl font-bold text-brand-950">
                        Central Government Welfare Schemes (Applicable in {profile.name})
                      </h4>
                    </div>
                    <span className="text-xs font-semibold text-muted">
                      {centralSchemesList.length} {centralSchemesList.length === 1 ? "Scheme" : "Schemes"}
                    </span>
                  </div>

                  <div className="grid gap-4 sm:grid-cols-2">
                    {centralSchemesList.map((scheme) => {
                      const meta = categoryMeta[scheme.category];
                      const Icon = meta.icon;
                      return (
                        <div
                          key={scheme.id}
                          onClick={() => setActiveModalScheme(scheme)}
                          className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-brand-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-brass-600 hover:shadow-md"
                        >
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border ${meta.bg} ${meta.text}`}>
                                <Icon className="h-5 w-5" aria-hidden="true" />
                              </span>
                              <span className="rounded-full border border-stone-200 bg-stone-100 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-stone-700">
                                Central Scheme
                              </span>
                            </div>

                            <h5 className="mt-3 font-serif text-lg font-bold text-brand-950 transition-colors group-hover:text-brass-800">
                              {scheme.name}
                            </h5>

                            <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
                              {scheme.summary}
                            </p>

                            <div className="mt-3 rounded-xl bg-brand-50/70 p-2.5 text-xs">
                              <span className="font-bold text-brand-900">Benefit: </span>
                              <span className="font-semibold text-brass-800">{scheme.amount}</span>
                            </div>
                          </div>

                          <div className="mt-4 flex items-center justify-between border-t border-brand-100 pt-3 text-xs font-semibold text-brand-800">
                            <span>{meta.label}</span>
                            <span className="inline-flex items-center gap-1 text-brass-700 transition-transform group-hover:translate-x-1">
                              View Details &amp; Checklist <ChevronRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </section>
              )}

              {/* Empty Search Result */}
              {filteredSchemes.length === 0 && (
                <div className="rounded-3xl border border-dashed border-brand-200 bg-brand-50/40 p-10 text-center">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-100 text-brand-800">
                    <Filter className="h-6 w-6" aria-hidden="true" />
                  </div>
                  <h4 className="mt-3 font-serif text-xl font-bold text-brand-950">
                    No schemes match your filter
                  </h4>
                  <p className="mx-auto mt-1 max-w-sm text-xs text-muted">
                    No schemes were found matching &ldquo;{schemeQuery}&rdquo; in the selected category. Try resetting your search filters.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSchemeQuery("");
                      setSelectedCategory("all");
                      setSelectedScope("all");
                    }}
                    className="mt-4 inline-flex items-center gap-1.5 rounded-xl bg-brand-900 px-4 py-2 text-xs font-semibold text-white shadow-xs"
                  >
                    Reset Filter
                  </button>
                </div>
              )}
            </div>

            {/* Request Assistance Call to Action */}
            <div className="rounded-3xl bg-brand-900 p-8 text-white shadow-lift sm:p-10">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-widest text-brass-400">
                  Veteran Assistance Support
                </span>
                <h3 className="mt-2 font-serif text-2xl font-bold text-white sm:text-3xl">
                  Need Help Understanding a Welfare Scheme?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-white/85 sm:text-base">
                  State Sainik Welfare rules and application documents can be challenging to navigate. Our team assists Ex-Servicemen, Veer Naris, and family members with checking eligibility, preparing official dossiers, and liaising with their local Zila Sainik Board.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`https://wa.me/${(site.contact.whatsapp ?? "").replace(/\D/g, "")}?text=${whatsappInquiryUrl}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#20ba5a]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>WhatsApp Inquiry for {profile.name}</span>
                  </a>

                  <Link
                    href={`/contact?state=${profile.slug}`}
                    className="btn btn-brass"
                  >
                    Request Assistance
                  </Link>

                  <a
                    href={`tel:${site.contact.phone}`}
                    className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-white/30 px-4 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-white/10"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>Call Helpline: {site.contact.phone}</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom National Coverage & Trust Bar */}
        <div className="grid grid-cols-2 gap-3 sm:gap-4 rounded-3xl border border-brand-200 bg-white p-4 sm:p-6 shadow-sm lg:grid-cols-4">
          {[
            {
              title: "28 States & 8 UTs",
              desc: "Unified directory covering all Rajya Sainik Boards",
              icon: MapPin,
            },
            {
              title: "Verified Sources",
              desc: "Grounded strictly in official state & central gazettes",
              icon: ShieldCheck,
            },
            {
              title: "ZSB & District Offices",
              desc: "Guidance on connecting with your local welfare office",
              icon: Building2,
            },
            {
              title: "Independent Veteran Support",
              desc: "Independent assistance for veterans & Veer Naris",
              icon: HeartPulse,
            },
          ].map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="flex items-center gap-3.5 rounded-2xl border border-brand-100 bg-brand-50/40 p-3 sm:p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-brand-200 bg-white text-brass-700 shadow-xs">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h5 className="font-serif text-sm font-bold text-brand-950">
                    {item.title}
                  </h5>
                  <p className="text-xs text-muted">{item.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Scheme Detail Modal */}
      {activeModalScheme && (
        <SchemeDetailModal
          scheme={activeModalScheme}
          stateName={profile.name}
          stateSlug={profile.slug}
          onClose={() => setActiveModalScheme(null)}
        />
      )}
    </section>
  );
}
