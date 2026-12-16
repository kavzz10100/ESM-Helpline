"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useState,
} from "react";
import { DICTIONARIES, type TranslationDict } from "@/lib/i18n/dictionaries";
import { hydrateLangCacheSync } from "@/lib/i18n/clientTranslationStore";
import { isSupportedLang, type SupportedLang } from "@/lib/i18n/types";

interface LanguageContextValue {
  lang: SupportedLang;
  setLang: (next: SupportedLang) => void;
  t: TranslationDict;
  ready: boolean;
}

const STORAGE_KEY = "esm_preferred_lang";

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

function readSavedLangSync(): SupportedLang {
  if (typeof window === "undefined") return "en";
  try {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (isSupportedLang(saved)) return saved;
    const match = document.cookie.match(/(?:^|;\s*)esm_lang=([^;]+)/);
    const cookieLang = match?.[1] ? decodeURIComponent(match[1]) : null;
    if (isSupportedLang(cookieLang)) return cookieLang;
  } catch {
    // Ignore storage access issues
  }
  return "en";
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: DICTIONARIES.en,
  ready: false,
});

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<SupportedLang>("en");
  const [ready, setReady] = useState(false);

  // Hydrate saved language & memory translation cache synchronously before first paint
  useIsomorphicLayoutEffect(() => {
    const saved = readSavedLangSync();
    if (saved !== "en") {
      hydrateLangCacheSync(saved);
    }
    document.documentElement.lang = saved;
    setLangState(saved);
    setReady(true);
  }, []);

  const setLang = useCallback((next: SupportedLang) => {
    if (next !== "en") {
      hydrateLangCacheSync(next);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
      document.cookie = `esm_lang=${next}; path=/; max-age=31536000; SameSite=Lax`;
    } catch {
      // Ignore storage access issues
    }
    document.documentElement.lang = next;
    delete document.documentElement.dataset.i18nPending;
    setLangState(next);
  }, []);

  const value = useMemo(
    () => ({
      lang,
      setLang,
      t: DICTIONARIES[lang] ?? DICTIONARIES.en,
      ready,
    }),
    [lang, setLang, ready]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  return useContext(LanguageContext);
}
