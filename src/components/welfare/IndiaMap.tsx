"use client";

import { useState, useMemo } from "react";
import type { KeyboardEvent } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { MapPin, ArrowRight, ShieldCheck, Building2 } from "lucide-react";
import { indiaStatePaths } from "@/lib/indiaStatePaths";
import type { StateWelfareRecord } from "@/lib/welfareData";
import { EASE_PREMIUM } from "@/lib/motionTokens";

export interface IndiaMapStateSummary {
  slug: string;
  name: string;
  category: "State" | "Union Territory";
  nativeName?: string;
  districts?: { length: number };
  schemes?: { length: number };
  districtCount?: number;
  schemeCount?: number;
}

interface IndiaMapProps {
  states: (StateWelfareRecord | IndiaMapStateSummary)[];
  selectedSlug?: string;
  onSelectState?: (slug: string) => void;
  interactive?: boolean;
}

const mapPalette = [
  "#E5ECE4",
  "#ECEBE0",
  "#DCE7E1",
  "#EAE6D9",
  "#E0EBE2",
  "#E9E3D8",
  "#DDE9E4",
  "#EDE7DC",
  "#E2E9DF",
  "#EBE4D4",
  "#E4ECE0",
  "#E6E8DE",
];

export function IndiaMap({
  states,
  selectedSlug,
  onSelectState,
  interactive = true,
}: IndiaMapProps) {
  const [hoveredSlug, setHoveredSlug] = useState<string | null>(null);

  const stateBySlug = useMemo(() => {
    const map = new Map<string, StateWelfareRecord | IndiaMapStateSummary>();
    for (const st of states) {
      map.set(st.slug, st);
      if (st.slug === "andaman-and-nicobar-islands") {
        map.set("andaman-and-nicobar", st);
      }
    }
    return map;
  }, [states]);

  const activeStateRecord = useMemo(() => {
    const slug = hoveredSlug || selectedSlug;
    if (!slug) return null;
    return stateBySlug.get(slug) || null;
  }, [hoveredSlug, selectedSlug, stateBySlug]);

  const handleStateClick = (slug: string) => {
    if (!interactive) return;
    const normSlug = slug === "andaman-and-nicobar" ? "andaman-and-nicobar-islands" : slug;
    if (onSelectState) {
      onSelectState(normSlug);
    }
  };

  const getDistrictCount = (rec: StateWelfareRecord | IndiaMapStateSummary) =>
    "districtCount" in rec ? rec.districtCount ?? 0 : rec.districts?.length ?? 0;

  const getSchemeCount = (rec: StateWelfareRecord | IndiaMapStateSummary) =>
    "schemeCount" in rec ? rec.schemeCount ?? 0 : rec.schemes?.length ?? 0;

  return (
    <div className="relative w-full overflow-hidden rounded-2xl border border-[#E5E9E1] bg-[#FFFFFF] p-5 shadow-card sm:p-6">
      {/* Map Header Bar */}
      <div className="flex flex-col gap-3 border-b border-[#E5E9E1] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#D5B66A]/45 bg-[#F7F8F2] text-[#183D2B]">
            <MapPin className="h-4 w-4" aria-hidden="true" />
          </span>
          <div>
            <h3 className="font-heading text-sm font-bold uppercase tracking-wider text-[#202A24] sm:text-base">
              Interactive Sovereign India Map
            </h3>
            <p className="text-xs text-[#4B574E]">
              Hover or select any State or Union Territory to inspect Sainik Welfare Offices
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#E5E9E1] bg-[#F7F8F2] px-3 py-1 text-xs font-semibold text-[#183D2B]">
            <span className="h-2 w-2 rounded-full bg-[#183D2B]" aria-hidden="true" />
            28 States &bull; 8 UTs
          </span>
        </div>
      </div>

      {/* SVG Map Container */}
      <div className="relative mt-4 flex min-h-[340px] flex-col items-center justify-center rounded-xl bg-[#F7F8F2]/60 p-2 sm:min-h-[480px]">
        <svg
          viewBox="0 20 650 650"
          role="group"
          aria-label="Interactive Map of India covering all 28 States and 8 Union Territories"
          className="h-full max-h-[520px] w-full select-none overflow-visible"
        >
          {indiaStatePaths.map((st, index) => {
            const rawSlug = st.slug;
            const normSlug =
              rawSlug === "andaman-and-nicobar" ? "andaman-and-nicobar-islands" : rawSlug;
            const isSelected = selectedSlug === normSlug || selectedSlug === rawSlug;
            const isHovered = hoveredSlug === rawSlug || hoveredSlug === normSlug;
            const stateData = stateBySlug.get(rawSlug);
            const distCount = stateData ? getDistrictCount(stateData) : 0;

            const handleKeyDown = (e: KeyboardEvent<SVGPathElement>) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                handleStateClick(normSlug);
              }
            };

            return (
              <path
                key={rawSlug}
                d={st.d}
                onClick={() => handleStateClick(normSlug)}
                onMouseEnter={() => setHoveredSlug(rawSlug)}
                onMouseLeave={() => setHoveredSlug(null)}
                onFocus={() => setHoveredSlug(rawSlug)}
                onBlur={() => setHoveredSlug(null)}
                onKeyDown={handleKeyDown}
                tabIndex={0}
                role="button"
                aria-label={`Explore welfare schemes and Sainik offices in ${st.name}`}
                aria-pressed={isSelected}
                className="cursor-pointer outline-none transition-colors duration-150 focus-visible:stroke-[#10291D] focus-visible:stroke-[2.5]"
                fill={
                  isSelected
                    ? "#183D2B"
                    : isHovered
                    ? "#D5B66A"
                    : mapPalette[index % mapPalette.length]
                }
                stroke={isSelected ? "#D5B66A" : isHovered ? "#183D2B" : "#FFFFFF"}
                strokeWidth={isSelected ? "2.4" : isHovered ? "2" : "1.15"}
                strokeLinejoin="round"
              >
                <title>{`${st.name} (${distCount} Districts)`}</title>
              </path>
            );
          })}
        </svg>

        {/* Live Floating Info Panel with Smooth Transition */}
        <div
          aria-live="polite"
          className="mt-4 w-full sm:mt-0 sm:absolute sm:bottom-3 sm:right-3 sm:w-72"
        >
          <AnimatePresence mode="wait">
            {activeStateRecord ? (
              <motion.div
                key={activeStateRecord.slug}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.2, ease: EASE_PREMIUM }}
                className="rounded-xl border border-[#D5B66A]/60 bg-[#FFFFFF] p-4 shadow-card"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="font-heading text-sm font-bold text-[#202A24]">
                      {activeStateRecord.name}
                    </span>
                    {activeStateRecord.nativeName && (
                      <p className="text-[11px] font-medium text-[#4B574E]">
                        {activeStateRecord.nativeName}
                      </p>
                    )}
                  </div>
                  <span className="shrink-0 rounded-full border border-[#E5E9E1] bg-[#F7F8F2] px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#183D2B]">
                    {activeStateRecord.category}
                  </span>
                </div>
                <div className="mt-3 flex items-center justify-between border-t border-[#E5E9E1] pt-2.5 text-xs text-[#4B574E]">
                  <span className="flex items-center gap-1.5">
                    <Building2 className="h-3.5 w-3.5 text-[#183D2B]" aria-hidden="true" />
                    <strong className="text-[#202A24]">
                      {getDistrictCount(activeStateRecord)}
                    </strong>{" "}
                    Districts
                  </span>
                  <span className="flex items-center gap-1.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#183D2B]" aria-hidden="true" />
                    <strong className="text-[#202A24]">
                      {getSchemeCount(activeStateRecord)}
                    </strong>{" "}
                    Schemes
                  </span>
                </div>
                <div className="mt-3">
                  <Link
                    href={`/welfare/${activeStateRecord.slug}`}
                    className="flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#183D2B] px-3 py-2 text-xs font-semibold text-[#FFFFFF] transition-colors hover:bg-[#10291D]"
                  >
                    <span>Open State Directory</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="empty-map-prompt"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="rounded-xl border border-[#E5E9E1] bg-[#FFFFFF] p-3.5 text-center text-xs text-[#4B574E] shadow-sm"
              >
                Hover over or select any State/UT on the map to inspect district offices &amp;
                welfare guides.
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
