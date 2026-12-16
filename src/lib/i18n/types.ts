export type SupportedLang = "en" | "ta" | "te" | "ml" | "kn" | "hi";

export interface LanguageOption {
  code: SupportedLang;
  nativeLabel: string;
  shortLabel: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en", nativeLabel: "English", shortLabel: "EN" },
  { code: "ta", nativeLabel: "தமிழ்", shortLabel: "தமிழ்" },
  { code: "te", nativeLabel: "తెలుగు", shortLabel: "తెలుగు" },
  { code: "ml", nativeLabel: "മലയാളം", shortLabel: "മലയാളം" },
  { code: "kn", nativeLabel: "ಕನ್ನಡ", shortLabel: "ಕನ್ನಡ" },
  { code: "hi", nativeLabel: "हिन्दी", shortLabel: "हिन्दी" },
];

export const isSupportedLang = (v: unknown): v is SupportedLang =>
  v === "en" ||
  v === "ta" ||
  v === "te" ||
  v === "ml" ||
  v === "kn" ||
  v === "hi";
