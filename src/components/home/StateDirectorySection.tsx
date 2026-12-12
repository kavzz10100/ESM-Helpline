"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Building2, ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { IndiaMap } from "@/components/welfare/IndiaMap";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { EASE_PREMIUM } from "@/lib/motionTokens";

export interface HomeStateSummary {
  slug: string;
  name: string;
  nativeName?: string;
  category: "State" | "Union Territory";
  rsbName: string;
  rsbWebsite: string;
  districtCount: number;
  schemeCount: number;
  description: string;
}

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

  const activeState = useMemo(
    () => states.find((s) => s.slug === selectedSlug) ?? states[0],
    [states, selectedSlug]
  );

  const quickStates = useMemo(
    () => states.filter((s) => FEATURED_SLUGS.includes(s.slug)),
    [states]
  );

  return (
    <section
      aria-labelledby="state-directory-home-heading"
      className="border-b border-[#E5E9E1] bg-[#F7F8F2] py-16 sm:py-20 lg:py-24"
    >
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-[#D5B66A]/60 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183D2B]">
              State-Wise Directory
            </span>
            <h2
              id="state-directory-home-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#202A24] sm:text-4xl"
            >
              Rajya &amp; Zila Sainik Welfare Directory Across All 36 States &amp; UTs
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B574E]">
              Explore official Rajya Sainik Board portals, Zila Sainik Welfare Offices, and
              regional welfare guides by clicking any state on the map.
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <Link
              href="/welfare"
              className="inline-flex items-center gap-2 rounded-lg bg-[#183D2B] px-5 py-2.5 text-sm font-semibold text-[#FFFFFF] transition-colors hover:bg-[#10291D]"
            >
              Full 36-State Directory
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>

        <div className="mt-10 grid items-start gap-8 lg:grid-cols-12">
          <Reveal className="min-w-0 lg:col-span-7">
            <IndiaMap
              states={states}
              selectedSlug={selectedSlug}
              onSelectState={(slug) => setSelectedSlug(slug)}
            />
          </Reveal>

          <Reveal delay={0.1} className="min-w-0 space-y-5 lg:col-span-5">
            {/* Quick selector pills */}
            <div className="rounded-2xl border border-[#E5E9E1] bg-[#FFFFFF] p-5 shadow-sm">
              <p className="text-xs font-bold uppercase tracking-wider text-[#4B574E]">
                Quick Select Region
              </p>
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
                          : "border border-[#E5E9E1] bg-[#F7F8F2] text-[#202A24] hover:border-[#D5B66A] hover:text-[#183D2B]"
                      }`}
                    >
                      {st.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active state panel with smooth transition */}
            {activeState && (
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeState.slug}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: EASE_PREMIUM }}
                  className="rounded-2xl border border-[#E5E9E1] bg-[#FFFFFF] p-6 shadow-card"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-flex items-center gap-1 text-[11px] font-bold uppercase tracking-wider text-[#9A7A2C]">
                        <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                        {activeState.category}
                      </span>
                      <h3 className="mt-1 font-heading text-2xl font-bold text-[#202A24]">
                        {activeState.name}
                      </h3>
                      {activeState.nativeName && (
                        <p className="text-xs font-medium text-[#4B574E]">
                          {activeState.nativeName}
                        </p>
                      )}
                    </div>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#4B574E]">
                    {activeState.description}
                  </p>

                  <div className="mt-5 grid grid-cols-2 gap-3 border-y border-[#E5E9E1] py-4">
                    <div className="rounded-xl bg-[#F7F8F2] p-3">
                      <span className="flex items-center gap-1.5 text-xs text-[#4B574E]">
                        <Building2 className="h-3.5 w-3.5 text-[#183D2B]" aria-hidden="true" />
                        District Offices
                      </span>
                      <p className="mt-1 font-heading text-xl font-bold text-[#202A24]">
                        {activeState.districtCount}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F7F8F2] p-3">
                      <span className="flex items-center gap-1.5 text-xs text-[#4B574E]">
                        <ShieldCheck className="h-3.5 w-3.5 text-[#183D2B]" aria-hidden="true" />
                        Listed Schemes
                      </span>
                      <p className="mt-1 font-heading text-xl font-bold text-[#202A24]">
                        {activeState.schemeCount}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[#4B574E]">
                      Nodal Sainik Board
                    </p>
                    <p className="mt-1 text-sm font-semibold text-[#202A24]">
                      {activeState.rsbName}
                    </p>
                  </div>

                  <div className="mt-5 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
                    <Link
                      href={`/welfare/${activeState.slug}`}
                      className="btn btn-primary w-full px-4 py-2.5 text-xs sm:flex-1 sm:text-sm"
                    >
                      Explore {activeState.name}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    {activeState.rsbWebsite && (
                      <a
                        href={activeState.rsbWebsite}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-outline w-full px-4 py-2.5 text-xs sm:w-auto sm:text-sm"
                      >
                        Official Portal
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
