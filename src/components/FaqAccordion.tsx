"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { EASE_PREMIUM } from "@/lib/motionTokens";

export interface FaqItem {
  q: string;
  a: string;
}

export default function FaqAccordion({
  items,
  numbered = false,
}: {
  items: FaqItem[];
  numbered?: boolean;
}) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={item.q}
            className={`rounded-2xl border transition-all duration-200 ${
              isOpen
                ? "border-[#183D2B]/25 bg-white shadow-card"
                : "border-[#E5E9E1] bg-white hover:border-[#CFD8C9]"
            }`}
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => setOpenIndex(isOpen ? null : idx)}
              className="flex min-h-[56px] w-full items-center justify-between gap-4 px-5 py-4 text-left font-heading text-base font-semibold text-[#202A24] transition-colors sm:px-6 sm:text-lg"
            >
              <span className="flex items-start gap-3">
                {numbered && (
                  <span className="mt-0.5 shrink-0 font-heading text-sm font-bold text-[#183D2B]">
                    {String(idx + 1).padStart(2, "0")}.
                  </span>
                )}
                <span>{item.q}</span>
              </span>
              <span
                aria-hidden="true"
                className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-200 ${
                  isOpen
                    ? "border-[#D5B66A] bg-[#183D2B] text-[#D5B66A]"
                    : "border-[#E5E9E1] bg-[#F7F8F2] text-[#183D2B]"
                }`}
              >
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.24, ease: EASE_PREMIUM }}
                  className="overflow-hidden"
                >
                  <div className="border-t border-[#E5E9E1] px-5 pb-5 pt-4 text-sm leading-relaxed text-[#68736A] sm:px-6 sm:text-base">
                    {numbered ? item.a : item.a}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
