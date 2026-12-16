"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Stethoscope,
} from "lucide-react";
import { WhatsAppBrandIcon } from "@/components/SocialBrandIcons";
import { IndiaMap } from "@/components/welfare/IndiaMap";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { EASE_PREMIUM } from "@/lib/motionTokens";
import type { StateDistrictWelfareEntry } from "@/data/stateDistrictWelfare";

export type HomeStateSummary = StateDistrictWelfareEntry;

const FEATURED_SLUGS = [
  "tamil-nadu",
  "maharashtra",
  "uttar-pradesh",
  "punjab",
  "kerala",
  "rajasthan",
  "karnataka",
  "delhi",
];

export default function StateDirectorySection({ states }: { states: HomeStateSummary[] }) {
  const [selectedSlug, setSelectedSlug] = useState<string>("tamil-nadu");
  const [stateSearch, setStateSearch] = useState<string>("");
  const [districtSearch, setDistrictSearch] = useState<string>("");
  const [selectedDistrictSlug, setSelectedDistrictSlug] = useState<string>("tiruvannamalai");

  const filteredStates = useMemo(() => {
    const q = stateSearch.trim().toLowerCase();
    if (!q) return states;
    return states.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        (s.nativeName?.toLowerCase().includes(q) ?? false) ||
        s.rsbName.toLowerCase().includes(q)
    );
  }, [states, stateSearch]);

  const activeState = useMemo(
    () => states.find((s) => s.slug === selectedSlug) ?? states[0],
    [states, selectedSlug]
  );

  // Reset district search & pick a relatable default district whenever state changes
  useEffect(() => {
    setDistrictSearch("");
    if (!activeState?.districts?.length) {
      setSelectedDistrictSlug("");
      return;
    }
    if (activeState.slug === "tamil-nadu") {
      const tvm = activeState.districts.find((d) =>
        d.district.toLowerCase().includes("tiruvannamalai")
      );
      if (tvm) {
        setSelectedDistrictSlug(tvm.slug);
        return;
      }
    }
    setSelectedDistrictSlug(activeState.districts[0].slug);
  }, [activeState]);

  const filteredDistricts = useMemo(() => {
    const list = activeState?.districts ?? [];
    const q = districtSearch.trim().toLowerCase();
    if (!q) return list;
    return list.filter(
      (d) =>
        d.district.toLowerCase().includes(q) ||
        d.officeDesignation.toLowerCase().includes(q)
    );
  }, [activeState, districtSearch]);

  const activeDistrict = useMemo(() => {
    const list = activeState?.districts ?? [];
    return (
      list.find((d) => d.slug === selectedDistrictSlug) ??
      filteredDistricts[0] ??
      list[0] ??
      null
    );
  }, [activeState, selectedDistrictSlug, filteredDistricts]);

  const quickStates = useMemo(
    () => states.filter((s) => FEATURED_SLUGS.includes(s.slug)),
    [states]
  );

  return (
    <section
      aria-labelledby="state-directory-home-heading"
      className="border-b border-[#DDE3DB] bg-[#F5F4EC] py-12 sm:py-16"
    >
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-[#DDE3DB] bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183D2B] shadow-sm">
              State &amp; District Directory
            </span>
            <h2
              id="state-directory-home-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#183D2B] sm:text-4xl"
            >
              Rajya &amp; Zila Sainik Welfare Directory Across All 36 States &amp; UTs
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#303A34]">
              Select any State or Union Territory on the map or search below to browse official
              districts, Zila Sainik Welfare Offices (ZSWO), State RSB portals, and ESM Network
              WhatsApp guidance.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/welfare"
              className="inline-flex items-center gap-2 rounded-[10px] bg-[#183D2B] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#294C38]"
            >
              Full 36-State Directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-8 grid items-start gap-8 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-6">
            <IndiaMap
              states={states}
              selectedSlug={selectedSlug}
              onSelectState={(slug) => setSelectedSlug(slug)}
            />
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 space-y-5 lg:col-span-6">
            {/* State/UT Search + Selector + Quick Pills */}
            <div className="rounded-[14px] border border-[#DDE3DB] bg-white p-5 shadow-card">
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="home-state-search"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4B574E]"
                  >
                    Search State / UT
                  </label>
                  <div className="relative">
                    <Search
                      className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B574E]"
                      aria-hidden="true"
                    />
                    <input
                      id="home-state-search"
                      type="search"
                      value={stateSearch}
                      onChange={(e) => {
                        const val = e.target.value;
                        setStateSearch(val);
                        const match = states.find((st) =>
                          st.name.toLowerCase().includes(val.trim().toLowerCase())
                        );
                        if (val.trim() && match) setSelectedSlug(match.slug);
                      }}
                      placeholder="Type e.g. Tamil Nadu, Punjab..."
                      className="min-h-[42px] w-full rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] py-1.5 pl-9 pr-3 text-sm font-medium text-[#303A34] placeholder:text-[#4B574E] focus:border-[#183D2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D8BC72]/40"
                    />
                  </div>
                </div>
                <div>
                  <label
                    htmlFor="home-state-select"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#4B574E]"
                  >
                    Select State or UT ({filteredStates.length})
                  </label>
                  <select
                    id="home-state-select"
                    value={selectedSlug}
                    onChange={(e) => setSelectedSlug(e.target.value)}
                    className="min-h-[42px] w-full rounded-[10px] border border-[#DDE3DB] bg-white px-3 py-1.5 text-sm font-semibold text-[#183D2B] focus:border-[#183D2B] focus:outline-none focus:ring-2 focus:ring-[#D8BC72]/40"
                  >
                    {(filteredStates.length > 0 ? filteredStates : states).map((st) => (
                      <option key={st.slug} value={st.slug}>
                        {st.name} ({st.districtCount} districts)
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {quickStates.map((st) => {
                  const active = st.slug === selectedSlug;
                  return (
                    <button
                      key={st.slug}
                      type="button"
                      onClick={() => setSelectedSlug(st.slug)}
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-all duration-200 ${
                        active
                          ? "bg-[#183D2B] text-[#FFFFFF] shadow-sm"
                          : "border border-[#DDE3DB] bg-[#F5F4EC] text-[#303A34] hover:border-[#D8BC72] hover:text-[#183D2B]"
                      }`}
                    >
                      {st.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active State + Complete District-Wise Drill-Down Panel */}
            {activeState && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeState.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.22, ease: EASE_PREMIUM }}
                  className="rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#7A5D1E]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {activeState.category} &bull; {activeState.districtCount} Districts
                      </span>
                      <h3 className="mt-1 font-heading text-2xl font-bold text-[#202A24]">
                        {activeState.name}
                        {activeState.nativeName ? (
                          <span className="ml-2 text-sm font-medium text-[#4B574E]">
                            ({activeState.nativeName})
                          </span>
                        ) : null}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2 text-xs font-semibold">
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#F7F8F2] px-2.5 py-1.5 text-[#183D2B]">
                        <Building2 className="h-3.5 w-3.5 text-[#7A5D1E]" aria-hidden="true" />
                        {activeState.districtCount} ZSWOs
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-lg bg-[#F7F8F2] px-2.5 py-1.5 text-[#183D2B]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#7A5D1E]" aria-hidden="true" />
                        {activeState.schemeCount} Schemes
                      </span>
                    </div>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-[#4B574E]">
                    Nodal Board:{" "}
                    <strong className="font-semibold text-[#202A24]">
                      {activeState.rsbName}
                    </strong>
                  </p>

                  {/* District Search & Grid Drill-Down */}
                  <div className="mt-5 border-t border-[#E5E9E1] pt-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                      <p className="text-xs font-bold uppercase tracking-wider text-[#183D2B]">
                        Browse All {activeState.districtCount} Districts in {activeState.name}
                      </p>
                      <span className="text-[11px] text-[#4B574E]">
                        Showing {filteredDistricts.length} of {activeState.districtCount}
                      </span>
                    </div>

                    <div className="relative mt-2.5">
                      <Search
                        className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4B574E]"
                        aria-hidden="true"
                      />
                      <input
                        type="text"
                        value={districtSearch}
                        onChange={(e) => setDistrictSearch(e.target.value)}
                        aria-label={`Search districts in ${activeState.name}`}
                        placeholder={`Filter districts in ${activeState.name} (e.g. ${
                          activeState.districts[0]?.district ?? "District"
                        })...`}
                        className="w-full rounded-xl border border-[#183D2B]/20 bg-[#F7F8F2] py-2.5 pl-9 pr-3 text-sm text-[#202A24] placeholder:text-[#4B574E] focus:border-[#183D2B] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#D5B66A]/40"
                      />
                    </div>

                    {/* All Districts Clickable Selector */}
                    <div
                      role="region"
                      aria-label={`Districts of ${activeState.name}`}
                      className="mt-3 grid max-h-44 grid-cols-2 gap-1.5 overflow-y-auto rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] p-2.5 sm:grid-cols-3"
                    >
                      {filteredDistricts.map((d) => {
                        const isDistActive = activeDistrict?.slug === d.slug;
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => setSelectedDistrictSlug(d.slug)}
                            aria-pressed={isDistActive}
                            className={`min-h-[36px] truncate rounded-lg px-2.5 py-1.5 text-left text-xs font-semibold transition-colors ${
                              isDistActive
                                ? "bg-[#183D2B] text-white shadow-sm"
                                : "bg-white text-[#202A24] hover:border-[#D5B66A] hover:bg-[#EEF2EA]"
                            }`}
                            title={d.district}
                          >
                            {d.district}
                          </button>
                        );
                      })}
                      {filteredDistricts.length === 0 && (
                        <p className="col-span-full py-3 text-center text-xs text-[#4B574E]">
                          No district matches &ldquo;{districtSearch}&rdquo;.
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Active District Details Card (with State RSB & WhatsApp fallback) */}
                  {activeDistrict && (
                    <div className="mt-4 rounded-xl border border-[#183D2B]/15 bg-[#F7F8F2] p-4">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <span className="text-[11px] font-bold uppercase tracking-wider text-[#7A5D1E]">
                            District Office / Support
                          </span>
                          <h4 className="font-heading text-lg font-bold text-[#183D2B]">
                            {activeDistrict.district}, {activeState.name}
                          </h4>
                          <p className="text-xs font-medium text-[#4B574E]">
                            {activeDistrict.officeDesignation}
                          </p>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                            activeDistrict.status === "Verified"
                              ? "border border-emerald-300 bg-emerald-50 text-emerald-800"
                              : "border border-[#D5B66A]/60 bg-white text-[#7A5D1E]"
                          }`}
                        >
                          {activeDistrict.status === "Verified"
                            ? "Verified Office"
                            : "RSB & ESM Network Guidance"}
                        </span>
                      </div>

                      {activeDistrict.status === "Verified" && activeDistrict.address && (
                        <p className="mt-2 text-xs text-[#202A24]">
                          <strong className="font-semibold">Address:</strong> {activeDistrict.address}
                        </p>
                      )}

                      <div className="mt-3 flex flex-wrap items-center gap-2">
                        {activeDistrict.status === "Verified" && activeDistrict.phone && (
                          <a
                            href={`tel:${activeDistrict.phone}`}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#183D2B]/20 bg-white px-3 py-1.5 text-xs font-bold text-[#183D2B] hover:border-[#183D2B]"
                          >
                            <Phone className="h-3.5 w-3.5 text-[#7A5D1E]" aria-hidden="true" />
                            <span>{activeDistrict.phone}</span>
                          </a>
                        )}
                        {activeDistrict.status === "Verified" && activeDistrict.email && (
                          <a
                            href={`mailto:${activeDistrict.email}`}
                            className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#183D2B]/20 bg-white px-3 py-1.5 text-xs font-bold text-[#183D2B] hover:border-[#183D2B]"
                          >
                            <Mail className="h-3.5 w-3.5 text-[#7A5D1E]" aria-hidden="true" />
                            <span>{activeDistrict.email}</span>
                          </a>
                        )}
                        <a
                          href={`${activeState.fallbackSupport.whatsappHref}?text=${encodeURIComponent(
                            `Hello ESM Network, I need ZSWO / welfare support for ${activeDistrict.district} district, ${activeState.name}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#183D2B] px-3 py-1.5 text-xs font-bold text-white transition-colors hover:bg-[#10291D]"
                        >
                          <WhatsAppBrandIcon className="h-4 w-4 shrink-0" />
                          <span>WhatsApp {activeState.fallbackSupport.whatsappDisplay}</span>
                        </a>
                        <Link
                          href={`/echs-locator`}
                          className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-[#183D2B]/20 bg-white px-3 py-1.5 text-xs font-bold text-[#183D2B] hover:border-[#183D2B]"
                        >
                          <Stethoscope className="h-3.5 w-3.5 text-[#7A5D1E]" aria-hidden="true" />
                          <span>ECHS Clinics</span>
                        </Link>
                      </div>
                    </div>
                  )}

                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                    <Link
                      href={
                        activeDistrict
                          ? `/welfare/${activeState.slug}?district=${encodeURIComponent(
                              activeDistrict.district
                            )}`
                          : `/welfare/${activeState.slug}`
                      }
                      className="btn btn-primary w-full px-4 py-2.5 text-xs sm:flex-1 sm:text-sm"
                    >
                      Explore {activeState.name} Full Guide
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {activeState.rsbWebsite && (
                      <a
                        href={activeState.rsbWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline w-full px-4 py-2.5 text-xs sm:w-auto sm:text-sm"
                      >
                        Official State RSB
                        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </motion.div>
              </AnimatePresence>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
