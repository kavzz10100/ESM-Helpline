"use client";

import { useEffect, useRef, useState } from "react";
import { Check, ChevronDown, Globe } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n/types";

export default function LanguageSwitcher({
  variant = "desktop",
}: {
  variant?: "desktop" | "mobile";
}) {
  const { lang, setLang, t } = useLanguage();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const current =
    SUPPORTED_LANGUAGES.find((l) => l.code === lang) ?? SUPPORTED_LANGUAGES[0];

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: PointerEvent) => {
      if (
        containerRef.current &&
        e.target instanceof Node &&
        !containerRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  if (variant === "mobile") {
    return (
      <div data-no-translate className="rounded-[10px] border border-[#294C38] bg-[#10291D]/80 p-3">
        <p className="mb-2 flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#D8BC72]">
          <Globe className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{t.nav.language}</span>
        </p>
        <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-3">
          {SUPPORTED_LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                onClick={() => setLang(item.code)}
                aria-pressed={active}
                className={`min-h-[40px] whitespace-nowrap rounded-[8px] px-2.5 py-1.5 text-xs font-bold leading-normal transition-colors ${
                  active
                    ? "bg-[#D8BC72] text-[#10291D]"
                    : "border border-[#294C38] bg-[#183D2B] text-white hover:border-[#D8BC72]"
                }`}
              >
                {item.nativeLabel}
              </button>
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div ref={containerRef} data-no-translate className="relative shrink-0">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={`${t.nav.language}: ${current.nativeLabel}`}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex min-h-[42px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#294C38] bg-[#294C38]/55 px-2.5 py-2 text-xs font-bold leading-normal text-white transition-colors hover:border-[#D8BC72] hover:bg-[#294C38] hover:text-[#D8BC72] sm:px-3"
      >
        <Globe className="h-3.5 w-3.5 shrink-0 text-[#D8BC72]" aria-hidden="true" />
        <span>{current.shortLabel}</span>
        <ChevronDown
          aria-hidden="true"
          className={`h-3 w-3 shrink-0 transition-transform ${open ? "rotate-180 text-[#D8BC72]" : ""}`}
        />
      </button>

      {open && (
        <div
          role="listbox"
          aria-label={t.nav.language}
          className="absolute right-0 top-full z-50 mt-2 w-40 rounded-[12px] border border-[#294C38] bg-[#183D2B] p-1.5 shadow-xl"
        >
          {SUPPORTED_LANGUAGES.map((item) => {
            const active = item.code === lang;
            return (
              <button
                key={item.code}
                type="button"
                role="option"
                aria-selected={active}
                onClick={() => {
                  setLang(item.code);
                  setOpen(false);
                }}
                className={`flex min-h-[40px] w-full items-center justify-between whitespace-nowrap rounded-lg px-3 py-2 text-left text-xs font-semibold leading-normal transition-colors ${
                  active
                    ? "bg-[#294C38] text-[#D8BC72]"
                    : "text-white hover:bg-[#294C38]/70 hover:text-[#D8BC72]"
                }`}
              >
                <span>{item.nativeLabel}</span>
                {active && <Check className="h-3.5 w-3.5 shrink-0 text-[#D8BC72]" aria-hidden="true" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
