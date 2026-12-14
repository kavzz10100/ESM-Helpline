"use client";

import { useId, useState } from "react";
import { ChevronDown } from "lucide-react";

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
  const baseId = useId();

  return (
    <div className="space-y-3">
      {items.map((item, idx) => {
        const isOpen = openIndex === idx;
        const panelId = `${baseId}-panel-${idx}`;
        const triggerId = `${baseId}-btn-${idx}`;

        return (
          <div
            key={item.q}
            className={`rounded-2xl border transition-colors duration-200 ${
              isOpen
                ? "border-[#183D2B]/30 bg-white shadow-card"
                : "border-[#E5E9E1] bg-white hover:border-[#CFD8C9]"
            }`}
          >
            <h3>
              <button
                id={triggerId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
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
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors duration-200 ${
                    isOpen
                      ? "border-[#D5B66A] bg-[#183D2B] text-[#E6CB84]"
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
            </h3>

            <div
              id={panelId}
              role="region"
              aria-labelledby={triggerId}
              data-open={isOpen}
              className="faq-answer-panel"
            >
              <div className="faq-answer-inner">
                <div className="border-t border-[#E5E9E1] px-5 pb-5 pt-4 text-base leading-relaxed text-[#4B574E] sm:px-6">
                  {item.a}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
