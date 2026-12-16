import type { SupportedLang } from "./types";

type TargetLang = Exclude<SupportedLang, "en">;

/**
 * Known defence/welfare acronyms and proper terms mapped strictly into pure
 * native target script so machine translation never leaves mixed English words.
 */
const TERM_GLOSSARY: Record<string, Record<TargetLang, string>> = {
  "ESM Network": {
    ta: "ஈஎஸ்எம் நெட்வொர்க்",
    te: "ఈఎస్ఎం నెట్‌వర్క్",
    ml: "ഇഎസ്എം നെറ്റ്‌വർക്ക്",
    kn: "ಇಎಸ್ಎಂ ನೆಟ್‌ವರ್ಕ್",
    hi: "ईएसएम नेटवर्क",
  },
  "Jeevan Pramaan": {
    ta: "ஜீவன் பிரமான்",
    te: "జీవన్ ప్రమాణ్",
    ml: "ജീവൻ പ്രമാൺ",
    kn: "ಜೀವನ್ ಪ್ರಮಾಣ್",
    hi: "जीवन प्रमाण",
  },
  SPARSH: {
    ta: "ஸ்பர்ஷ்",
    te: "స్పర్శ్",
    ml: "സ്പർശ്",
    kn: "ಸ್ಪರ್ಶ್",
    hi: "स्पर्श",
  },
  ECHS: {
    ta: "இசிஎச்எஸ்",
    te: "ఈసీహెచ్ఎస్",
    ml: "ഇസിഎച്ച്എസ്",
    kn: "ಇಸಿಎಚ್ಎಸ್",
    hi: "ईसीएचएस",
  },
  PCDA: {
    ta: "பிசிடிஏ",
    te: "పీసీడీఏ",
    ml: "പിസിഡിഎ",
    kn: "ಪಿಸಿಡಿಎ",
    hi: "पीसीडीए",
  },
  KSB: {
    ta: "கேஎஸ்பி",
    te: "కేఎస్బీ",
    ml: "കെഎസ്ബി",
    kn: "ಕೆಎಸ್‌ಬಿ",
    hi: "केएसबी",
  },
  RSB: {
    ta: "ஆர்எஸ்பி",
    te: "ఆర్ఎస్బీ",
    ml: "ആർഎസ്ബി",
    kn: "ಆರ್‌ಎಸ್‌ಬಿ",
    hi: "आरएसबी",
  },
  ZSWOs: {
    ta: "மாவட்ட சைனிக் நல அலுவலகங்கள்",
    te: "జిల్లా సైనిక్ సంక్షేమ కార్యాలయాలు",
    ml: "ജില്ലാ സൈനിക് ക്ഷേമ ഓഫീസുകൾ",
    kn: "ಜಿಲ್ಲಾ ಸೈನಿಕ್ ಕಲ್ಯಾಣ ಕಚೇರಿಗಳು",
    hi: "ज़िला सैनिक कल्याण कार्यालय",
  },
  ZSWO: {
    ta: "மாவட்ட சைனிக் நல அலுவலகம்",
    te: "జిల్లా సైనిక్ సంక్షేమ కార్యాలయం",
    ml: "ജില്ലാ സൈനിക് ക്ഷേമ ഓഫീസ്",
    kn: "ಜಿಲ್ಲಾ ಸೈನಿಕ್ ಕಲ್ಯಾಣ ಕಚೇರಿ",
    hi: "ज़िला सैनिक कल्याण कार्यालय",
  },
  CAPF: {
    ta: "சிஏபிஎஃப்",
    te: "సీఏపీఎఫ్",
    ml: "സിഎപിഎഫ്",
    kn: "ಸಿಎಪಿಎಫ್",
    hi: "सीएपीएफ",
  },
  CRPF: {
    ta: "சிஆர்பிஎஃப்",
    te: "సీఆర్పీఎఫ్",
    ml: "സിആർപിഎഫ്",
    kn: "ಸಿಆರ್‌ಪಿಎಫ್",
    hi: "सीआरपीएफ",
  },
  BSF: {
    ta: "பிஎஸ்எஃப்",
    te: "బీఎస్ఎఫ్",
    ml: "ബിഎസ്എഫ്",
    kn: "ಬಿಎಸ್ಎಫ್",
    hi: "बीएसएफ",
  },
  CISF: {
    ta: "சிஐஎஸ்எஃப்",
    te: "సీఐఎస్ఎఫ్",
    ml: "സിഐഎസ്എഫ്",
    kn: "ಸಿಐಎಸ್ಎಫ್",
    hi: "सीआईएसएफ",
  },
  ITBP: {
    ta: "ஐடிபிபி",
    te: "ఐటీబీపీ",
    ml: "ഐടിബിപി",
    kn: "ಐಟಿಬಿಪಿ",
    hi: "आईटीबीपी",
  },
  SSB: {
    ta: "எஸ்எஸ்பி",
    te: "ఎస్ఎస్బీ",
    ml: "എസ്എസ്ബി",
    kn: "ಎಸ್‌ಎಸ್‌ಬಿ",
    hi: "एसएसबी",
  },
  NAVPEN: {
    ta: "நாவ்பென்",
    te: "నావ్‌పెన్",
    ml: "നാവ്പെൻ",
    kn: "ನಾವ್‌ಪೆನ್",
    hi: "नावपेन",
  },
  AFRO: {
    ta: "ஏஎஃப்ஆர்ஓ",
    te: "ఏఎఫ్ఆర్ఓ",
    ml: "എഎഫ്ആർഒ",
    kn: "ಎಎಫ್‌ಆರ್‌ಒ",
    hi: "एएफआरओ",
  },
  DESW: {
    ta: "டிஇஎஸ்டபிள்யூ",
    te: "డీఈఎస్‌డబ్ల్యూ",
    ml: "ഡിഇഎസ്‌ഡബ്ല്യു",
    kn: "ಡಿಇಎಸ್‌ಡಬ್ಲ್ಯು",
    hi: "डीईएसडब्ल्यू",
  },
  DGR: {
    ta: "டிஜிஆர்",
    te: "డీజీఆర్",
    ml: "ഡിജിആർ",
    kn: "ಡಿಜಿಆರ್",
    hi: "डीजीआर",
  },
  WARB: {
    ta: "டபிள்யூஏஆர்பி",
    te: "డబ్ల్యూఏఆర్‌బీ",
    ml: "ഡബ്ല്യുഎആർബി",
    kn: "ಡಬ್ಲ್ಯುಎಆರ್‌ಬಿ",
    hi: "डब्ल्यूएआरबी",
  },
  PPOs: {
    ta: "பிபிஓக்கள்",
    te: "పీపీఓలు",
    ml: "പിപിഒകൾ",
    kn: "ಪಿಪಿಒಗಳು",
    hi: "पीपीओ",
  },
  PPO: {
    ta: "பிபிஓ",
    te: "పీపీఓ",
    ml: "പിപിഒ",
    kn: "ಪಿಪಿಒ",
    hi: "पीपीओ",
  },
  NOK: {
    ta: "நெருங்கிய உறவினர்",
    te: "సమీప బంధువు",
    ml: "അടുത്ത ബന്ധു",
    kn: "ಸಮೀಪದ ಬಂಧು",
    hi: "निकटतम परिजन",
  },
  DLC: {
    ta: "டிஎல்சி",
    te: "డీఎల్సీ",
    ml: "ഡിഎൽസി",
    kn: "ಡಿಎಲ್‌ಸಿ",
    hi: "डीएलसी",
  },
  OTPs: {
    ta: "ஓடிபிகள்",
    te: "ఓటీపీలు",
    ml: "ഒടിപികൾ",
    kn: "ಒಟಿಪಿಗಳು",
    hi: "ओटीपी",
  },
  OTP: {
    ta: "ஓடிபி",
    te: "ఓటీపీ",
    ml: "ഒടിപി",
    kn: "ಒಟಿಪಿ",
    hi: "ओटीपी",
  },
  PINs: {
    ta: "பின்கள்",
    te: "పిన్‌లు",
    ml: "പിന്നുകൾ",
    kn: "ಪಿನ್‌ಗಳು",
    hi: "पिन",
  },
  PIN: {
    ta: "பின்",
    te: "పిన్",
    ml: "പിൻ",
    kn: "ಪಿನ್",
    hi: "पिन",
  },
  DOB: {
    ta: "பிறந்த தேதி",
    te: "పుట్టిన తేదీ",
    ml: "ജനനത്തീയതി",
    kn: "ಜನ್ಮ ದಿನಾಂಕ",
    hi: "जन्म तिथि",
  },
  FAQs: {
    ta: "அடிக்கடி கேட்கப்படும் கேள்விகள்",
    te: "తరచుగా అడిగే ప్రశ్నలు",
    ml: "പതിവ് ചോദ്യങ്ങൾ",
    kn: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    hi: "सामान्य प्रश्न",
  },
  FAQ: {
    ta: "அடிக்கடி கேட்கப்படும் கேள்வி",
    te: "తరచుగా అడిగే ప్రశ్న",
    ml: "പതിവ് ചോദ്യം",
    kn: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆ",
    hi: "सामान्य प्रश्न",
  },
  ESM: {
    ta: "ஈஎஸ்எம்",
    te: "ఈఎస్ఎం",
    ml: "ഇഎസ്എം",
    kn: "ಇಎಸ್ಎಂ",
    hi: "ईएसएम",
  },
  MoD: {
    ta: "பாதுகாப்பு அமைச்சகம்",
    te: "రక్షణ మంత్రిత్వ శాఖ",
    ml: "പ്രതിരോധ മന്ത്രാലയം",
    kn: "ರಕ್ಷಣಾ ಸಚಿವಾಲಯ",
    hi: "रक्षा मंत्रालय",
  },
  MHA: {
    ta: "உள்துறை அமைச்சகம்",
    te: "హోం మంత్రిత్వ శాఖ",
    ml: "ആഭ്യന്തര മന്ത്രാലയം",
    kn: "ಗೃಹ ಸಚಿವಾಲಯ",
    hi: "गृह मंत्रालय",
  },
  WhatsApp: {
    ta: "வாட்ஸ்அப்",
    te: "వాట్సాప్",
    ml: "വാട്ട്‌സ്ആപ്പ്",
    kn: "ವಾಟ್ಸಾಪ್",
    hi: "व्हाट्सएप",
  },
  DigiLocker: {
    ta: "டிஜிலாக்கர்",
    te: "డిజీలాకర్",
    ml: "ഡിജിലോക്കർ",
    kn: "ಡಿಜಿಲಾಕರ್",
    hi: "डिजिलॉकर",
  },
  Aadhaar: {
    ta: "ஆதார்",
    te: "ఆధార్",
    ml: "ആധാർ",
    kn: "ಆಧಾರ್",
    hi: "आधार",
  },
  UMANG: {
    ta: "உமங்",
    te: "ఉమంగ్",
    ml: "ഉമംഗ്",
    kn: "ಉಮಂಗ್",
    hi: "उमंग",
  },
  UTs: {
    ta: "யூனியன் பிரதேசங்கள்",
    te: "కేంద్రపాలిత ప్రాంతాలు",
    ml: "കേന്ദ്രഭരണ പ്രദേശങ്ങൾ",
    kn: "ಕೇಂದ್ರಾಡಳಿತ ಪ್ರದೇಶಗಳು",
    hi: "केंद्र शासित प्रदेश",
  },
  PDF: {
    ta: "பிடிஎஃப்",
    te: "పీడీఎఫ్",
    ml: "പിഡിഎഫ്",
    kn: "ಪಿಡಿಎಫ್",
    hi: "पीडीएफ",
  },
  SMS: {
    ta: "எஸ்எம்எஸ்",
    te: "ఎస్ఎంఎస్",
    ml: "എസ്എംഎസ്",
    kn: "എസ്ಎಂಎಸ್",
    hi: "एसएमएस",
  },
  ATM: {
    ta: "ஏடிஎம்",
    te: "ఏటీఎం",
    ml: "എടിഎം",
    kn: "ಎಟಿಎಂ",
    hi: "एटीएम",
  },
  KYC: {
    ta: "கேஒய்சி",
    te: "కేవైసీ",
    ml: "കെവൈസി",
    kn: "ಕೆವೈಸಿ",
    hi: "केवाईसी",
  },
  PAN: {
    ta: "பான்",
    te: "పాన్",
    ml: "പാൻ",
    kn: "ಪ್ಯಾನ್",
    hi: "पैन",
  },
  UIDAI: {
    ta: "யுஐடிஏஐ",
    te: "యూఐడీఏఐ",
    ml: "യുഐഡിഎഐ",
    kn: "ಯುಐಡಿಎಐ",
    hi: "यूआईडीएआई",
  },
};

const LETTER_NAMES: Record<TargetLang, Record<string, string>> = {
  ta: {
    A: "ஏ", B: "பி", C: "சி", D: "டி", E: "இ", F: "எஃப்", G: "ஜி", H: "எச்",
    I: "ஐ", J: "ஜே", K: "கே", L: "எல்", M: "எம்", N: "என்", O: "ஓ", P: "பி",
    Q: "க்யூ", R: "ஆர்", S: "எஸ்", T: "டி", U: "யு", V: "வி", W: "டபிள்யூ",
    X: "எக்ஸ்", Y: "ஒய்", Z: "இசட்",
  },
  te: {
    A: "ఏ", B: "బీ", C: "సీ", D: "డీ", E: "ఈ", F: "ఎఫ్", G: "జీ", H: "హెచ్",
    I: "ఐ", J: "జే", K: "కే", L: "ఎల్", M: "ఎం", N: "ఎన్", O: "ఓ", P: "పీ",
    Q: "క్యూ", R: "ఆర్", S: "ఎస్", T: "టీ", U: "యూ", V: "వీ", W: "డబ్ల్యూ",
    X: "ఎక్స్", Y: "వై", Z: "జెడ్",
  },
  ml: {
    A: "എ", B: "ബി", C: "സി", D: "ഡി", E: "ഇ", F: "എഫ്", G: "ജി", H: "എച്ച്",
    I: "ഐ", J: "ജെ", K: "കെ", L: "എൽ", M: "എം", N: "എൻ", O: "ഒ", P: "പി",
    Q: "ക്യു", R: "ആർ", S: "എസ്", T: "ടി", U: "യു", V: "വി", W: "ഡബ്ല്യു",
    X: "എക്സ്", Y: "വൈ", Z: "ഇസഡ്",
  },
  kn: {
    A: "ಎ", B: "ಬಿ", C: "ಸಿ", D: "ಡಿ", E: "ಇ", F: "ಎಫ್", G: "ಜಿ", H: "ಎಚ್",
    I: "ಐ", J: "ಜೆ", K: "ಕೆ", L: "ಎಲ್", M: "ಎಂ", N: "ಎನ್", O: "ಒ", P: "ಪಿ",
    Q: "ಕ್ಯೂ", R: "ಆರ್", S: "ಎಸ್", T: "ಟಿ", U: "ಯು", V: "ವಿ", W: "ಡಬ್ಲ್ಯು",
    X: "ಎಕ್ಸ್", Y: "ವೈ", Z: "ಝಡ್",
  },
  hi: {
    A: "ए", B: "बी", C: "सी", D: "डी", E: "ई", F: "एफ", G: "जी", H: "एच",
    I: "आई", J: "जे", K: "के", L: "एल", M: "एम", N: "एन", O: "ओ", P: "पी",
    Q: "क्यू", R: "आर", S: "एस", T: "टी", U: "यू", V: "वी", W: "डब्ल्यू",
    X: "एक्स", Y: "वाई", Z: "ज़ेड",
  },
};

const KB_LABEL: Record<TargetLang, string> = {
  ta: "கேபி",
  te: "కేబీ",
  ml: "കെബി",
  kn: "ಕೆಬಿ",
  hi: "केबी",
};

const MB_LABEL: Record<TargetLang, string> = {
  ta: "எம்பி",
  te: "ఎంబీ",
  ml: "എംബി",
  kn: "ಎಂಬಿ",
  hi: "एमबी",
};

const SORTED_GLOSSARY_KEYS = Object.keys(TERM_GLOSSARY).sort(
  (a, b) => b.length - a.length
);

function escapeRegExp(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function spellAcronym(word: string, lang: TargetLang): string {
  const table = LETTER_NAMES[lang];
  return Array.from(word)
    .map((ch) => table[ch] ?? ch)
    .join("");
}

/**
 * Normalizes translated text so stray English defence acronyms and units
 * are converted to the pure target script while keeping URLs, emails, and IDs.
 */
export function enforcePureTargetScript(
  translated: string,
  lang: SupportedLang
): string {
  if (lang === "en" || !translated) return translated;

  // Protect URLs, bare domains, emails, and request/reference IDs
  const protectedTokens: string[] = [];
  let text = translated.replace(
    /(https?:\/\/[^\s)]+|[^\s@]+@[^\s@]+\.[^\s@]+|\b(?:HLP|ENQ|ESM)-[A-Z0-9-]+\b|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:gov\.in|nic\.in|org\.in|vercel\.app|pdf|webp|png|jpg|jpeg)\b)/gi,
    (match) => {
      const idx = protectedTokens.push(match) - 1;
      return `\u0000P${idx}\u0000`;
    }
  );

  // Convert size units attached to digits cleanly (e.g. 64KB -> 64 केबी)
  text = text.replace(/(\d+)\s*KB\b/gi, `$1 ${KB_LABEL[lang]}`);
  text = text.replace(/(\d+)\s*MB\b/gi, `$1 ${MB_LABEL[lang]}`);

  // Replace known defence / welfare terms strictly in target script
  for (const term of SORTED_GLOSSARY_KEYS) {
    const replacement = TERM_GLOSSARY[term][lang];
    const pattern = new RegExp(`(^|[^A-Za-z0-9])${escapeRegExp(term)}(?=[^A-Za-z0-9]|$)`, "gi");
    text = text.replace(pattern, `$1${replacement}`);
  }

  // Convert any remaining standalone all-caps Latin acronyms (2-8 chars) to script letters
  text = text.replace(/(^|[^A-Za-z])([A-Z]{2,8})(?=[^A-Za-z]|$)/g, (_m, prefix, abbr: string) => {
    return `${prefix}${spellAcronym(abbr, lang)}`;
  });

  // Restore protected URLs, emails, and reference IDs untouched
  // eslint-disable-next-line no-control-regex
  text = text.replace(/\u0000P(\d+)\u0000/g, (_m, idxStr) => {
    return protectedTokens[Number(idxStr)] ?? "";
  });

  return text;
}

const STALE_ENGLISH_MARKERS =
  /\b(ESM Network|SPARSH|ECHS|CAPF|CRPF|OTP|PPO|DLC|KSB|PCDA|ZSWO|RSB|Request ID|FAQ|UTs)\b/;

/**
 * Checks whether a previously cached v2 translation string still has stray
 * English acronyms from before script-purity enforcement was added.
 */
export function hasStaleMixedEnglish(lang: SupportedLang, val: string): boolean {
  if (lang === "en") return false;
  // Ignore URLs and reference codes
  if (/^https?:\/\//i.test(val) || /[^\s@]+@[^\s@]+/.test(val)) return false;
  return STALE_ENGLISH_MARKERS.test(val);
}
