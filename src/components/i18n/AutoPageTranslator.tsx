"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import {
  getCachedTranslationSync,
  hydrateLangCacheSync,
  isLanguageInCooldown,
  requestBatchTranslations,
} from "@/lib/i18n/clientTranslationStore";
import type { SupportedLang } from "@/lib/i18n/types";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

const SKIP_TAGS = new Set([
  "SCRIPT",
  "STYLE",
  "NOSCRIPT",
  "CODE",
  "PRE",
  "SVG",
  "TEXTAREA",
]);

const STATUS_LABELS: Record<SupportedLang, string> = {
  en: "Translating…",
  ta: "மொழிபெயர்க்கிறது…",
  te: "అనువదిస్తోంది…",
  ml: "വിവർത്തനം ചെയ്യുന്നു…",
  kn: "ಅನುವಾದಿಸಲಾಗುತ್ತಿದೆ…",
  hi: "अनुवाद हो रहा है…",
};

function shouldSkipText(raw: string): boolean {
  const trimmed = raw.trim();
  if (trimmed.length < 2) return true;
  if (/^[\d\s.,:/+\-–—•·|()[\]%₹]+$/.test(trimmed)) return true;
  if (/^(HLP|ENQ|ESM)-\d+[A-Z0-9-]*$/i.test(trimmed)) return true;
  if (/^https?:\/\//i.test(trimmed)) return true;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) return true;
  if (/^[A-Za-z0-9_.-]+\.(webp|png|jpg|jpeg|pdf)$/i.test(trimmed)) return true;
  return false;
}

function isElementExcluded(el: Element | null): boolean {
  if (!el) return true;
  if (SKIP_TAGS.has(el.tagName)) return true;
  if (el.closest("[data-no-translate], .sr-only")) return true;
  return false;
}

interface TextEntry {
  node: Text;
  orig: string;
  leading: string;
  core: string;
  trailing: string;
}

interface PlaceholderEntry {
  el: HTMLInputElement | HTMLTextAreaElement;
  orig: string;
}

export default function AutoPageTranslator() {
  const { lang, ready } = useLanguage();
  const pathname = usePathname() || "/";
  const [showStatusPill, setShowStatusPill] = useState(false);

  // Track original English strings per DOM node safely without altering DOM structure
  const originalTextMap = useRef(new WeakMap<Text, string>());
  const lastAppliedMap = useRef(new WeakMap<Text, string>());
  const originalPlaceholderMap = useRef(
    new WeakMap<HTMLInputElement | HTMLTextAreaElement, string>()
  );
  const isApplyingRef = useRef(false);

  useIsomorphicLayoutEffect(() => {
    if (!ready) return;

    // Clear pre-paint pending mask once synchronous layout translation pass executes
    const clearPendingMask = () => {
      delete document.documentElement.dataset.i18nPending;
    };

    if (pathname.startsWith("/admin")) {
      clearPendingMask();
      setShowStatusPill(false);
      return;
    }

    let cancelled = false;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;
    let pillDelayTimer: ReturnType<typeof setTimeout> | null = null;

    const collectAndApplySync = (): string[] => {
      const root = document.body;
      if (!root) return [];

      // Restore English originals cleanly
      if (lang === "en") {
        isApplyingRef.current = true;
        try {
          const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
          let node = walker.nextNode() as Text | null;
          while (node) {
            const orig = originalTextMap.current.get(node);
            if (orig !== undefined && node.nodeValue !== orig) {
              node.nodeValue = orig;
            }
            lastAppliedMap.current.delete(node);
            node = walker.nextNode() as Text | null;
          }
          root
            .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
              "input[placeholder], textarea[placeholder]"
            )
            .forEach((el) => {
              const origPh = originalPlaceholderMap.current.get(el);
              if (origPh !== undefined && el.placeholder !== origPh) {
                el.placeholder = origPh;
              }
            });
        } finally {
          isApplyingRef.current = false;
        }
        return [];
      }

      // Ensure memory cache is synchronously hydrated
      hydrateLangCacheSync(lang);

      const textEntries: TextEntry[] = [];
      const placeholderEntries: PlaceholderEntry[] = [];
      const missingSet = new Set<string>();

      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode() as Text | null;
      while (node) {
        const parent = node.parentElement;
        if (!isElementExcluded(parent)) {
          const currentVal = node.nodeValue ?? "";
          let orig = originalTextMap.current.get(node);
          const lastApplied = lastAppliedMap.current.get(node);

          // Update recorded original only when React actually changed node content
          if (
            orig === undefined ||
            (lastApplied !== undefined && currentVal !== lastApplied && currentVal !== orig)
          ) {
            orig = currentVal;
            originalTextMap.current.set(node, orig);
          }

          if (!shouldSkipText(orig)) {
            const match = orig.match(/^(\s*)([\s\S]*?)(\s*)$/);
            const leading = match?.[1] ?? "";
            const core = match?.[2] ?? orig.trim();
            const trailing = match?.[3] ?? "";

            if (core && !shouldSkipText(core)) {
              textEntries.push({ node, orig, leading, core, trailing });
              if (!getCachedTranslationSync(lang, core)) {
                missingSet.add(core);
              }
            }
          }
        }
        node = walker.nextNode() as Text | null;
      }

      root
        .querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
          "input[placeholder], textarea[placeholder]"
        )
        .forEach((el) => {
          if (isElementExcluded(el)) return;
          let origPh = originalPlaceholderMap.current.get(el);
          if (origPh === undefined) {
            origPh = el.placeholder;
            originalPlaceholderMap.current.set(el, origPh);
          }
          if (origPh && !shouldSkipText(origPh)) {
            placeholderEntries.push({ el, orig: origPh });
            if (!getCachedTranslationSync(lang, origPh)) {
              missingSet.add(origPh);
            }
          }
        });

      // Apply all synchronous cache hits immediately before paint
      isApplyingRef.current = true;
      try {
        for (const entry of textEntries) {
          const tr = getCachedTranslationSync(lang, entry.core);
          if (tr && tr !== entry.core) {
            const nextVal = `${entry.leading}${tr}${entry.trailing}`;
            if (entry.node.nodeValue !== nextVal) {
              entry.node.nodeValue = nextVal;
            }
            lastAppliedMap.current.set(entry.node, nextVal);
          }
        }
        for (const ph of placeholderEntries) {
          const tr = getCachedTranslationSync(lang, ph.orig);
          if (tr && ph.el.placeholder !== tr) {
            ph.el.placeholder = tr;
          }
        }
      } finally {
        isApplyingRef.current = false;
      }

      return Array.from(missingSet);
    };

    const fetchMissingBatch = async (missing: string[]) => {
      if (cancelled || lang === "en" || missing.length === 0 || isLanguageInCooldown(lang)) {
        setShowStatusPill(false);
        return;
      }

      // Show pill only if network lookup takes >350ms so fast transitions don't blink
      if (pillDelayTimer) clearTimeout(pillDelayTimer);
      pillDelayTimer = setTimeout(() => {
        if (!cancelled) setShowStatusPill(true);
      }, 350);

      try {
        await requestBatchTranslations(lang, missing);
        if (!cancelled) {
          // Re-apply freshly cached translations immediately
          collectAndApplySync();
        }
      } finally {
        if (pillDelayTimer) clearTimeout(pillDelayTimer);
        if (!cancelled) setShowStatusPill(false);
      }
    };

    // Pass 1: Synchronous layout pass (0ms before paint)
    const initialMissing = collectAndApplySync();
    clearPendingMask();

    if (initialMissing.length > 0 && lang !== "en") {
      void fetchMissingBatch(initialMissing);
    } else {
      setShowStatusPill(false);
    }

    const scheduleUncachedFetch = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        if (cancelled || lang === "en") return;
        const missing = collectAndApplySync();
        if (missing.length > 0) {
          void fetchMissingBatch(missing);
        }
      }, 220);
    };

    const isRelevantMutation = (mutation: MutationRecord): boolean => {
      const targetEl =
        mutation.target instanceof Element
          ? mutation.target
          : mutation.target.parentElement;
      if (isElementExcluded(targetEl)) return false;

      if (mutation.type === "characterData") {
        const val = mutation.target.nodeValue ?? "";
        return !shouldSkipText(val);
      }
      if (mutation.type === "childList" && mutation.addedNodes.length > 0) {
        return Array.from(mutation.addedNodes).some((n) => {
          if (n.nodeType === Node.TEXT_NODE) return !shouldSkipText(n.nodeValue ?? "");
          if (n instanceof Element) return !isElementExcluded(n);
          return false;
        });
      }
      return false;
    };

    const observer = new MutationObserver((mutations) => {
      if (isApplyingRef.current || lang === "en") return;
      if (!mutations.some(isRelevantMutation)) return;

      // Apply already-cached strings synchronously via microtask for zero flicker
      queueMicrotask(() => {
        if (cancelled || isApplyingRef.current) return;
        const stillMissing = collectAndApplySync();
        if (stillMissing.length > 0 && !isLanguageInCooldown(lang)) {
          scheduleUncachedFetch();
        }
      });
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true,
      characterData: true,
    });

    return () => {
      cancelled = true;
      if (debounceTimer) clearTimeout(debounceTimer);
      if (pillDelayTimer) clearTimeout(pillDelayTimer);
      observer.disconnect();
    };
  }, [lang, pathname, ready]);

  if (!showStatusPill || lang === "en") return null;

  return (
    <div
      data-no-translate
      aria-live="polite"
      className="no-print fixed bottom-16 right-4 z-40 rounded-full border border-[#D8BC72] bg-[#183D2B] px-3.5 py-1.5 text-xs font-semibold text-white shadow-lg md:bottom-4"
    >
      {STATUS_LABELS[lang] ?? STATUS_LABELS.en}
    </div>
  );
}
