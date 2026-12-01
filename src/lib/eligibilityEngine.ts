import type { StateWelfareRecord, DistrictOfficeRecord, WelfareSchemeRecord } from "./welfareData";
import { universalCentralSchemes } from "./welfareData";

export type ApplicantCategory =
  | "ex-serviceman"
  | "widow"
  | "dependent"
  | "family-member"
  | "other";

export type ServiceBranch = "army" | "navy" | "air-force" | "other";

export type PensionStatus =
  | "receiving"
  | "not-receiving"
  | "family-pension"
  | "not-sure";

export type SupportCategory =
  | "education"
  | "medical"
  | "financial"
  | "pension"
  | "marriage-grant"
  | "employment"
  | "other";

export interface EligibilityAnswers {
  applicantCategory: ApplicantCategory | "";
  serviceBranch: ServiceBranch | "";
  stateSlug: string;
  district: string;
  pensionStatus: PensionStatus | "";
  supportCategory: SupportCategory | "";
}

export interface MatchedScheme {
  id: string;
  name: string;
  scope: "Central" | "State";
  supportCategories: SupportCategory[];
  description: string;
  benefitAmount: string;
  whoCanApply: string;
  eligibilityConditions: string[];
  requiredDocuments: string[];
  applicationProcedure: string;
  officialApplicationUrl: string;
  sourcePublisher: string;
  sourceUrl: string;
  verifiedDate: string;
  status: "Verified" | "Information not yet verified";
  preliminaryRelevanceNote: string;
  internalServiceSlug?: string; // maps to /request/[slug] if applicable
  notes?: string;
}

export interface EligibilityEvaluationResult {
  matchedSchemes: MatchedScheme[];
  selectedState: StateWelfareRecord | undefined;
  selectedDistrictOffice: DistrictOfficeRecord | undefined;
  applicantLabel: string;
  branchLabel: string;
  pensionLabel: string;
  supportLabel: string;
}

export const APPLICANT_OPTIONS: {
  value: ApplicantCategory;
  label: string;
  description: string;
}[] = [
  {
    value: "ex-serviceman",
    label: "Ex-Serviceman",
    description: "Retired or released Armed Forces personnel holding ESM status.",
  },
  {
    value: "widow",
    label: "Widow / Veer Nari",
    description: "Spouse of deceased Armed Forces personnel or martyr.",
  },
  {
    value: "dependent",
    label: "Dependent",
    description: "Eligible son, daughter, or dependent parent of an Ex-Serviceman.",
  },
  {
    value: "family-member",
    label: "Family member",
    description: "Spouse or relative assisting a veteran or military family.",
  },
  {
    value: "other",
    label: "Other eligible category",
    description: "Ex-Coast Guard, Territorial Army, DSC, or next of kin.",
  },
];

export const BRANCH_OPTIONS: {
  value: ServiceBranch;
  label: string;
  description: string;
}[] = [
  {
    value: "army",
    label: "Indian Army",
    description: "Regular Army personnel (Officers, JCOs, ORs).",
  },
  {
    value: "navy",
    label: "Indian Navy",
    description: "Naval Officers and Sailors.",
  },
  {
    value: "air-force",
    label: "Indian Air Force",
    description: "IAF Officers and Airmen / Non-Combatants.",
  },
  {
    value: "other",
    label: "Other, if applicable",
    description: "Indian Coast Guard, Territorial Army, DSC, or Assam Rifles.",
  },
];

export const PENSION_OPTIONS: {
  value: PensionStatus;
  label: string;
  description: string;
}[] = [
  {
    value: "receiving",
    label: "Receiving pension",
    description: "Drawing regular service, retiring, or disability pension via SPARSH or bank.",
  },
  {
    value: "not-receiving",
    label: "Not receiving pension",
    description: "Non-pensioner veteran or family member without defence pension.",
  },
  {
    value: "family-pension",
    label: "Family pension",
    description: "Receiving ordinary, special, or liberalized family pension.",
  },
  {
    value: "not-sure",
    label: "Not sure",
    description: "Unsure about PPO status, SPARSH migration, or pension eligibility.",
  },
];

export const SUPPORT_OPTIONS: {
  value: SupportCategory;
  label: string;
  description: string;
}[] = [
  {
    value: "education",
    label: "Education",
    description: "Scholarships, school/college fee concessions, and book allowances.",
  },
  {
    value: "medical",
    label: "Medical",
    description: "ECHS healthcare smart cards and serious disease financial relief.",
  },
  {
    value: "financial",
    label: "Financial assistance",
    description: "Penury grants, WW-II allowances, funeral aid, and ex-gratia relief.",
  },
  {
    value: "pension",
    label: "Pension",
    description: "SPARSH Life Certificates, family pension initiation, and record updates.",
  },
  {
    value: "marriage-grant",
    label: "Marriage grant",
    description: "Financial assistance for daughter's marriage (RMESWF & State RSB).",
  },
  {
    value: "employment",
    label: "Employment",
    description: "State civil job reservation quotas and DGR resettlement programs.",
  },
  {
    value: "other",
    label: "Other welfare assistance",
    description: "ZSB Identity Cards, CSD Canteen facilities, and housing/land schemes.",
  },
];

/* -------------------------------------------------------------------------- */
/*                  VERIFIED CENTRAL WELFARE & ENTITLEMENT SCHEMES            */
/* -------------------------------------------------------------------------- */

const VERIFIED_CENTRAL_CATALOG: Array<
  Omit<MatchedScheme, "preliminaryRelevanceNote"> & {
    applicants: ApplicantCategory[];
    pensions: PensionStatus[];
    relevanceBuilder: (answers: EligibilityAnswers) => string;
  }
> = [
  {
    id: "central-pmss",
    name: "Prime Minister's Scholarship Scheme (PMSS)",
    scope: "Central",
    supportCategories: ["education"],
    applicants: ["ex-serviceman", "widow", "dependent", "family-member", "other"],
    pensions: ["receiving", "not-receiving", "family-pension", "not-sure"],
    description:
      "Encourages higher technical and professional degree education (Engineering, Medical, Dental, Veterinary, MBA, MCA) for dependent wards and widows of Ex-Servicemen and Ex-Coast Guard personnel.",
    benefitAmount:
      "₹3,000 per month for boys (₹36,000/year); ₹3,600 per month for girls (₹43,200/year), paid annually via DBT.",
    whoCanApply:
      "Dependent children and widows of Ex-Servicemen / Ex-Coast Guard admitted to recognized professional degree courses.",
    eligibilityConditions: [
      "Minimum 60% marks in Minimum Entry Qualification (MEQ), such as 10+2, Diploma, or Graduation.",
      "Course must be a professional degree program approved by AICTE, UGC, MCI, DCI, or equivalent regulatory body.",
      "Priority Order 1–6 applies (wards/widows of martyrs, disabled personnel, gallantry awardees, and general ESM).",
      "Master's courses are not eligible, except MBA and MCA.",
    ],
    requiredDocuments: [
      "Ex-Servicemen Discharge Certificate / Book",
      "Annexure-1 Certificate signed by Head of Educational Institution",
      "Marksheet of Minimum Entry Qualification (10+2 / Diploma / Graduation)",
      "Aadhaar card of student and Ex-Serviceman",
      "Cancelled bank cheque or passbook copy with clearly printed IFSC (student's account)",
      "Bonafide certificate issued by Registrar / Dean / Principal",
    ],
    applicationProcedure:
      "Apply online exclusively via the Kendriya Sainik Board (KSB) portal (ksb.gov.in) during the annual application window (typically August–November). Online verification is completed by the local ZSB, endorsed by RSB, and sanctioned by KSB New Delhi.",
    officialApplicationUrl: "https://ksb.gov.in/",
    sourcePublisher: "Kendriya Sainik Board (KSB), Ministry of Defence",
    sourceUrl: "https://ksb.gov.in/prime-ministers-scholarship-scheme-pmss.htm",
    verifiedDate: "November 2026",
    status: "Verified",
    notes: "Annual renewal requires passing each academic year with at least 50% aggregate marks.",
    relevanceBuilder: (answers) =>
      answers.applicantCategory === "dependent" || answers.applicantCategory === "widow"
        ? "Potentially applicable for professional degree education under KSB Priority categories."
        : "Relevant if applying on behalf of dependent wards enrolled in recognized professional degree courses.",
  },
  {
    id: "central-echs-healthcare",
    name: "Ex-Servicemen Contributory Health Scheme (ECHS) — 64-KB Smart Card",
    scope: "Central",
    supportCategories: ["medical"],
    applicants: ["ex-serviceman", "widow", "dependent", "family-member", "other"],
    pensions: ["receiving", "family-pension", "not-sure"],
    description:
      "Flagship contributory healthcare scheme providing cashless outpatient and inpatient treatment through a nationwide network of ECHS polyclinics, military hospitals, and empaneled private hospitals.",
    benefitAmount:
      "Cashless consultations, medicines, diagnostics, and approved hospitalization at ECHS polyclinics and empaneled hospitals.",
    whoCanApply:
      "All Armed Forces pensioners, disability pensioners, Veer Naris, family pensioners, and recognized dependents.",
    eligibilityConditions: [
      "Must be drawing a regular service, disability, or family pension from defence estimates.",
      "Authorized dependents: Spouse, legitimate sons up to age 25 (or until employed/married), unmarried/widowed/divorced daughters without age limit, and lifetime cover for differently-abled children.",
      "One-time rank-based contribution applies (exempted for War Widows, disability pensioners, and pre-1996 retirees).",
    ],
    requiredDocuments: [
      "Pension Payment Order (PPO / e-PPO / SPARSH PPO)",
      "Service Discharge Book / Release Order",
      "Aadhaar cards and PAN copies of pensioner and dependents",
      "Recent passport-size photographs against white background",
      "Proof of dependency / relationship (Part II Order, Birth/Marriage Certificate)",
      "Cancelled bank cheque or passbook copy",
    ],
    applicationProcedure:
      "Submit online application on the official ECHS portal (echs.gov.in). Upload documents, complete OTP verification, pay applicable fee, await Record Office verification, and collect 64-KB Smart Cards from the Parent Polyclinic / Station HQ.",
    officialApplicationUrl: "https://www.echs.gov.in/",
    sourcePublisher: "Central Organisation ECHS, Ministry of Defence",
    sourceUrl: "https://www.echs.gov.in/",
    verifiedDate: "November 2026",
    status: "Verified",
    internalServiceSlug: "echs-card",
    relevanceBuilder: (answers) =>
      answers.pensionStatus === "not-sure"
        ? "Eligible only if drawing defence pension or family pension. Verify PPO status first."
        : "Matches your pensioned / family pension status for cashless medical coverage.",
  },
  {
    id: "central-rmeswf-medical",
    name: "RMESWF Financial Assistance for Serious Diseases",
    scope: "Central",
    supportCategories: ["medical"],
    applicants: ["ex-serviceman", "widow", "dependent", "family-member", "other"],
    pensions: ["not-receiving", "not-sure"],
    description:
      "Financial assistance under the Raksha Mantri Ex-Servicemen Welfare Fund (RMESWF) for non-pensioner Ex-Servicemen and their widows who are not covered under ECHS for treatment of designated serious illnesses.",
    benefitAmount:
      "Up to ₹1,25,000 per financial year (75% of admissible expenses for JCOs/ORs; 60% for Officers), subject to KSB sanction.",
    whoCanApply:
      "Non-pensioner Ex-Servicemen and widows not eligible for ECHS healthcare or other medical reimbursement.",
    eligibilityConditions: [
      "Applicant must be a non-pensioner Ex-Serviceman or widow not covered by ECHS.",
      "Treatment must be for designated critical ailments (e.g., Cancer, Renal Failure, Coronary Artery Surgery, Joint Replacement) in recognized Government / military / empaneled hospitals.",
      "Must not have received medical reimbursement from any other central/state source.",
      "Application must be submitted within 180 days from hospital discharge.",
    ],
    requiredDocuments: [
      "Service Discharge Book / Certificate & ZSB Identity Card",
      "Original hospital discharge summary and itemized medical bills",
      "Medical certificate signed by treating specialist / Medical Superintendent",
      "Certificate affirming non-availability / non-eligibility of ECHS facility",
      "Bank passbook copy with legible IFSC and account number",
    ],
    applicationProcedure:
      "Submit claim online via ksb.gov.in or route through your jurisdictional Zila Sainik Board (ZSWO) within 180 days of discharge for scrutiny and onward sanction by KSB New Delhi.",
    officialApplicationUrl: "https://ksb.gov.in/",
    sourcePublisher: "Kendriya Sainik Board (KSB), Ministry of Defence",
    sourceUrl: "https://desw.gov.in/ksb-welfare-schemes",
    verifiedDate: "November 2026",
    status: "Verified",
    relevanceBuilder: (answers) =>
      answers.pensionStatus === "not-receiving"
        ? "Specifically designed for non-pensioner ESM/widows who lack ECHS coverage."
        : "Applicable only if the beneficiary is a non-pensioner and not covered under ECHS.",
  },
  {
    id: "central-rmeswf-penury",
    name: "RMESWF Financial Assistance for Penury (Age 65+)",
    scope: "Central",
    supportCategories: ["financial", "pension"],
    applicants: ["ex-serviceman", "widow", "family-member", "other"],
    pensions: ["not-receiving", "not-sure"],
    description:
      "Lifetime monthly financial assistance provided to indigent, non-pensioner Ex-Servicemen and widows aged 65 years and above who have no regular livelihood or pension.",
    benefitAmount: "₹4,000 per month for life (disbursed via DBT).",
    whoCanApply:
      "Non-pensioner Ex-Servicemen up to the rank of Havildar / equivalent and their widows aged 65 years or above.",
    eligibilityConditions: [
      "Must be a non-pensioner Ex-Serviceman or widow aged 65 years or above.",
      "Rank at discharge must be Havildar (Army), Leading Seaman (Navy), Sergeant (Air Force), or below.",
      "Certified indigent condition by local revenue authority (Tehsildar/SDM) and recommended by ZSB.",
      "Must not be receiving any central or state pension.",
    ],
    requiredDocuments: [
      "Service Discharge Certificate / Discharge Book",
      "ZSB-issued Ex-Servicemen / Widow Identity Card",
      "Proof of Age (Aadhaar Card, Voter ID, or Matriculation Certificate)",
      "Certificate of Penury / Income Certificate from Tehsildar or SDM",
      "Affidavit affirming non-receipt of any service or family pension",
      "Bank passbook copy with IFSC and account number",
    ],
    applicationProcedure:
      "Register and apply online at ksb.gov.in. Local field verification is conducted by Secretary, Zila Sainik Board. Annual life certificate submission is mandatory for continued payment.",
    officialApplicationUrl: "https://ksb.gov.in/",
    sourcePublisher: "Kendriya Sainik Board (KSB), Ministry of Defence",
    sourceUrl: "https://desw.gov.in/ksb-welfare-schemes",
    verifiedDate: "November 2026",
    status: "Verified",
    relevanceBuilder: (answers) =>
      answers.pensionStatus === "not-receiving"
        ? "Matches non-pensioner status — confirm age (65+), rank (up to Havildar), and indigent criteria."
        : "Relevant if the veteran/widow is age 65+ and does not receive any military or civil pension.",
  },
  {
    id: "central-rmeswf-marriage",
    name: "RMESWF Financial Assistance for Daughter's Marriage",
    scope: "Central",
    supportCategories: ["marriage-grant"],
    applicants: ["ex-serviceman", "widow", "dependent", "family-member", "other"],
    pensions: ["not-receiving", "not-sure"],
    description:
      "One-time financial grant under Raksha Mantri Ex-Servicemen Welfare Fund (RMESWF) to indigent non-pensioner Ex-Servicemen and widows for solemnizing their daughter's marriage.",
    benefitAmount: "₹50,000 per eligible daughter (maximum of two daughters).",
    whoCanApply:
      "Non-pensioner Ex-Servicemen up to Havildar / equivalent rank and their widows in indigent circumstances.",
    eligibilityConditions: [
      "Applicant must be a non-pensioner ESM or widow up to the rank of Havildar / equivalent.",
      "Must not be drawing any regular service pension or family pension.",
      "Indigent financial condition certified by local revenue authority / ZSB.",
      "Daughter must have attained legal marriageable age (18+ years); up to two daughters eligible.",
      "Application must be submitted within 180 days of marriage solemnization.",
    ],
    requiredDocuments: [
      "Service Discharge Book / Certificate",
      "ZSB-issued ESM / Widow Identity Card",
      "Official Marriage Certificate issued by Registrar / Municipal Authority / Panchayat",
      "Age proof of daughter (Birth Certificate / Class 10 marksheet)",
      "Certificate of indigent / penury condition from Revenue Officer / ZSB",
      "Bank passbook copy / cancelled cheque with IFSC",
    ],
    applicationProcedure:
      "Apply online through the KSB portal (ksb.gov.in) within 180 days of marriage. Verified by District Zila Sainik Welfare Office and endorsed by RSB before DBT disbursal.",
    officialApplicationUrl: "https://ksb.gov.in/",
    sourcePublisher: "Kendriya Sainik Board (KSB), Ministry of Defence",
    sourceUrl: "https://desw.gov.in/ksb-welfare-schemes",
    verifiedDate: "November 2026",
    status: "Verified",
    relevanceBuilder: (answers) =>
      answers.pensionStatus === "not-receiving"
        ? "Matches non-pensioner status — confirm rank up to Havildar and submit within 180 days of marriage."
        : "Central RMESWF marriage grant applies specifically to non-pensioners; pensioners should also check State RSB marriage grants.",
  },
  {
    id: "central-sparsh-dlc",
    name: "SPARSH Annual Identification / Life Certificate (Jeevan Pramaan)",
    scope: "Central",
    supportCategories: ["pension"],
    applicants: ["ex-serviceman", "widow", "family-member", "dependent", "other"],
    pensions: ["receiving", "family-pension", "not-sure"],
    description:
      "Mandatory annual identification (Digital Life Certificate via Jeevan Pramaan, Aadhaar Face RD, CSC, or Bank) required to keep SPARSH and bank-disbursed defence pensions uninterrupted.",
    benefitAmount: "Ensures uninterrupted monthly credit of service, disability, or family pension.",
    whoCanApply: "All defence service pensioners and family pensioners / Veer Naris.",
    eligibilityConditions: [
      "Must hold an active defence pension sanctioned via SPARSH (PCDA(P) Prayagraj) or legacy CPPC bank.",
      "Aadhaar number seeded with pension profile and bank account for biometric / Face RD DLC.",
      "Bedridden or elderly pensioners unable to do biometric auth may submit a physical Life Certificate countersigned by a Gazetted Officer, Bank Manager, or Magistrate.",
    ],
    requiredDocuments: [
      "12-digit SPARSH PPO Number / Legacy PPO Copy",
      "Aadhaar Card & Aadhaar-linked Mobile Number",
      "Pension Bank Account Number",
      "Previous DLC acknowledgment (if available)",
    ],
    applicationProcedure:
      "Submit digitally through AadhaarFaceRD + Jeevan Pramaan app, sparsh.defencepension.gov.in, nearest CSC/bank branch, or India Post Payments Bank (IPPB) doorstep service during your annual identification month.",
    officialApplicationUrl: "https://sparsh.defencepension.gov.in/",
    sourcePublisher: "PCDA (Pensions) Prayagraj & MeitY Jeevan Pramaan",
    sourceUrl: "https://jeevanpramaan.gov.in/",
    verifiedDate: "November 2026",
    status: "Verified",
    internalServiceSlug: "life-certificate",
    relevanceBuilder: () =>
      "Essential annual compliance requirement to prevent temporary stoppage of defence pension.",
  },
  {
    id: "central-sparsh-family-pension",
    name: "Ordinary / Special Family Pension Initiation & Death Intimation (SPARSH)",
    scope: "Central",
    supportCategories: ["pension"],
    applicants: ["widow", "dependent", "family-member", "other"],
    pensions: ["family-pension", "not-receiving", "not-sure"],
    description:
      "Formal procedure for reporting the demise of a defence pensioner and initiating or transferring Ordinary or Special Family Pension to the eligible Veer Nari / spouse or dependent.",
    benefitAmount: "Monthly Family Pension entitlement as authorized in the PPO / Corrigendum PPO.",
    whoCanApply:
      "Legally wedded spouse (Veer Nari), eligible unmarried/widowed/divorced daughters, disabled children, or dependent parents (if no spouse/child).",
    eligibilityConditions: [
      "Death of the pensioner/serving soldier formally reported with official Municipal/Registrar Death Certificate.",
      "Spouse / claimant's name and Date of Birth correctly endorsed in Service Records / PPO / SPARSH.",
      "Submission of pension claim documents through SPARSH portal, Record Office, ZSWO, or Pension Disbursing Bank.",
    ],
    requiredDocuments: [
      "Original Municipal / Panchayat Death Certificate",
      "Deceased Veteran's PPO (Original / SPARSH PPO) & Discharge Book",
      "Claimant's Aadhaar, PAN Card, and Bank Passbook (single or joint with late veteran)",
      "Marriage Certificate / Legal Heir / Part II Order proof of relationship",
      "Non-remarriage and Non-employment declaration (as applicable)",
    ],
    applicationProcedure:
      "Report demise immediately on SPARSH ('Report Death' module) or at the Pension Disbursing Bank and Zila Sainik Board. Submit Death Certificate and claimant KYC for processing of Family Pension PPO.",
    officialApplicationUrl: "https://sparsh.defencepension.gov.in/",
    sourcePublisher: "PCDA (Pensions) Prayagraj & Record Offices, Ministry of Defence",
    sourceUrl: "https://sparsh.defencepension.gov.in/",
    verifiedDate: "November 2026",
    status: "Verified",
    internalServiceSlug: "initiate-family-pension",
    relevanceBuilder: () =>
      "Crucial for securing or verifying seamless Family Pension commencement and arrears.",
  },
  {
    id: "central-nok-correction",
    name: "SPARSH Record, NOK Name & Date of Birth Correction",
    scope: "Central",
    supportCategories: ["pension"],
    applicants: ["ex-serviceman", "widow", "dependent", "family-member", "other"],
    pensions: ["receiving", "family-pension", "not-sure"],
    description:
      "Rectification of spelling errors in Next of Kin (NOK) names, Date of Birth mismatches, or missing dependent endorsements in SPARSH / Discharge Book / PPO via Record Office or PDV.",
    benefitAmount: "Prevents future family pension rejections and Aadhaar-SPARSH verification mismatches.",
    whoCanApply:
      "Defence pensioners and family pensioners facing name, DOB, or family detail discrepancies.",
    eligibilityConditions: [
      "Discrepancy exists between Service Discharge Book / PPO / SPARSH profile and Aadhaar / PAN / Matriculation records.",
      "Supporting Gazette notification, birth certificate, or Part II Order available for verification.",
    ],
    requiredDocuments: [
      "Discharge Book & PPO / SPARSH Profile Snapshot",
      "Aadhaar Card, PAN Card, and Matriculation / Birth Certificate",
      "Marriage Certificate (for spouse name endorsement)",
      "Affidavit / Gazette Notification (if major name change)",
    ],
    applicationProcedure:
      "Raise a Personal Data Verification (PDV) or Grievance ticket on SPARSH portal, or submit Part II Order / Corrigendum PPO request to your concerned Record Office through Zila Sainik Board.",
    officialApplicationUrl: "https://sparsh.defencepension.gov.in/",
    sourcePublisher: "PCDA (Pensions) Prayagraj & Service Record Offices",
    sourceUrl: "https://sparsh.defencepension.gov.in/",
    verifiedDate: "November 2026",
    status: "Verified",
    internalServiceSlug: "nok-dob-correction",
    relevanceBuilder: () =>
      "Recommended if PPO/SPARSH records do not match Aadhaar or family identity documents.",
  },
  {
    id: "central-dgr-resettlement",
    name: "Directorate General Resettlement (DGR) Employment & Self-Employment",
    scope: "Central",
    supportCategories: ["employment"],
    applicants: ["ex-serviceman", "widow", "other"],
    pensions: ["receiving", "not-receiving", "family-pension", "not-sure"],
    description:
      "Resettlement courses, PSU/corporate job placement assistance, ESM Security Agency sponsorship, Coal Tipper schemes, and CNG/retail outlet allotments managed by DGR.",
    benefitAmount: "Central PSU employment sponsorships, training courses, and business quotas.",
    whoCanApply: "Discharged / retired Armed Forces personnel registered with DGR & ZSB.",
    eligibilityConditions: [
      "Must satisfy the Ex-Serviceman definition notified by Department of Ex-Servicemen Welfare (DESW).",
      "Exemplary or Very Good military character upon discharge.",
      "Specific age and rank limits apply per scheme (e.g., Security Agency up to age 60 for Officers).",
    ],
    requiredDocuments: [
      "Service Discharge Book / Release Order",
      "DGR Registration Number Card",
      "Military Character Certificate",
      "Aadhaar, PAN, and Educational Qualification Certificates",
    ],
    applicationProcedure:
      "Register online at dgrindia.gov.in and with your local District Zila Sainik Welfare Office employment cell to participate in DGR placement drives and sponsorship rosters.",
    officialApplicationUrl: "https://www.dgrindia.gov.in/",
    sourcePublisher: "Directorate General Resettlement (DGR), DESW, MoD",
    sourceUrl: "https://www.dgrindia.gov.in/",
    verifiedDate: "November 2026",
    status: "Verified",
    relevanceBuilder: (answers) =>
      answers.applicantCategory === "widow"
        ? "Widows may also check DGR special placement assistance and State compassionate / LDESM/DESM policies."
        : "Primary central platform for second-career employment and entrepreneurial resettlement.",
  },
  {
    id: "central-zsb-id-card",
    name: "Zila Sainik Board (ZSB) ESM / Widow Identity Card & Registration",
    scope: "Central",
    supportCategories: ["other", "financial", "pension"],
    applicants: ["ex-serviceman", "widow", "dependent", "family-member", "other"],
    pensions: ["receiving", "not-receiving", "family-pension", "not-sure"],
    description:
      "Mandatory registration with your district Zila Sainik Welfare Office to obtain the official Ex-Serviceman or Widow Identity Card — prerequisite for KSB and State welfare grants.",
    benefitAmount: "Official recognition document required across all central & state welfare offices.",
    whoCanApply: "All retired Armed Forces personnel and widows residing in the district.",
    eligibilityConditions: [
      "Valid Discharge Certificate / Book confirming Ex-Serviceman status.",
      "Permanent residence proof within the district jurisdiction of the ZSWO.",
    ],
    requiredDocuments: [
      "Original Discharge Book / Release Certificate",
      "Pension Payment Order (if pensioner)",
      "Aadhaar Card & Proof of District Residence",
      "Passport-size photographs",
    ],
    applicationProcedure:
      "Apply online via ksb.gov.in ('Register ESM / Widow') or visit your local Zila Sainik Welfare Office with original Discharge Book for verification and ID card issuance.",
    officialApplicationUrl: "https://ksb.gov.in/",
    sourcePublisher: "Kendriya Sainik Board (KSB) & Rajya Sainik Boards",
    sourceUrl: "https://ksb.gov.in/",
    verifiedDate: "November 2026",
    status: "Verified",
    relevanceBuilder: () =>
      "Foundational prerequisite required before applying for almost any state or KSB financial/marriage scheme.",
  },
  {
    id: "central-csd-canteen",
    name: "Canteen Stores Department (CSD) Smart Card Facilities",
    scope: "Central",
    supportCategories: ["other"],
    applicants: ["ex-serviceman", "widow", "dependent", "family-member", "other"],
    pensions: ["receiving", "not-receiving", "family-pension", "not-sure"],
    description:
      "Access to subsidized groceries, household items, and Against Firm Demand (AFD) items at designated Unit Run Canteens (URCs) across India using CSD Smart Cards.",
    benefitAmount: "Subsidized consumer goods & AFD vehicle/appliance purchase limits based on pay level.",
    whoCanApply:
      "Ex-Servicemen (minimum qualifying service rules apply for non-pensioners), widows, and authorized dependents.",
    eligibilityConditions: [
      "Pensioner ESM and family pensioners are automatically eligible for Grocery & Liquor cards.",
      "Non-pensioner ESM must satisfy minimum qualifying service duration (typically 5 years for Grocery card, as per MoD policy).",
      "Registration on AFD CSD portal required for high-value AFD-I purchases.",
    ],
    requiredDocuments: [
      "Discharge Certificate / Book & PPO (if applicable)",
      "ESM Identity Card & Aadhaar Card",
      "PAN Card (required for AFD portal registration)",
      "Application form endorsed by nearest Unit Run Canteen (URC) / ZSB",
    ],
    applicationProcedure:
      "Submit CSD Smart Card application through the nearest Unit Run Canteen (URC) or Station Headquarters. For AFD items, register online at afd.csdindia.gov.in.",
    officialApplicationUrl: "https://afd.csdindia.gov.in/",
    sourcePublisher: "Canteen Stores Department (CSD), Ministry of Defence",
    sourceUrl: "https://www.csdindia.gov.in/",
    verifiedDate: "November 2026",
    status: "Verified",
    relevanceBuilder: (answers) =>
      answers.pensionStatus === "not-receiving"
        ? "Non-pensioners must verify minimum qualifying service years (typically 5+ years) at the nearest URC."
        : "Available at designated Unit Run Canteens nationwide.",
  },
];

/* -------------------------------------------------------------------------- */
/*                  HELPER TO MAP STATE SCHEME CATEGORIES                     */
/* -------------------------------------------------------------------------- */
function mapStateCategoryToSupport(cat: WelfareSchemeRecord["category"]): SupportCategory[] {
  switch (cat) {
    case "education":
      return ["education"];
    case "marriage":
      return ["marriage-grant"];
    case "medical":
      return ["medical"];
    case "financial":
      return ["financial", "pension"];
    case "resettlement":
      return ["employment"];
    case "housing":
      return ["other", "financial"];
    default:
      return ["other"];
  }
}

export function evaluateEligibility(
  answers: EligibilityAnswers,
  allStates: StateWelfareRecord[]
): EligibilityEvaluationResult {
  const applicantLabel =
    APPLICANT_OPTIONS.find((a) => a.value === answers.applicantCategory)?.label ?? "Not specified";
  const branchLabel =
    BRANCH_OPTIONS.find((b) => b.value === answers.serviceBranch)?.label ?? "Not specified";
  const pensionLabel =
    PENSION_OPTIONS.find((p) => p.value === answers.pensionStatus)?.label ?? "Not specified";
  const supportLabel =
    SUPPORT_OPTIONS.find((s) => s.value === answers.supportCategory)?.label ?? "Not specified";

  const selectedState = allStates.find((s) => s.slug === answers.stateSlug);
  const selectedDistrictOffice = selectedState?.districts.find(
    (d) => d.district.toLowerCase() === answers.district.trim().toLowerCase()
  );

  const supportCat = (answers.supportCategory || "other") as SupportCategory;
  const applicantCat = (answers.applicantCategory || "ex-serviceman") as ApplicantCategory;
  const pensionStat = (answers.pensionStatus || "not-sure") as PensionStatus;

  const matched: MatchedScheme[] = [];

  // 1. State-specific schemes matching supportCategory
  if (selectedState) {
    for (const stScheme of selectedState.schemes) {
      const mappedCats = mapStateCategoryToSupport(stScheme.category);
      if (mappedCats.includes(supportCat)) {
        let relevanceNote = `State welfare scheme in ${selectedState.name} administered by ${selectedState.rsb.boardName}.`;
        if (pensionStat === "not-sure") {
          relevanceNote += " Confirm pension and income thresholds with your local Zila Sainik Welfare Office.";
        }
        if (stScheme.category === "resettlement" && (applicantCat === "widow" || applicantCat === "dependent")) {
          relevanceNote += " Note: Check state policy for LDESM/DESM dependent reservation eligibility.";
        }

        matched.push({
          id: stScheme.id,
          name: stScheme.name,
          scope: "State",
          supportCategories: mappedCats,
          description: stScheme.summary,
          benefitAmount: stScheme.amount,
          whoCanApply: stScheme.whoCanApply,
          eligibilityConditions: stScheme.eligibility,
          requiredDocuments: stScheme.documents,
          applicationProcedure: stScheme.procedure,
          officialApplicationUrl: stScheme.officialUrl,
          sourcePublisher: stScheme.sourcePublisher,
          sourceUrl: stScheme.sourceUrl,
          verifiedDate: stScheme.verifiedDate,
          status: stScheme.status,
          preliminaryRelevanceNote: relevanceNote,
          notes: stScheme.note,
        });
      }
    }
  }

  // 2. Central verified schemes matching supportCategory + applicant + pensionStatus
  for (const cScheme of VERIFIED_CENTRAL_CATALOG) {
    if (!cScheme.supportCategories.includes(supportCat)) continue;
    if (!cScheme.applicants.includes(applicantCat)) continue;
    if (!cScheme.pensions.includes(pensionStat)) continue;

    matched.push({
      id: cScheme.id,
      name: cScheme.name,
      scope: cScheme.scope,
      supportCategories: cScheme.supportCategories,
      description: cScheme.description,
      benefitAmount: cScheme.benefitAmount,
      whoCanApply: cScheme.whoCanApply,
      eligibilityConditions: cScheme.eligibilityConditions,
      requiredDocuments: cScheme.requiredDocuments,
      applicationProcedure: cScheme.applicationProcedure,
      officialApplicationUrl: cScheme.officialApplicationUrl,
      sourcePublisher: cScheme.sourcePublisher,
      sourceUrl: cScheme.sourceUrl,
      verifiedDate: cScheme.verifiedDate,
      status: cScheme.status,
      preliminaryRelevanceNote: cScheme.relevanceBuilder(answers),
      internalServiceSlug: cScheme.internalServiceSlug,
      notes: cScheme.notes,
    });
  }

  // 3. Fallback: If a user chose a category like "education" or "financial" in a state without a specific verified state scheme entry,
  // also include a transparent State RSB Guidance record so they know to check with their RSB without inventing data!
  const hasStateMatchForCategory = matched.some((m) => m.scope === "State");
  if (!hasStateMatchForCategory && selectedState && supportCat !== "pension") {
    matched.push({
      id: `${selectedState.slug}-rsb-guidance-${supportCat}`,
      name: `${selectedState.name} Rajya Sainik Board — ${supportLabel} Guidance`,
      scope: "State",
      supportCategories: [supportCat],
      description: `State-level ${supportLabel.toLowerCase()} schemes and circulars in ${selectedState.name} are administered locally by ${selectedState.rsb.boardName}.`,
      benefitAmount: "Information not yet verified (Verify locally with State RSB)",
      whoCanApply: `Domiciled Ex-Servicemen, Veer Naris, and dependents registered with a Zila Sainik Welfare Office in ${selectedState.name}.`,
      eligibilityConditions: [
        `Permanent domicile / residence in ${selectedState.name}.`,
        "Valid Ex-Serviceman or Widow Identity Card issued by the jurisdictional ZSWO.",
        "Subject to latest circulars issued by the State Government.",
      ],
      requiredDocuments: [
        "Service Discharge Book / Certificate",
        "Zila Sainik Board Identity Card",
        `${selectedState.name} Domicile / Residence Certificate`,
        "Aadhaar Card & Bank Passbook with IFSC",
      ],
      applicationProcedure: `Contact ${selectedDistrictOffice ? selectedDistrictOffice.officeDesignation : `your district Zila Sainik Welfare Office`} or visit ${selectedState.rsb.boardName} (${selectedState.rsb.officialWebsite}) to check current state circulars.`,
      officialApplicationUrl: selectedState.rsb.officialWebsite,
      sourcePublisher: selectedState.rsb.boardName,
      sourceUrl: selectedState.rsb.sourceUrl,
      verifiedDate: selectedState.rsb.verifiedDate,
      status: selectedState.rsb.status,
      preliminaryRelevanceNote: `No separate verified state-level ${supportLabel.toLowerCase()} grant figure is stored in our catalog for ${selectedState.name} yet. Please confirm directly with the State RSB.`,
    });
  }

  return {
    matchedSchemes: matched,
    selectedState,
    selectedDistrictOffice,
    applicantLabel,
    branchLabel,
    pensionLabel,
    supportLabel,
  };
}

/**
 * Generates plain-text downloadable document checklist content for a scheme
 */
export function buildChecklistText(
  scheme: MatchedScheme,
  evaluation: EligibilityEvaluationResult
): string {
  const lines: string[] = [
    "====================================================================",
    "ESM HELPLINE — PRELIMINARY WELFARE ELIGIBILITY & DOCUMENT CHECKLIST",
    "====================================================================",
    "",
    "IMPORTANT PRELIMINARY DISCLAIMER:",
    "This checklist is generated for preliminary informational guidance only.",
    "It does NOT constitute official government approval or guarantee benefits.",
    "Final eligibility and sanction rest solely with the competent authority",
    "(KSB / PCDA(P) / ECHS / State Rajya Sainik Board / Zila Sainik Board).",
    "",
    "--------------------------------------------------------------------",
    `SCHEME NAME: ${scheme.name}`,
    `SCOPE / LEVEL: ${scheme.scope} Government`,
    `BENEFIT / ENTITLEMENT: ${scheme.benefitAmount}`,
    `VERIFICATION STATUS: ${scheme.status} (Reviewed: ${scheme.verifiedDate})`,
    `OFFICIAL SOURCE: ${scheme.sourcePublisher}`,
    `SOURCE URL: ${scheme.sourceUrl}`,
    `APPLICATION PORTAL: ${scheme.officialApplicationUrl}`,
    "--------------------------------------------------------------------",
    "",
    "YOUR PROFILE SUMMARY:",
    `- Applicant Category: ${evaluation.applicantLabel}`,
    `- Service Branch:     ${evaluation.branchLabel}`,
    `- Pension Status:     ${evaluation.pensionLabel}`,
    `- Support Category:   ${evaluation.supportLabel}`,
    `- State / UT:         ${evaluation.selectedState?.name || "Not specified"}`,
    `- District:           ${evaluation.selectedDistrictOffice?.district || "Not specified"}`,
    "",
    "WHO CAN APPLY:",
    scheme.whoCanApply,
    "",
    "ELIGIBILITY CONDITIONS:",
    ...scheme.eligibilityConditions.map((c, i) => `  ${i + 1}. ${c}`),
    "",
    "REQUIRED DOCUMENTS CHECKLIST (Keep Originals + Self-Attested Copies):",
    ...scheme.requiredDocuments.map((d) => `  [ ] ${d}`),
    "",
    "OFFICIAL APPLICATION PROCEDURE:",
    scheme.applicationProcedure,
    "",
  ];

  if (evaluation.selectedState) {
    lines.push("STATE RAJYA SAINIK BOARD (RSB) DETAILS:");
    lines.push(`- Authority: ${evaluation.selectedState.rsb.boardName}`);
    lines.push(`- Address:   ${evaluation.selectedState.rsb.address}`);
    lines.push(`- Phone:     ${evaluation.selectedState.rsb.phone || "Information not yet verified"}`);
    lines.push(`- Email:     ${evaluation.selectedState.rsb.email || "Information not yet verified"}`);
    lines.push(`- Website:   ${evaluation.selectedState.rsb.officialWebsite}`);
    lines.push("");
  }

  if (evaluation.selectedDistrictOffice) {
    lines.push("DISTRICT ZILA SAINIK WELFARE OFFICE (ZSWO):");
    lines.push(`- Office:    ${evaluation.selectedDistrictOffice.officeDesignation}`);
    lines.push(`- Address:   ${evaluation.selectedDistrictOffice.address || "Information not yet verified"}`);
    lines.push(`- Phone:     ${evaluation.selectedDistrictOffice.phone || "Information not yet verified"}`);
    lines.push(`- Email:     ${evaluation.selectedDistrictOffice.email || "Information not yet verified"}`);
    lines.push(`- Status:    ${evaluation.selectedDistrictOffice.status}`);
    lines.push("");
  }

  lines.push("====================================================================");
  lines.push("Need free volunteer guidance? Visit https://exarmyhelpline.vercel.app/contact");
  lines.push("====================================================================");

  return lines.join("\n");
}
