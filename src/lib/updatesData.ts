export const UPDATE_CATEGORIES = [
  "SPARSH Pension Updates",
  "ECHS Notifications",
  "Kendriya Sainik Board Announcements",
  "Education Grants",
  "Financial Assistance",
  "DGR Employment Updates",
  "State Welfare Announcements",
  "Important Application Deadlines",
] as const;

export type UpdateCategory = (typeof UPDATE_CATEGORIES)[number];

export type UpdateStatus = "published" | "draft" | "archived";

export interface WelfareUpdateRecord {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: UpdateCategory;
  publishedDate: string; // YYYY-MM-DD
  issuingAuthority: string;
  circularReference?: string;
  officialSourceUrl: string;
  pdfUrl?: string;
  lastVerifiedDate: string; // YYYY-MM-DD
  officialCircularText: string;
  esmHelplineSummary: string;
  actionSteps?: string[];
  featured?: boolean;
  status: UpdateStatus;
  updatedAt: string;
}

/**
 * Verified baseline welfare updates & official circulars grounded strictly in
 * official Indian Defence / Ex-Servicemen welfare authorities.
 * Never scrape or publish unverified claims; always separate official authority
 * facts from ESM Helpline Polur's plain-language guidance.
 */
export const defaultWelfareUpdates: WelfareUpdateRecord[] = [
  {
    id: "upd-sparsh-dlc-submission",
    slug: "sparsh-annual-digital-life-certificate-dlc-submission",
    title: "SPARSH Annual Digital Life Certificate (Jeevan Pramaan) Submission Guidelines",
    shortDescription:
      "Official identification requirements for SPARSH-migrated defence pensioners via Jeevan Pramaan Face Authentication, CSC centres, or designated banks.",
    category: "SPARSH Pension Updates",
    publishedDate: "2026-11-01",
    issuingAuthority: "PCDA (Pensions) Prayagraj / SPARSH Portal",
    circularReference: "SPARSH Identification & Life Certificate Advisory",
    officialSourceUrl: "https://sparsh.defencepension.gov.in/",
    pdfUrl: "https://jeevanpramaan.gov.in/",
    lastVerifiedDate: "2026-11-28",
    officialCircularText:
      "Defence pensioners migrated to SPARSH must submit their annual Life Certificate (Digital Life Certificate / Jeevan Pramaan or Manual Life Certificate) when due as shown in their SPARSH profile. When generating a DLC through Jeevan Pramaan, PCDA (P) Prayagraj must be selected as the Sanctioning Authority and 'SPARSH-PCDA (Pensions)' as the Disbursing Agency along with the 12-digit SPARSH PPO number.",
    esmHelplineSummary:
      "Many pensioners mistakenly select their legacy bank instead of SPARSH-PCDA (Pensions) when generating a Jeevan Pramaan DLC, which prevents SPARSH from updating the identification due date. Always check your SPARSH Service Center / Profile SMS confirmation 24–72 hours after submission.",
    actionSteps: [
      "Log in to sparsh.defencepension.gov.in and verify your exact Identification Due Date.",
      "Keep your 12-digit SPARSH PPO number, Aadhaar number, and SPARSH-linked mobile number ready.",
      "Select Sanctioning Authority: Defence — PCDA (P) Prayagraj, and Disbursing Agency: SPARSH-PCDA (Pensions).",
      "Download the Jeevan Pramaan acknowledgement and verify the updated due date inside SPARSH.",
    ],
    featured: true,
    status: "published",
    updatedAt: "2026-11-28T09:00:00.000Z",
  },
  {
    id: "upd-echs-64kb-smart-card",
    slug: "echs-64kb-smart-card-application-and-temporary-slip",
    title: "ECHS 64-KB Smart Card Online Application & Temporary Slip Validity",
    shortDescription:
      "Central Organisation ECHS procedure for online 64-KB smart card registration, dependency verification, and using Temporary Slips at polyclinics.",
    category: "ECHS Notifications",
    publishedDate: "2026-10-18",
    issuingAuthority: "Central Organisation ECHS (Ministry of Defence)",
    circularReference: "ECHS Online Smart Card Portal Guidelines",
    officialSourceUrl: "https://www.echs.gov.in/",
    pdfUrl: "https://echs.sourceinfosys.com/",
    lastVerifiedDate: "2026-11-25",
    officialCircularText:
      "Beneficiaries applying for new or replacement 64-KB ECHS Smart Cards must submit applications online through the official ECHS portal (echs.sourceinfosys.com), upload clear photographs, signatures, PPO/Discharge Book documents, and complete verification through their selected Station Headquarters / Record Office before card printing and collection.",
    esmHelplineSummary:
      "Do not visit third-party cyber centres without verifying what documents they upload. Ensure your dependent's Aadhaar details match your Service Discharge Book and PPO exactly before submitting to avoid OIC / Record Office verification rejection.",
    actionSteps: [
      "Register on echs.sourceinfosys.com using the primary pensioner's service number and mobile number.",
      "Upload clear scanned copies of Discharge Book, PPO, PAN, Aadhaar, and passport photos.",
      "Download the Temporary Slip after fee payment (if applicable) for interim OPD access until the physical 64-KB card arrives.",
    ],
    featured: true,
    status: "published",
    updatedAt: "2026-11-25T10:30:00.000Z",
  },
  {
    id: "upd-ksb-pmss-scholarship",
    slug: "ksb-prime-ministers-scholarship-scheme-pmss-portal",
    title: "Kendriya Sainik Board: Prime Minister's Scholarship Scheme (PMSS) Portal Instructions",
    shortDescription:
      "Online application norms, ZSB/RSB verification flow, and eligible professional degree courses under KSB's PMSS portal.",
    category: "Education Grants",
    publishedDate: "2026-10-12",
    issuingAuthority: "Kendriya Sainik Board (KSB), Department of Ex-Servicemen Welfare",
    circularReference: "KSB PMSS Official Scheme Guidelines",
    officialSourceUrl: "https://ksb.gov.in/",
    lastVerifiedDate: "2026-11-24",
    officialCircularText:
      "The Prime Minister's Scholarship Scheme (PMSS) administered by the Kendriya Sainik Board supports dependent wards and widows of Ex-Servicemen / Ex-Coast Guard personnel pursuing recognised first professional degree courses (such as BE/BTech, MBBS, BDS, BBA, BCA, BPharm, MBA, MCA). Applications are accepted online on ksb.gov.in and routed digitally through the concerned Zila Sainik Board (ZSB) and Rajya Sainik Board (RSB) for verification.",
    esmHelplineSummary:
      "Before applying online, verify that your ESM Identity Card is registered with your district Zila Sainik Board and that the student's Aadhaar, bank account (Aadhaar-seeded), and bonafide certificate match the KSB format. Monitor your KSB dashboard for ZSB/RSB observation remarks.",
    actionSteps: [
      "Confirm the professional degree course and institution are listed on KSB's approved list.",
      "Ensure the student's bank account is Aadhaar-seeded for DBT credit.",
      "Submit online application on ksb.gov.in and retain printed acknowledgements for ZSB verification.",
    ],
    featured: true,
    status: "published",
    updatedAt: "2026-11-24T11:00:00.000Z",
  },
  {
    id: "upd-ksb-rmewf-financial-assistance",
    slug: "ksb-raksha-mantri-ex-servicemen-welfare-fund-rmewf",
    title: "KSB Raksha Mantri Ex-Servicemen Welfare Fund (RMEWF) Financial Assistance Schemes",
    shortDescription:
      "Official KSB welfare grants covering penury, education, daughter's marriage, medical treatment, and funeral assistance for non-pensioner ESM and widows.",
    category: "Financial Assistance",
    publishedDate: "2026-09-25",
    issuingAuthority: "Kendriya Sainik Board (KSB), Ministry of Defence",
    circularReference: "RMEWF Scheme Guidelines — ksb.gov.in",
    officialSourceUrl: "https://ksb.gov.in/",
    lastVerifiedDate: "2026-11-20",
    officialCircularText:
      "Under the Armed Forces Flag Day Fund (AFFDF) / Raksha Mantri Ex-Servicemen Welfare Fund (RMEWF), KSB invites online applications through ksb.gov.in for financial assistance schemes including Penury Grant, Education Grant, Daughter's Marriage Grant, Widow Remarriage Grant, Vocational Training Grant, and Serious Diseases Medical Grant (for non-ECHS members), subject to rank and eligibility conditions defined by KSB.",
    esmHelplineSummary:
      "Most RMEWF grants are targeted at Havildar & equivalent or below ranks (and non-pensioners where specified). Always confirm whether your category requires physical verification at your Zila Sainik Welfare Office after submitting on ksb.gov.in.",
    actionSteps: [
      "Check specific rank and income/non-pensioner criteria on ksb.gov.in before applying.",
      "Prepare scanned Discharge Book, ESM Identity Card, bank passbook, and supporting certificates.",
      "Apply online via ksb.gov.in and track ZSB/RSB approval status in your login.",
    ],
    status: "published",
    updatedAt: "2026-11-20T09:30:00.000Z",
  },
  {
    id: "upd-ksb-official-announcements-affdf",
    slug: "ksb-zsb-rsb-digital-verification-advisory",
    title: "KSB Advisory on ESM Registration & Digital Verification via ZSB / RSB",
    shortDescription:
      "Important notice for newly retired personnel and Veer Naris to complete ZSB registration and keep bank/Aadhaar particulars updated on KSB.",
    category: "Kendriya Sainik Board Announcements",
    publishedDate: "2026-09-14",
    issuingAuthority: "Kendriya Sainik Board (KSB)",
    circularReference: "KSB Registration & ZSB Verification Advisory",
    officialSourceUrl: "https://ksb.gov.in/",
    lastVerifiedDate: "2026-11-18",
    officialCircularText:
      "All Ex-Servicemen and widows seeking central or state welfare benefits must ensure they are registered with their respective Zila Sainik Board (ZSB) / Rajya Sainik Board (RSB) and that their ESM Identity Card details, Service Number, Discharge Book particulars, and Aadhaar-linked bank details are accurately entered on the KSB portal.",
    esmHelplineSummary:
      "Without a valid ZSB-verified ESM Identity Card, applications for KSB scholarships, marriage grants, and state concessions are frequently returned. Visit your district ZSB with your Discharge Book and PPO promptly after retirement or relocation.",
    status: "published",
    updatedAt: "2026-11-18T10:00:00.000Z",
  },
  {
    id: "upd-dgr-employment-empanelment",
    slug: "dgr-registration-and-security-agency-empanelment-updates",
    title: "DGR Online Registration for Ex-Servicemen Employment & Resettlement Schemes",
    shortDescription:
      "Official Directorate General Resettlement portal updates for ESM job-seeker registration, DGR-sponsored security jobs, and resettlement training.",
    category: "DGR Employment Updates",
    publishedDate: "2026-10-28",
    issuingAuthority: "Directorate General Resettlement (DGR), Ministry of Defence",
    circularReference: "DGR Resettlement & Employment Portal Guidelines",
    officialSourceUrl: "https://dgrindia.gov.in/",
    lastVerifiedDate: "2026-11-26",
    officialCircularText:
      "Ex-Servicemen seeking employment assistance, DGR-sponsored security guard/supervisor placements in PSUs, corporate job referrals, or resettlement training programmes must register online on the official DGR portal (dgrindia.gov.in) using their Service Number, Discharge Book details, and ZSB ESM registration particulars.",
    esmHelplineSummary:
      "Use the official DGR portal for registration instructions and current schemes. Avoid third parties promising guaranteed jobs or approvals, and verify any charges with DGR before proceeding.",
    actionSteps: [
      "Keep your Discharge Book, PPO, and ZSB ESM ID Card ready.",
      "Register on dgrindia.gov.in under the ESM Registration / Employment section.",
      "Check active DGR training courses and regional ZSB job notices directly on the portal.",
    ],
    status: "published",
    updatedAt: "2026-11-26T12:00:00.000Z",
  },
  {
    id: "upd-state-welfare-rsb-portals",
    slug: "state-rajya-sainik-board-welfare-notifications-directory",
    title: "State Rajya Sainik Board (RSB) Announcements & District ZSB Verification",
    shortDescription:
      "Guidance on checking state-specific ex-gratia, property tax exemption, marriage grants, and state PSC horizontal reservation circulars.",
    category: "State Welfare Announcements",
    publishedDate: "2026-10-05",
    issuingAuthority: "State Rajya Sainik Boards (DESW / State Governments)",
    circularReference: "State Sainik Welfare Board Circulars",
    officialSourceUrl: "https://desw.gov.in/",
    lastVerifiedDate: "2026-11-22",
    officialCircularText:
      "State-level welfare benefits—including World War II veteran pensions, gallantry award cash grants, state education incentives, housing/stamp duty concessions, and Group B/C/D reservation rules—are governed individually by each State/UT Government through its Department of Sainik Welfare / Rajya Sainik Board.",
    esmHelplineSummary:
      "State welfare rules and grant amounts vary significantly across states (e.g., Tamil Nadu, Punjab, Maharashtra, Kerala, Haryana, Karnataka, UP). Use ESM Helpline Polur's State Welfare Directory to locate your state's official RSB website and district ZSB contacts before submitting claims.",
    status: "published",
    updatedAt: "2026-11-22T14:00:00.000Z",
  },
  {
    id: "upd-annual-identification-deadlines",
    slug: "important-annual-deadlines-dlc-and-echs-verification",
    title: "Important Annual Deadlines: SPARSH Identification Due Dates & KSB Grant Windows",
    shortDescription:
      "Key compliance checkpoints for defence pensioners' annual Life Certificate (DLC) due dates and KSB annual scholarship/grant submission windows.",
    category: "Important Application Deadlines",
    publishedDate: "2026-11-10",
    issuingAuthority: "PCDA (Pensions) Prayagraj & Kendriya Sainik Board",
    circularReference: "Annual Pension Identification & KSB Grant Compliance",
    officialSourceUrl: "https://sparsh.defencepension.gov.in/",
    lastVerifiedDate: "2026-11-29",
    officialCircularText:
      "Under SPARSH, each pensioner has an individual Identification Due Date (not necessarily November for every pensioner). Failure to complete annual Life Certificate submission by the due date can temporarily halt monthly pension disbursement until identification is verified. Separately, KSB scholarship and grant portals enforce annual academic-year cut-off dates published on ksb.gov.in.",
    esmHelplineSummary:
      "Check your personal SPARSH Identification Due Date by logging into sparsh.defencepension.gov.in or checking SPARSH SMS alerts rather than assuming a single universal month. For KSB Education Grants and PMSS, check active cut-off dates directly on ksb.gov.in at the start of the academic term.",
    actionSteps: [
      "Verify your individual SPARSH Identification Due Date online or via SPARSH helpline.",
      "Complete Jeevan Pramaan DLC at least 2–3 weeks before your due date to allow sync buffer.",
      "Track active KSB scholarship/grant submission windows on ksb.gov.in.",
    ],
    status: "published",
    updatedAt: "2026-11-29T08:30:00.000Z",
  },
];
