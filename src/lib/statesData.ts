export type SchemeCategory = "pension" | "health" | "education" | "jobs" | "state";
export type SchemeScope = "Central" | "State";

export interface WelfareScheme {
  slug: string;
  name: string;
  category: SchemeCategory;
  scope: SchemeScope;
  summary: string;
  href: string;
}

export interface StateStats {
  schemeCount: number;
  zsbCount: number | null;
}

export interface WelfareState {
  slug: string;
  name: string;
  nativeName: string;
  image: string;
  stats: StateStats;
  schemes: WelfareScheme[];
  fallback?: boolean;
}

const centralSchemes: WelfareScheme[] = [
  {
    slug: "sparsh-pension",
    name: "SPARSH Pension",
    category: "pension",
    scope: "Central",
    summary: "Official defence pension portal for pension services, DLC submission, and pensioner records.",
    href: "https://sparsh.defencepension.gov.in/",
  },
  {
    slug: "echs-smart-card",
    name: "ECHS Smart Card",
    category: "health",
    scope: "Central",
    summary: "Explore ECHS membership, 64-KB smart card guidelines, and cashless treatment at polyclinics.",
    href: "https://www.echs.gov.in/",
  },
  {
    slug: "pm-scholarship",
    name: "Prime Minister's Scholarship Scheme",
    category: "education",
    scope: "Central",
    summary: "Scholarship funding via KSB for eligible wards and widows of ex-servicemen pursuing professional degrees.",
    href: "https://ksb.gov.in/",
  },
];

const stateGuidance: WelfareScheme[] = [
  {
    slug: "state-sainik-welfare-board",
    name: "State Sainik Welfare Board",
    category: "state",
    scope: "State",
    summary: "Connect with the Rajya Sainik Board (RSB) and your district ZSWO office for localized assistance.",
    href: "/contact",
  },
  {
    slug: "state-grants-ex-gratia",
    name: "State Grants & Ex-Gratia",
    category: "state",
    scope: "State",
    summary: "Inquire about state-level cash assistance, marriage grants, funeral relief, and penury funds.",
    href: "/contact",
  },
  {
    slug: "state-jobs-reservations",
    name: "Employment & Resettlement Quotas",
    category: "jobs",
    scope: "State",
    summary: "Review horizontal reservation quotas in state public service commissions and security board vacancies.",
    href: "/contact",
  },
];

// Top 10 Major Veteran States in India
const states: WelfareState[] = [
  {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    nativeName: "தமிழ்நாடு",
    image: "/AirForce.webp",
    stats: { schemeCount: 6, zsbCount: 38 },
    schemes: [
      ...centralSchemes,
      {
        slug: "tn-amalgamated-fund",
        name: "TN Amalgamated Welfare Fund",
        category: "state",
        scope: "State",
        summary: "Special assistance for daughter's marriage, funeral grants, and housing plot concessions in TN.",
        href: "https://www.tn.gov.in/exservicemen/",
      },
      ...stateGuidance.slice(1),
    ],
  },
  {
    slug: "karnataka",
    name: "Karnataka",
    nativeName: "ಕರ್ನಾಟಕ",
    image: "/banners/login-veteran.webp",
    stats: { schemeCount: 6, zsbCount: 31 },
    schemes: [
      ...centralSchemes,
      {
        slug: "ka-sainik-welfare",
        name: "Department of Sainik Welfare Karnataka",
        category: "state",
        scope: "State",
        summary: "State educational incentive awards for SSLC/PUC students and KPSC Group C & D job quotas.",
        href: "https://sainikwelfare.karnataka.gov.in/",
      },
      ...stateGuidance.slice(1),
    ],
  },
  {
    slug: "punjab",
    name: "Punjab",
    nativeName: "ਪੰਜਾਬ",
    image: "/banners/welfare-updates.webp",
    stats: { schemeCount: 6, zsbCount: 23 },
    schemes: [
      ...centralSchemes,
      {
        slug: "punjab-rakhya-sainik",
        name: "Punjab Defence Services Welfare",
        category: "state",
        scope: "State",
        summary: "Guardian of Governance support, gallantry award pensions, and direct ex-gratia relief.",
        href: "https://dswp.punjab.gov.in/",
      },
      ...stateGuidance.slice(1),
    ],
  },
  {
    slug: "rajasthan",
    name: "Rajasthan",
    nativeName: "राजस्थान",
    image: "/banners/login-veteran.webp",
    stats: { schemeCount: 6, zsbCount: 33 },
    schemes: [
      ...centralSchemes,
      {
        slug: "rajasthan-sainik-kalyan",
        name: "Rajasthan Sainik Kalyan Vibhag",
        category: "state",
        scope: "State",
        summary: "Agricultural land allotment priority, state pension supplements, and RPSC job reservation.",
        href: "https://sainikkalyan.rajasthan.gov.in/",
      },
      ...stateGuidance.slice(1),
    ],
  },
  {
    slug: "maharashtra",
    name: "Maharashtra",
    nativeName: "महाराष्ट्र",
    image: "/navy.webp",
    stats: { schemeCount: 6, zsbCount: 36 },
    schemes: [
      ...centralSchemes,
      {
        slug: "maharashtra-sainik-kalyan",
        name: "Maha Sainik Kalyan Vibhag",
        category: "state",
        scope: "State",
        summary: "Self-employment loans, MPSC civil services reservation, and property tax concessions.",
        href: "https://mahasainik.maharashtra.gov.in/",
      },
      ...stateGuidance.slice(1),
    ],
  },
  {
    slug: "kerala",
    name: "Kerala",
    nativeName: "കേരളം",
    image: "/navy.webp",
    stats: { schemeCount: 6, zsbCount: 14 },
    schemes: [
      ...centralSchemes,
      {
        slug: "kerala-sainik-welfare",
        name: "Sainik Welfare Department Kerala",
        category: "state",
        scope: "State",
        summary: "Financial aid for destitute ESM, marriage assistance, and KEXCON resettlement opportunities.",
        href: "https://sainikwelfare.kerala.gov.in/",
      },
      ...stateGuidance.slice(1),
    ],
  },
  {
    slug: "haryana",
    name: "Haryana",
    nativeName: "हरियाणा",
    image: "/banners/login-veteran.webp",
    stats: { schemeCount: 6, zsbCount: 22 },
    schemes: [
      ...centralSchemes,
      {
        slug: "haryana-sainik-ardh-sainik",
        name: "Haryana Sainik & Ardh Sainik Welfare",
        category: "state",
        scope: "State",
        summary: "Enhanced financial assistance for World War II veterans, widows, and HSSC reservation norms.",
        href: "https://hryasw.gov.in/",
      },
      ...stateGuidance.slice(1),
    ],
  },
  {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
    nativeName: "उत्तर प्रदेश",
    image: "/banners/welfare-updates.webp",
    stats: { schemeCount: 6, zsbCount: 75 },
    schemes: [
      ...centralSchemes,
      {
        slug: "up-sainik-kalyan",
        name: "UP Sainik Kalyan Nigam",
        category: "state",
        scope: "State",
        summary: "District ZSB welfare grants, UPPSC civil post reservation, and dependent education aid.",
        href: "https://sainikkalyan.up.gov.in/",
      },
      ...stateGuidance.slice(1),
    ],
  },
  {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    nativeName: "हिमाचल प्रदेश",
    image: "/banners/login-veteran.webp",
    stats: { schemeCount: 6, zsbCount: 12 },
    schemes: [
      ...centralSchemes,
      {
        slug: "hp-sainik-welfare",
        name: "HP Sainik Welfare Department",
        category: "state",
        scope: "State",
        summary: "Old age pension for non-pensioners, war jagir allowance, and special state employment cells.",
        href: "https://sainikwelfare.hp.gov.in/",
      },
      ...stateGuidance.slice(1),
    ],
  },
  {
    slug: "uttarakhand",
    name: "Uttarakhand",
    nativeName: "उत्तराखंड",
    image: "/banners/welfare-updates.webp",
    stats: { schemeCount: 6, zsbCount: 13 },
    schemes: [
      ...centralSchemes,
      {
        slug: "uk-sainik-kalyan",
        name: "Uttarakhand Sainik Kalyan Nideshalaya",
        category: "state",
        scope: "State",
        summary: "Soldier welfare funds, Uttarakhand Veer Chandra Singh Garhwali assistance, and local grants.",
        href: "https://sainikkalyan.uk.gov.in/",
      },
      ...stateGuidance.slice(1),
    ],
  },
];

export const indianStatesAndUTs = [
  "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat", "Haryana", "Himachal Pradesh", "Jharkhand",
  "Karnataka", "Kerala", "Madhya Pradesh", "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab",
  "Rajasthan", "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
  "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu", "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry",
];

export const featuredStates = states;

export function getWelfareState(slug: string): WelfareState | undefined {
  const known = states.find((state) => state.slug === slug);
  if (known) return known;

  const name = indianStatesAndUTs.find(
    (stateName) =>
      stateName.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") === slug
  );
  if (!name) return undefined;

  return {
    slug,
    name,
    nativeName: "",
    image: "/banners/welfare-updates.webp",
    stats: { schemeCount: centralSchemes.length + stateGuidance.length, zsbCount: null },
    schemes: [...centralSchemes, ...stateGuidance],
    fallback: true,
  };
}