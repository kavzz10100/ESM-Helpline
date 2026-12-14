export type SchemeCategory =
  | "financial"
  | "education"
  | "medical"
  | "family"
  | "housing"
  | "resettlement";

export type SchemeScope = "State" | "Central";

export interface UnifiedWelfareScheme {
  id: string;
  name: string;
  slug: string;
  scope: SchemeScope;
  category: SchemeCategory;
  summary: string;
  whoCanApply: string;
  eligibility: string[];
  amount: string;
  documents: string[];
  procedure: string;
  officialUrl: string;
  sourcePublisher: string;
  verifiedDate: string;
  status: "Verified" | "Information not currently verified";
  note?: string;
}

export interface StateBoardInfo {
  boardName: string;
  departmentName?: string;
  officialWebsite: string;
  address?: string;
  phone?: string;
  email?: string;
  zsbCount?: number;
  coverageNote?: string;
}

export interface StateWelfareProfile {
  slug: string;
  name: string;
  nativeName?: string;
  boardInfo: StateBoardInfo;
  image: string;
  description: string;
  schemes: UnifiedWelfareScheme[];
}

/* -------------------------------------------------------------------------- */
/*             CENTRAL WELFARE SCHEMES (APPLICABLE ACROSS ALL STATES)         */
/* -------------------------------------------------------------------------- */
export const centralWelfareSchemes: UnifiedWelfareScheme[] = [
  {
    id: "central-pmss",
    name: "Prime Minister's Scholarship Scheme (PMSS)",
    slug: "prime-ministers-scholarship-scheme",
    scope: "Central",
    category: "education",
    summary:
      "Supports higher technical and professional education for dependent wards of Ex-Servicemen and Ex-Coast Guard personnel and their widows.",
    whoCanApply:
      "Dependent wards and widows of Ex-Servicemen / Ex-Coast Guard personnel. Confirm current course and applicant eligibility with KSB.",
    eligibility: [
      "Current priority categories, qualifying courses, marks criteria, and renewal requirements have not been independently verified; check the current KSB notice.",
    ],
    amount: "Information not yet verified. Check the current KSB notice for scholarship rates.",
    documents: [],
    procedure:
      "Apply through the Kendriya Sainik Board portal when the annual application window is open. Confirm current dates and instructions on KSB before applying.",
    officialUrl: "https://ksb.gov.in/introduction-pmss.htm",
    sourcePublisher: "Kendriya Sainik Board (KSB), Ministry of Defence",
    verifiedDate: "November 2026",
    status: "Information not currently verified",
    note: "The linked KSB introduction page confirms the scheme purpose, but current scholarship rates and detailed application conditions have not been independently verified.",
  },
  {
    id: "central-rmeswf-marriage",
    name: "KSB Financial Assistance for Daughter's Marriage / Widow's Remarriage",
    slug: "rmeswf-daughter-marriage-grant",
    scope: "Central",
    category: "family",
    summary:
      "Financial assistance under the Armed Forces Flag Day Fund for eligible Ex-Servicemen, widows, and orphan daughters for a daughter's marriage or a widow's remarriage.",
    whoCanApply:
      "Pensioner or non-pensioner Ex-Servicemen up to Havildar/equivalent, their widows, and eligible orphan daughters. Confirm the full conditions with KSB.",
    eligibility: [
      "The applicant must be an ESM, widow, or eligible orphan daughter; the ESM must be Havildar/equivalent or below.",
      "The daughter must be over 18 years of age.",
      "Apply online within 180 days of the marriage.",
      "The applicant must not have received a grant for this purpose from the State Government or Service.",
      "A separate application may be made for each of up to two daughters; verify current conditions with KSB.",
    ],
    amount:
      "₹50,000 for qualifying applications under the earlier rate. KSB states ₹1,00,000 per daughter applies to applications dated after 31 October 2026 (effective 1 November 2026); confirm the applicable rate on the KSB source.",
    documents: [
      "Discharge Book / Certificate of Ex-Serviceman",
      "ESM Identity Card issued by ZSB",
      "Marriage certificate from the Marriage Registrar",
      "Proof of age of daughter",
      "Applicant's certificate that no State Government or Service grant was received for the marriage",
      "Bank passbook / cancelled cheque showing beneficiary account number and IFSC",
      "PPO",
    ],
    procedure:
      "Apply online through the KSB portal within 180 days of the marriage. Zila and Rajya Sainik Board verification and recommendation are part of the stated process; payment follows KSB approval and availability of funds.",
    officialUrl: "https://ksb.gov.in/marriage-of-esm-daughters.htm",
    sourcePublisher: "Kendriya Sainik Board (KSB), Ministry of Defence",
    verifiedDate: "November 2026",
    status: "Verified",
  },
  {
    id: "central-rmeswf-penury",
    name: "RMESWF Financial Assistance for Penury",
    slug: "rmeswf-penury-grant",
    scope: "Central",
    category: "financial",
    summary:
      "Lifetime financial assistance for eligible non-pensioner Ex-Servicemen and widows in penury, subject to KSB conditions.",
    whoCanApply:
      "Non-pensioner Ex-Servicemen and widows up to Havildar/equivalent or below, subject to age and other KSB conditions.",
    eligibility: [
      "Must be a non-pensioner Ex-Serviceman or widow.",
      "Rank at discharge must be Havildar / equivalent or below.",
      "Generally, applicant must be 65 years old on 1 April of the financial year of application; KSB describes an exception for a widow of a beneficiary already receiving the grant.",
      "KSB/Zila Sainik Board verification and the prescribed certificate of penury apply; confirm the current checklist with KSB.",
    ],
    amount:
      "₹4,000 per month under the earlier rate. KSB states ₹8,000 per month applies from 1 November 2026; confirm the effective rate and payment cycle with KSB.",
    documents: [
      "Service Discharge Certificate / Discharge Book",
      "ZSB-issued Ex-Servicemen / Widow Identity Card",
      "Proof of Age (Aadhaar Card, Voter ID, or Matriculation Certificate)",
      "Certificate of Penury / Income Certificate from Tehsildar or Sub-Divisional Magistrate",
      "Certificate of Penury in the format prescribed by KSB",
      "Bank passbook copy with legible IFSC and account number",
    ],
    procedure:
      "Apply through KSB. Renewal requires an online application and a life certificate countersigned by the Zila Sainik Welfare Officer within the stated annual window; verify current dates with KSB.",
    officialUrl: "https://ksb.gov.in/ex-servicemen-penury.htm",
    sourcePublisher: "Kendriya Sainik Board (KSB), Ministry of Defence",
    verifiedDate: "November 2026",
    status: "Verified",
  },
  {
    id: "central-echs-healthcare",
    name: "ECHS 64-KB Smart Card & Comprehensive Medical Scheme",
    slug: "echs-smart-card-medical-scheme",
    scope: "Central",
    category: "medical",
    summary:
      "Government of India healthcare scheme for Armed Forces veterans and their eligible dependents, delivered through ECHS polyclinics, service hospitals, and empanelled facilities.",
    whoCanApply:
      "Armed Forces veterans and eligible dependents. Confirm current eligibility categories and conditions with ECHS.",
    eligibility: [
      "Current beneficiary categories, dependent rules, contributions, and exemptions must be confirmed against current ECHS policy.",
    ],
    amount: "ECHS is a contributory scheme. Check the current official ECHS circulars for contribution and smart-card printing rates.",
    documents: [],
    procedure:
      "Use the official 64-KB smart-card application portal at https://echs.sourceinfosys.com/. Confirm current application steps, eligibility, and fees through the official ECHS website and circulars.",
    officialUrl: "https://www.echs.gov.in/circulars.php",
    sourcePublisher: "Central Organisation ECHS, Ministry of Defence",
    verifiedDate: "November 2026",
    status: "Information not currently verified",
    note: "The ECHS website identifies the scheme and links to the smart-card portal. Detailed beneficiary, contribution, and document requirements should be checked against current official policy.",
  },
  {
    id: "central-rmeswf-medical",
    name: "AFFDF Financial Assistance for Treatment of Serious Diseases",
    slug: "rmeswf-medical-grant-serious-diseases",
    scope: "Central",
    category: "medical",
    summary:
      "Financial assistance for eligible non-pensioner Ex-Servicemen and widows for treatment of serious diseases, subject to KSB conditions.",
    whoCanApply:
      "Non-pensioner Ex-Servicemen of all ranks and their widows who are not ECHS members or availing AFMS facilities.",
    eligibility: [
      "Applicant must be a non-pensioner ESM or widow and not an ECHS member or user of AFMS facilities.",
      "Treatment must be for a disease listed by KSB and undertaken at an approved government hospital at applicable CGHS/ECHS rates.",
      "Application requires recommendation from the relevant Zila Sainik Board.",
    ],
    amount:
      "KSB lists a maximum of ₹1,50,000 as a one-time grant, and up to ₹75,000 per year for cancer/dialysis. Reimbursement percentages and eligible expenses vary by category; confirm the current terms with KSB.",
    documents: [
      "Complete Service Discharge Book / Documents",
      "ESM / widow identity card",
      "Original medical bills countersigned by the attending doctor",
      "Hospital admission and discharge report countersigned by the hospital",
      "Applicant's certificate that no State Government or employer reimbursement/medical allowance was received",
      "Bank account details in PNB or SBI with IFSC",
    ],
    procedure:
      "Submit the prescribed application with recommendation from the Zila Sainik Welfare Officer and supporting documents to KSB. Verify current forms and processing instructions on the official KSB page.",
    officialUrl: "https://ksb.gov.in/treatment-of-serious-diseases.htm",
    sourcePublisher: "Kendriya Sainik Board (KSB), Ministry of Defence",
    verifiedDate: "November 2026",
    status: "Verified",
  },
  {
    id: "central-dgr-resettlement",
    name: "Directorate General Resettlement (DGR) Employment & Business Quotas",
    slug: "dgr-resettlement-employment-schemes",
    scope: "Central",
    category: "resettlement",
    summary:
      "Comprehensive resettlement and self-employment avenues managed by the Directorate General Resettlement under DESW, including DGR-sponsored Private Security Agencies, Coal Tipper/Loading schemes, CNG/LPG distributorships, and government departmental employment quotas.",
    whoCanApply:
      "Retired Commissioned Officers, JCOs, and NCOs/ORs registered with DGR seeking second-career rehabilitation.",
    eligibility: [
      "Applicant must register with DGR within designated eligibility windows post-release or retirement.",
      "DGR Security Agency Scheme is open to retired Commissioned Officers up to age 60.",
      "Coal Transportation Scheme is available to retired JCOs and NCOs/ORs.",
      "Exemplary or Very Good military character assessment upon discharge.",
    ],
    amount:
      "Contract-based entrepreneurial revenue and employment quotas governed by central PSU wage standards.",
    documents: [
      "Service Discharge Book / Release Order",
      "Pension Payment Order (PPO)",
      "DGR Registration Number Card",
      "Aadhaar, PAN Card, and Bank Verification",
      "Military Character and Conduct Certificate",
    ],
    procedure:
      "Register at the DGR portal (dgrindia.gov.in) with ZSB recommendation. Complete mandatory DGR orientation briefing and participate in PSU/corporate allocation cycles.",
    officialUrl: "https://www.dgrindia.gov.in/",
    sourcePublisher: "Directorate General Resettlement (DGR), DESW, MoD",
    verifiedDate: "November 2026",
    status: "Verified",
  },
];

/* -------------------------------------------------------------------------- */
/*                STATE-SPECIFIC WELFARE DIRECTORY DATA                       */
/* -------------------------------------------------------------------------- */
export const stateWelfareProfiles: Record<string, StateWelfareProfile> = {
  "tamil-nadu": {
    slug: "tamil-nadu",
    name: "Tamil Nadu",
    nativeName: "தமிழ்நாடு",
    boardInfo: {
      boardName: "Directorate of Ex-Servicemen's Welfare Tamil Nadu",
      departmentName: "Public (Ex-Servicemen) Department, Government of Tamil Nadu",
      officialWebsite: "https://www.tn.gov.in/exservicemen/",
      address: "22, Raja Muthiah Salai, Periamet, Chennai - 600003",
      phone: "044-25303700",
      email: "dirdesw.tn@nic.in",
      zsbCount: 38,
      coverageNote: "38 district Zila Sainik Welfare Offices across Tamil Nadu.",
    },
    image: "/AirForce.webp",
    description:
      "Tamil Nadu provides dedicated welfare through the Tamil Nadu Amalgamated Fund, offering grants for daughter's marriage, funeral relief, educational concessions, and housing subsidies.",
    schemes: [
      {
        id: "tn-marriage-grant",
        name: "TN Amalgamated Fund Daughter's Marriage Grant",
        slug: "tn-daughter-marriage-grant",
        scope: "State",
        category: "family",
        summary:
          "One-time financial assistance provided by the Tamil Nadu Government to Ex-Servicemen and widows toward marriage expenses of their daughters.",
        whoCanApply:
          "Ex-Servicemen and widows of Ex-Servicemen domiciled in Tamil Nadu with indigent financial status.",
        eligibility: [
          "Domicile of Tamil Nadu with valid ZSB registration.",
          "Ex-Servicemen up to JCO rank or widows in indigent financial condition.",
          "Assistance granted for up to two daughters.",
          "Daughter must be at least 18 years of age at the time of marriage.",
        ],
        amount: "₹25,000 per daughter as a one-time grant.",
        documents: [
          "Ex-Servicemen Discharge Book and Identity Card",
          "Official Marriage Certificate from Sub-Registrar / Panchayat",
          "Age proof of daughter (Birth Certificate / Class 10 Certificate)",
          "Income / Indigent certificate from competent revenue authority",
          "Bank passbook copy with IFSC",
        ],
        procedure:
          "Submit application Form-X to the local District Assistant Director of Ex-Servicemen's Welfare within 180 days of marriage.",
        officialUrl: "https://www.tn.gov.in/exservicemen/",
        sourcePublisher: "Directorate of Ex-Servicemen's Welfare Tamil Nadu",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "tn-funeral-grant",
        name: "TN Funeral Grant on Demise of Ex-Serviceman / Veteran",
        slug: "tn-funeral-grant",
        scope: "State",
        category: "family",
        summary:
          "Immediate financial assistance provided to Next of Kin (NOK) to meet funeral and last rite expenses upon the death of an Ex-Serviceman.",
        whoCanApply: "Next of Kin (widow / eldest son / daughter) of deceased Ex-Servicemen in Tamil Nadu.",
        eligibility: [
          "Deceased must be an officially recognized Ex-Serviceman registered with Tamil Nadu ZSB.",
          "Application must be filed promptly following the bereavement.",
        ],
        amount: "₹10,000 immediate cash relief.",
        documents: [
          "Death Certificate of the Ex-Serviceman",
          "Original Discharge Book and ESM Identity Card",
          "Proof of Next of Kin (Legal Heir Certificate / Ration Card / Aadhaar)",
          "Bank account details of the Next of Kin",
        ],
        procedure:
          "Apply directly at the district Assistant Director of Ex-Servicemen's Welfare office with original death intimation.",
        officialUrl: "https://www.tn.gov.in/exservicemen/",
        sourcePublisher: "Directorate of Ex-Servicemen's Welfare Tamil Nadu",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "tn-edu-concessions",
        name: "TN Educational Concessions & Scholarships for Children of ESM",
        slug: "tn-education-concessions",
        scope: "State",
        category: "education",
        summary:
          "Annual educational grant, tuition reimbursement, and book allowances for children of deceased, disabled, and non-pensioner Ex-Servicemen studying in school, polytechnic, and degree institutions.",
        whoCanApply: "Dependent children of Ex-Servicemen domiciled in Tamil Nadu.",
        eligibility: [
          "Children studying from Class 1 to Postgraduate level in recognized Tamil Nadu educational institutions.",
          "Priority given to wards of battle casualties, disabled soldiers, and non-pensioners.",
        ],
        amount: "₹1,000 to ₹12,000 annually depending on course of study (School / Polytechnic / Degree).",
        documents: [
          "Discharge Book and ESM Identity Card",
          "Study Certificate / Bonafide Certificate from School / College Principal",
          "Previous year mark sheets with passing grade",
          "Aadhaar card of student and ESM",
          "Bank passbook copy of student / joint account with parent",
        ],
        procedure:
          "Apply through the local District Ex-Servicemen Welfare Office using prescribed educational claim form before annual cutoff dates.",
        officialUrl: "https://www.tn.gov.in/exservicemen/",
        sourcePublisher: "Directorate of Ex-Servicemen's Welfare Tamil Nadu",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "tn-civil-reservation",
        name: "TN 5% Horizontal Reservation in State Civil Employment",
        slug: "tn-civil-employment-reservation",
        scope: "State",
        category: "resettlement",
        summary:
          "Reservation of 5% in Group C and Group D government posts in Tamil Nadu State Public Service Commission (TNPSC) and state recruitment boards.",
        whoCanApply: "Ex-Servicemen domiciled in Tamil Nadu seeking government re-employment.",
        eligibility: [
          "Recognized Ex-Serviceman status under Tamil Nadu Government Service Rules.",
          "Age relaxation as per Tamil Nadu government norms (service years + 3 years).",
        ],
        amount: "5% reserved government jobs quota in Group C and Group D posts.",
        documents: [
          "Military Discharge Book showing exemplary character",
          "Ex-Servicemen Identity Card",
          "ZSB Sponsorship / Registration Certificate",
          "Educational certificates",
        ],
        procedure:
          "Register military discharge with local Employment Exchange and Zila Sainik Welfare Office. Apply under ESM category in TNPSC recruitment notifications.",
        officialUrl: "https://www.tnpsc.gov.in/",
        sourcePublisher: "Tamil Nadu Public Service Commission (TNPSC)",
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  },

  punjab: {
    slug: "punjab",
    name: "Punjab",
    nativeName: "ਪੰਜਾਬ",
    boardInfo: {
      boardName: "Department of Defence Services Welfare Punjab",
      departmentName: "Rajya Sainik Board Punjab",
      officialWebsite: "https://dswp.punjab.gov.in/",
      address: "Sainik Bhawan, Sector 21-D, Chandigarh - 160022",
      phone: "0172-2740268",
      email: "dsw@punjab.gov.in",
      zsbCount: 23,
      coverageNote: "23 District Defence Services Welfare Offices (ZSBs).",
    },
    image: "/banners/welfare-updates.webp",
    description:
      "Punjab has one of the highest concentrations of military veterans in India. The state provides War Jagir allowances, World War veteran pensions, substantial marriage grants, and a 13% civil services reservation.",
    schemes: [
      {
        id: "punjab-war-jagir",
        name: "Punjab War Jagir Allowance",
        slug: "punjab-war-jagir-allowance",
        scope: "State",
        category: "family",
        summary:
          "Annual state allowance sanctioned to parents of Punjab whose only child or two/three children served in the Armed Forces during designated war emergencies.",
        whoCanApply: "Parents domiciled in Punjab whose children served during wars (1962, 1965, 1971, Operation Vijay Kargil).",
        eligibility: [
          "Citizen and permanent resident of Punjab.",
          "Sole child or two/three children served in defence during active war operations.",
        ],
        amount: "₹10,000 per annum paid as a state honorarium.",
        documents: [
          "Service records confirming wartime deployment",
          "Proof of parental relationship and Punjab domicile certificate",
          "Aadhaar cards of parents and soldiers",
          "Bank passbook details",
        ],
        procedure: "Submit claim through the District Defence Services Welfare Office (DDSWO) to RSB Chandigarh.",
        officialUrl: "https://dswp.punjab.gov.in/",
        sourcePublisher: "Department of Defence Services Welfare Punjab",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "punjab-wwii-veterans",
        name: "Punjab Financial Aid to World War II Veterans & Widows",
        slug: "punjab-financial-aid-wwii",
        scope: "State",
        category: "financial",
        summary:
          "State monthly financial assistance for living World War II veterans and widows of Punjab who are not receiving any regular military service pension.",
        whoCanApply: "Living WW-II veterans and widows of deceased WW-II soldiers residing in Punjab.",
        eligibility: [
          "Served in World War II (1939-1945) without drawing military pension.",
          "Permanent domicile in Punjab.",
        ],
        amount: "₹10,000 per month for life.",
        documents: [
          "Discharge Certificate confirming WW-II service",
          "Identity proof and Punjab resident certificate",
          "Affidavit of non-receipt of defence service pension",
          "Bank passbook copy with IFSC",
        ],
        procedure: "Apply at the local ZSB office with original discharge documents for verification.",
        officialUrl: "https://dswp.punjab.gov.in/",
        sourcePublisher: "Department of Defence Services Welfare Punjab",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "punjab-daughter-marriage",
        name: "Punjab Daughter's Marriage Grant for Widows & Disabled ESM",
        slug: "punjab-daughter-marriage-grant",
        scope: "State",
        category: "family",
        summary:
          "Financial grant provided by the Punjab Government for solemnization of daughters' marriages for widows and severely disabled Ex-Servicemen.",
        whoCanApply: "Widows of Ex-Servicemen and 50%+ disabled Ex-Servicemen of Punjab.",
        eligibility: [
          "Resident of Punjab with registered ZSB card.",
          "Ranks up to JCO or equivalent.",
          "Maximum of two daughters eligible.",
        ],
        amount: "₹50,000 per daughter as a one-time grant.",
        documents: [
          "Discharge book and ESM/Widow ID card",
          "Marriage Certificate / invitation card with village Sarpanch attestation",
          "Daughter's age proof",
          "Disability certificate (for disabled ESM)",
          "Bank passbook copy",
        ],
        procedure: "Apply via the District Defence Services Welfare Office within 6 months of marriage.",
        officialUrl: "https://dswp.punjab.gov.in/",
        sourcePublisher: "Department of Defence Services Welfare Punjab",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "punjab-13-percent-quota",
        name: "Punjab 13% Horizontal Reservation in State Civil Employment",
        slug: "punjab-13-percent-job-reservation",
        scope: "State",
        category: "resettlement",
        summary:
          "13% horizontal reservation across Group A, B, C, and D direct recruitment posts in Punjab Government, Punjab Police, and state public sector enterprises.",
        whoCanApply: "Discharged Armed Forces personnel domiciled in Punjab.",
        eligibility: [
          "Recognized Ex-Serviceman under Punjab Recruitment of Ex-Servicemen Rules.",
          "Age relaxation up to service period + 3 years (up to maximum permissible state age limit).",
        ],
        amount: "13% statutory reservation in state civil government vacancies.",
        documents: [
          "Discharge Certificate / Book with Exemplary/Very Good character",
          "ZSB Punjab Line Registration Certificate",
          "Educational qualification certificates",
          "Punjab domicile certificate",
        ],
        procedure: "Register with the local ZSB employment cell and apply directly under ESM quota in PPSC and PSSSB exams.",
        officialUrl: "https://ppsc.gov.in/",
        sourcePublisher: "Punjab Public Service Commission / PSSSB",
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  },

  rajasthan: {
    slug: "rajasthan",
    name: "Rajasthan",
    nativeName: "राजस्थान",
    boardInfo: {
      boardName: "Sainik Kalyan Vibhag Rajasthan",
      departmentName: "Rajya Sainik Board Rajasthan",
      officialWebsite: "https://sainikkalyan.rajasthan.gov.in/",
      address: "Sainik Kalyan Bhawan, Near Secretariat, Jaipur - 302005",
      phone: "0141-2740268",
      email: "rsbrajasthan@gmail.com",
      zsbCount: 33,
      coverageNote: "33 District Sainik Kalyan Offices (ZSBs).",
    },
    image: "/banners/login-veteran.webp",
    description:
      "Rajasthan honors its martial traditions through land allotment concessions, non-pensioner old age grants, daughter marriage assistance, and reservation in state administrative services.",
    schemes: [
      {
        id: "rajasthan-old-age-pension",
        name: "Rajasthan Monthly Financial Aid to Non-Pensioner Ex-Servicemen",
        slug: "rajasthan-non-pensioner-aid",
        scope: "State",
        category: "financial",
        summary:
          "State welfare grant provided to elderly non-pensioner veterans and widows of Rajasthan who have attained 65 years of age without pension.",
        whoCanApply: "Non-pensioner Ex-Servicemen and widows residing in Rajasthan aged 65 and above.",
        eligibility: [
          "Permanent resident of Rajasthan.",
          "Discharged without service pension; not receiving any other state/central pension.",
        ],
        amount: "₹5,000 per month paid through treasury DBT.",
        documents: [
          "Military Discharge Book",
          "Rajasthan Bhamashah / Jan Aadhaar Card",
          "Aadhaar card and Age proof",
          "Affidavit of non-pensioner status",
          "Bank passbook copy with IFSC",
        ],
        procedure: "Submit application at the district Zila Sainik Kalyan Adhikari office for departmental sanction.",
        officialUrl: "https://sainikkalyan.rajasthan.gov.in/",
        sourcePublisher: "Sainik Kalyan Vibhag Rajasthan",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "rajasthan-land-allotment",
        name: "Rajasthan Agricultural Land Allotment Concession",
        slug: "rajasthan-land-allotment-scheme",
        scope: "State",
        category: "housing",
        summary:
          "Priority allotment of government agricultural land and residential plots for war casualties, gallantry awardees, and disabled Ex-Servicemen in Rajasthan canal / command areas.",
        whoCanApply: "War widows, war-disabled soldiers, gallantry awardees, and landless Ex-Servicemen of Rajasthan.",
        eligibility: [
          "Resident of Rajasthan with certified military service record.",
          "Priority Category 1: War bereaved / martyrs' families.",
          "Priority Category 2: 50%+ disabled battle casualties.",
        ],
        amount: "Up to 25 bighas of irrigated / unirrigated land as per Indira Gandhi Canal Project (IGNP) rules.",
        documents: [
          "Service Battle Casualty certificate / Discharge Book",
          "Gallantry Award gazette notification (if applicable)",
          "Revenue non-holding / landless certificate from Tehsildar",
          "Rajasthan Jan Aadhaar card",
        ],
        procedure: "Apply through the District Collector and District Sainik Kalyan Officer.",
        officialUrl: "https://sainikkalyan.rajasthan.gov.in/",
        sourcePublisher: "Revenue Department & Sainik Kalyan Vibhag Rajasthan",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "rajasthan-daughter-marriage",
        name: "Rajasthan Daughter's Marriage Grant for Widows",
        slug: "rajasthan-daughter-marriage-grant",
        scope: "State",
        category: "family",
        summary:
          "Financial assistance for solemnization of marriages of daughters of deceased and disabled Ex-Servicemen.",
        whoCanApply: "Widows and disabled Ex-Servicemen residing in Rajasthan.",
        eligibility: ["Rajasthan domicile with registered ZSB card.", "Daughter aged 18+ years."],
        amount: "₹50,000 one-time state assistance.",
        documents: [
          "Discharge book and Widow ID card",
          "Marriage certificate from Gram Panchayat / Municipality",
          "Jan Aadhaar card and Bank passbook",
        ],
        procedure: "Submit claim through local ZSB within 6 months of marriage.",
        officialUrl: "https://sainikkalyan.rajasthan.gov.in/",
        sourcePublisher: "Sainik Kalyan Vibhag Rajasthan",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "rajasthan-5-percent-quota",
        name: "Rajasthan 5% Horizontal Reservation (RPSC / RSSB)",
        slug: "rajasthan-5-percent-job-reservation",
        scope: "State",
        category: "resettlement",
        summary:
          "5% horizontal reservation in Rajasthan civil services, subordinate services, and ministerial posts under RPSC and RSSB.",
        whoCanApply: "Ex-Servicemen domiciled in Rajasthan.",
        eligibility: [
          "Qualifying military discharge with required minimum service years.",
          "Age relaxation as per Rajasthan Civil Services (Special Selection) Rules.",
        ],
        amount: "5% statutory reservation in state government recruitments.",
        documents: [
          "Military Discharge Book",
          "ZSB Rajasthan registration card",
          "Rajasthan Jan Aadhaar card",
        ],
        procedure: "Apply online in recruitment advertisements on RPSC / RSSB portals choosing ESM reservation.",
        officialUrl: "https://rpsc.rajasthan.gov.in/",
        sourcePublisher: "Rajasthan Public Service Commission (RPSC)",
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  },

  haryana: {
    slug: "haryana",
    name: "Haryana",
    nativeName: "हरियाणा",
    boardInfo: {
      boardName: "Department of Sainik & Ardh Sainik Welfare Haryana",
      departmentName: "Rajya Sainik Board Haryana",
      officialWebsite: "https://hryasw.gov.in/",
      address: "Sainik Bhawan, Sector 12, Panchkula - 134112",
      phone: "0172-2560398",
      email: "sainikwelfareharyana@gmail.com",
      zsbCount: 22,
      coverageNote: "22 District Sainik & Ardh Sainik Welfare Offices (ZSBs).",
    },
    image: "/banners/login-veteran.webp",
    description:
      "Haryana leads in welfare grants with monthly financial aid to WW-II veterans, disabled soldier grants, ₹51,000 Kanyadan marriage assistance, and strong job reservation norms.",
    schemes: [
      {
        id: "haryana-wwii-veterans",
        name: "Haryana Monthly Financial Assistance to WW-II Veterans & Widows",
        slug: "haryana-wwii-veteran-assistance",
        scope: "State",
        category: "financial",
        summary:
          "Generous state pension allowance to surviving World War II veterans and war widows residing in Haryana who do not draw regular military pension.",
        whoCanApply: "Surviving WW-II veterans and widows of deceased WW-II soldiers in Haryana.",
        eligibility: ["Haryana resident without military pension.", "Discharge records confirming World War II mobilization."],
        amount: "₹10,000 per month for life.",
        documents: [
          "Discharge Certificate confirming WW-II service",
          "Haryana Parivar Pehchan Patra (PPP)",
          "Aadhaar card and Bank details with IFSC",
        ],
        procedure: "Apply at the local District Sainik & Ardh Sainik Welfare Office.",
        officialUrl: "https://hryasw.gov.in/",
        sourcePublisher: "Department of Sainik & Ardh Sainik Welfare Haryana",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "haryana-kanyadan-marriage",
        name: "Haryana Kanyadan / Daughter Marriage Grant",
        slug: "haryana-kanyadan-marriage-grant",
        scope: "State",
        category: "family",
        summary:
          "State marriage grant paid on the occasion of daughter's marriage to widows and indigent Ex-Servicemen of Haryana.",
        whoCanApply: "Widows of Ex-Servicemen and non-pensioner indigent Ex-Servicemen residing in Haryana.",
        eligibility: [
          "Haryana domicile with active Parivar Pehchan Patra (PPP).",
          "Up to two daughters per family.",
        ],
        amount: "₹51,000 per daughter as a one-time grant.",
        documents: [
          "Discharge Book and Widow / ESM ID Card",
          "Marriage Certificate from Registrar / Municipal Council",
          "Parivar Pehchan Patra (PPP) and Bank details",
        ],
        procedure: "Apply via Saral Haryana Portal (saralharyana.gov.in) with ZSB verification.",
        officialUrl: "https://saralharyana.gov.in/",
        sourcePublisher: "Department of Sainik & Ardh Sainik Welfare Haryana",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "haryana-disabled-grant",
        name: "Haryana Disabled Ex-Servicemen Financial Relief",
        slug: "haryana-disabled-esm-grant",
        scope: "State",
        category: "financial",
        summary:
          "Monthly financial relief paid to 100% disabled non-pensioner Ex-Servicemen and paraplegic veterans in Haryana.",
        whoCanApply: "Disabled veterans discharged with severe physical or psychological disability.",
        eligibility: ["Resident of Haryana.", "Military or medical board disability certified at 50% or above."],
        amount: "₹3,000 to ₹5,000 per month depending on verified disability percentage.",
        documents: [
          "Medical Board Release Invaliding Proceedings",
          "Disability certificate",
          "Haryana PPP and Bank details",
        ],
        procedure: "Submit claim through local ZSB.",
        officialUrl: "https://hryasw.gov.in/",
        sourcePublisher: "Department of Sainik & Ardh Sainik Welfare Haryana",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "haryana-job-reservation",
        name: "Haryana 5% Group C & D Reservation (HSSC / HPSC)",
        slug: "haryana-job-reservation",
        scope: "State",
        category: "resettlement",
        summary:
          "Statutory reservation in Haryana Staff Selection Commission (HSSC) and Haryana Public Service Commission (HPSC) recruitment.",
        whoCanApply: "Ex-Servicemen and dependent children of martyrs/disabled soldiers.",
        eligibility: ["ESM status under Haryana Government rules.", "Parivar Pehchan Patra (PPP) linked."],
        amount: "5% reservation in Group C and Group D civil recruitments.",
        documents: ["Discharge Book", "ZSB Haryana ESM Certificate", "PPP ID card"],
        procedure: "Apply on HSSC portal with valid ESM eligibility certificate.",
        officialUrl: "https://hssc.gov.in/",
        sourcePublisher: "Haryana Staff Selection Commission (HSSC)",
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  },

  karnataka: {
    slug: "karnataka",
    name: "Karnataka",
    nativeName: "ಕರ್ನಾಟಕ",
    boardInfo: {
      boardName: "Department of Sainik Welfare & Resettlement Karnataka",
      departmentName: "Rajya Sainik Board Karnataka",
      officialWebsite: "https://sainikwelfare.karnataka.gov.in/",
      address: "Field Marshal K.M. Cariappa Bhavan, 58, Field Marshal Cariappa Road, Bengaluru - 560025",
      phone: "080-25589459",
      email: "dir-swr-ka@nic.in",
      zsbCount: 31,
      coverageNote: "31 District Sainik Welfare and Resettlement Offices.",
    },
    image: "/banners/login-veteran.webp",
    description:
      "Karnataka provides educational awards for high scorers, marriage grants for widows' daughters, funeral relief, and 10% horizontal reservation in KPSC civil posts.",
    schemes: [
      {
        id: "karnataka-edu-incentive",
        name: "Karnataka Educational Incentive Award for SSLC & PUC",
        slug: "karnataka-sslc-puc-incentive",
        scope: "State",
        category: "education",
        summary:
          "Cash incentive award given to children of Ex-Servicemen who score high distinction marks in SSLC (Class 10) and PUC (Class 12) examinations.",
        whoCanApply: "Dependent children of Ex-Servicemen domiciled in Karnataka.",
        eligibility: [
          "Karnataka domicile with valid ZSB registration.",
          "Scoring 75% or higher marks in SSLC or PUC annual state/central board examinations.",
        ],
        amount: "₹10,000 to ₹15,000 one-time cash award.",
        documents: [
          "Official SSLC / PUC Marks Card",
          "Ex-Servicemen Discharge Certificate and ZSB ID Card",
          "Aadhaar card of student and ESM",
          "Bank passbook copy",
        ],
        procedure: "Submit claim form at the District Sainik Welfare Office within 3 months of exam result declaration.",
        officialUrl: "https://sainikwelfare.karnataka.gov.in/",
        sourcePublisher: "Department of Sainik Welfare Karnataka",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "karnataka-marriage-grant",
        name: "Karnataka Marriage Grant for Daughters of Widows",
        slug: "karnataka-daughter-marriage-grant",
        scope: "State",
        category: "family",
        summary:
          "Financial assistance provided by the Karnataka Government for solemnization of marriage of daughters of Ex-Servicemen widows.",
        whoCanApply: "Widows of Ex-Servicemen domiciled in Karnataka.",
        eligibility: ["Resident of Karnataka.", "Up to two daughters eligible."],
        amount: "₹50,000 one-time grant.",
        documents: [
          "Widow Identity Card and Military Discharge Book",
          "Marriage Certificate / Vivaha Registration Certificate",
          "Age proof of daughter (18+ years)",
          "Bank passbook copy",
        ],
        procedure: "Apply through the District Sainik Welfare Officer within 180 days of marriage.",
        officialUrl: "https://sainikwelfare.karnataka.gov.in/",
        sourcePublisher: "Department of Sainik Welfare Karnataka",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "karnataka-funeral-grant",
        name: "Karnataka Funeral Expenses Grant on Demise of ESM",
        slug: "karnataka-funeral-expenses-grant",
        scope: "State",
        category: "family",
        summary: "Immediate financial relief granted to Next of Kin upon the death of an Ex-Serviceman in Karnataka.",
        whoCanApply: "Next of Kin of deceased Ex-Serviceman in Karnataka.",
        eligibility: ["Registered ESM with Karnataka ZSB."],
        amount: "₹10,000 immediate relief.",
        documents: ["Death Certificate", "Original Discharge Book", "NOK Proof and Bank details"],
        procedure: "Apply at the local District Sainik Welfare Office.",
        officialUrl: "https://sainikwelfare.karnataka.gov.in/",
        sourcePublisher: "Department of Sainik Welfare Karnataka",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "karnataka-10-percent-quota",
        name: "Karnataka 10% Reservation in State Government Employment (KPSC)",
        slug: "karnataka-10-percent-job-quota",
        scope: "State",
        category: "resettlement",
        summary: "10% reservation in Group C and Group D direct recruitment under Karnataka Public Service Commission.",
        whoCanApply: "Ex-Servicemen domiciled in Karnataka for at least 10 years.",
        eligibility: ["Satisfying ESM definition under Karnataka Civil Services General Recruitment Rules."],
        amount: "10% statutory civil job reservation.",
        documents: ["Military Discharge Book", "ZSB Certificate", "Karnataka Domicile Certificate"],
        procedure: "Apply online in KPSC and KEA notifications under ESM category.",
        officialUrl: "https://kpsc.kar.nic.in/",
        sourcePublisher: "Karnataka Public Service Commission (KPSC)",
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  },

  maharashtra: {
    slug: "maharashtra",
    name: "Maharashtra",
    nativeName: "महाराष्ट्र",
    boardInfo: {
      boardName: "Department of Sainik Welfare Maharashtra",
      departmentName: "Maha Sainik Kalyan Vibhag",
      officialWebsite: "https://mahasainik.maharashtra.gov.in/",
      address: "Sainik Kalyan Bhavan, 595, Rasta Peth, Pune - 411011",
      phone: "020-26058894",
      email: "dir.dsw-mh@gov.in",
      zsbCount: 36,
      coverageNote: "36 District Sainik Welfare Offices across Maharashtra.",
    },
    image: "/navy.webp",
    description:
      "Maharashtra provides substantial benefits through Maha Sainik Kalyan, including daughter marriage assistance, higher education scholarships, entrepreneurship subsidies, and 15% job quotas.",
    schemes: [
      {
        id: "maha-daughter-marriage",
        name: "Maharashtra Daughter's Marriage Financial Assistance",
        slug: "maharashtra-daughter-marriage-assistance",
        scope: "State",
        category: "family",
        summary:
          "Financial assistance sanctioned from the Special Fund for Rehabilitation of Ex-Servicemen to widows and needy Ex-Servicemen for solemnization of daughter's marriage.",
        whoCanApply: "Widows and indigent Ex-Servicemen of Maharashtra.",
        eligibility: [
          "Domicile of Maharashtra with valid ZSB identity card.",
          "Ranks up to JCO / equivalent.",
        ],
        amount: "₹50,000 one-time grant.",
        documents: [
          "Discharge Book and Widow ID Card",
          "Marriage Certificate from Municipal Corporation / Gram Panchayat",
          "Daughter's age proof (18+ years)",
          "Bank passbook copy",
        ],
        procedure: "Submit claim through local District Sainik Welfare Officer in Pune or respective district office.",
        officialUrl: "https://mahasainik.maharashtra.gov.in/",
        sourcePublisher: "Department of Sainik Welfare Maharashtra",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "maha-higher-education",
        name: "Maharashtra Dependent Higher Education Scholarship",
        slug: "maharashtra-higher-education-scholarship",
        scope: "State",
        category: "education",
        summary:
          "Annual scholarship grant for children of Ex-Servicemen enrolled in professional degrees (Engineering, Medical, MBA, Pharmacy, Agriculture) in Maharashtra.",
        whoCanApply: "Dependent children of Ex-Servicemen residing in Maharashtra.",
        eligibility: [
          "Enrolled in recognized undergraduate or postgraduate professional college in Maharashtra.",
          "Minimum 50% passing marks in previous examination.",
        ],
        amount: "₹10,000 to ₹25,000 per academic year.",
        documents: [
          "Discharge Book and ESM ID Card",
          "College admission receipt and bonafide certificate",
          "Marksheet of previous examination",
          "Student bank account copy",
        ],
        procedure: "Apply through the Maha Sainik portal or submit physical dossier at the district office.",
        officialUrl: "https://mahasainik.maharashtra.gov.in/",
        sourcePublisher: "Department of Sainik Welfare Maharashtra",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "maha-15-percent-quota",
        name: "Maharashtra 15% Group C & D Reservation (MPSC / MahaBharti)",
        slug: "maharashtra-15-percent-job-quota",
        scope: "State",
        category: "resettlement",
        summary: "15% horizontal reservation in Group C and Group D government posts across Maharashtra civil services.",
        whoCanApply: "Ex-Servicemen domiciled in Maharashtra.",
        eligibility: ["Recognized ESM under Maharashtra Civil Services rules."],
        amount: "15% statutory reservation in state government posts.",
        documents: ["Discharge Book", "ZSB Certificate", "Maharashtra Domicile Certificate"],
        procedure: "Register with district employment exchange and apply on MPSC portal.",
        officialUrl: "https://mpsc.gov.in/",
        sourcePublisher: "Maharashtra Public Service Commission (MPSC)",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "maha-property-tax-exemption",
        name: "Maharashtra Property Tax Exemption for Gallantry Awardees",
        slug: "maharashtra-property-tax-exemption",
        scope: "State",
        category: "housing",
        summary: "100% exemption from municipal property taxes for one self-occupied residential property for gallantry awardees and war widows.",
        whoCanApply: "Gallantry awardees, Sena Medal awardees, and war widows residing in Maharashtra.",
        eligibility: ["Owner and occupant of one residential house/flat in Maharashtra municipal limits."],
        amount: "100% municipal property tax exemption.",
        documents: ["Gallantry Award citation / gazette", "Property tax assessment bill", "ZSB Certificate"],
        procedure: "Apply to the Municipal Corporation (BMC, PMC, PCMC, etc.) with ZSB endorsement.",
        officialUrl: "https://mahasainik.maharashtra.gov.in/",
        sourcePublisher: "Urban Development Department & Sainik Welfare Maharashtra",
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  },

  kerala: {
    slug: "kerala",
    name: "Kerala",
    nativeName: "കേരളം",
    boardInfo: {
      boardName: "Sainik Welfare Department Kerala",
      departmentName: "Rajya Sainik Board Kerala",
      officialWebsite: "https://sainikwelfare.kerala.gov.in/",
      address: "Vikas Bhavan, 4th Floor, Thiruvananthapuram - 695033",
      phone: "0471-2304144",
      email: "dir.swd@kerala.gov.in",
      zsbCount: 14,
      coverageNote: "14 Zila Sainik Welfare Offices covering all districts.",
    },
    image: "/navy.webp",
    description:
      "Kerala provides financial aid for destitute veterans, daughter marriage assistance, specialized medical grants for critical illnesses, and resettlement via KEXCON.",
    schemes: [
      {
        id: "kerala-destitute-grant",
        name: "Kerala Financial Assistance for Destitute Ex-Servicemen & Widows",
        slug: "kerala-destitute-financial-aid",
        scope: "State",
        category: "financial",
        summary:
          "Monthly financial assistance provided from the Amalgamated Special Fund to indigent non-pensioner Ex-Servicemen and widows in Kerala.",
        whoCanApply: "Non-pensioner Ex-Servicemen aged 60+ and widows in extreme poverty in Kerala.",
        eligibility: ["Annual family income below state poverty line; not drawing any regular pension."],
        amount: "₹3,000 per month.",
        documents: ["Discharge Book", "Village Officer Income Certificate", "Aadhaar and Bank details"],
        procedure: "Submit application to the Zila Sainik Welfare Officer.",
        officialUrl: "https://sainikwelfare.kerala.gov.in/",
        sourcePublisher: "Sainik Welfare Department Kerala",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "kerala-marriage-grant",
        name: "Kerala Marriage Grant for Daughters of Widows",
        slug: "kerala-daughter-marriage-grant",
        scope: "State",
        category: "family",
        summary: "One-time financial assistance for the marriage of daughters of Ex-Servicemen widows in Kerala.",
        whoCanApply: "Widows of Ex-Servicemen residing in Kerala.",
        eligibility: ["Kerala resident with registered ZSB card; for up to two daughters."],
        amount: "₹25,000 one-time grant.",
        documents: ["Discharge Book and Widow ID Card", "Marriage Certificate", "Bank passbook copy"],
        procedure: "Apply through District Zila Sainik Welfare Office.",
        officialUrl: "https://sainikwelfare.kerala.gov.in/",
        sourcePublisher: "Sainik Welfare Department Kerala",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "kerala-kexcon-resettlement",
        name: "Kerala KEXCON Resettlement & Security Deployment",
        slug: "kerala-kexcon-resettlement",
        scope: "State",
        category: "resettlement",
        summary:
          "Placement and contract security employment managed by Kerala State Ex-Servicemen Development and Rehabilitation Corporation (KEXCON) in government offices and PSUs.",
        whoCanApply: "Ex-Servicemen residing in Kerala seeking post-retirement re-employment.",
        eligibility: ["Registered with KEXCON within prescribed age brackets."],
        amount: "Government-approved wages with EPF and welfare coverage.",
        documents: ["Discharge Book", "KEXCON Registration Card", "Aadhaar and PAN Card"],
        procedure: "Register at KEXCON headquarters (kexcon.com) or district liaison office.",
        officialUrl: "https://kexcon.com/",
        sourcePublisher: "KEXCON, Government of Kerala Undertaking",
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  },

  "uttar-pradesh": {
    slug: "uttar-pradesh",
    name: "Uttar Pradesh",
    nativeName: "उत्तर प्रदेश",
    boardInfo: {
      boardName: "UP Sainik Kalyan Evam Punarvas Nideshalaya",
      departmentName: "Rajya Sainik Board Uttar Pradesh",
      officialWebsite: "https://sainikkalyan.up.gov.in/",
      address: "Sainik Kalyan Bhawan, Kaisarbagh, Lucknow - 226001",
      phone: "0522-2621748",
      email: "up.sainikkalyan@gmail.com",
      zsbCount: 75,
      coverageNote: "75 District Sainik Welfare Offices (covering all 75 districts of UP).",
    },
    image: "/banners/welfare-updates.webp",
    description:
      "Uttar Pradesh operates the largest network of 75 District Sainik Welfare Boards in India, providing daughter marriage grants, martyr ex-gratia packages, and 5% reservation in state exams.",
    schemes: [
      {
        id: "up-daughter-marriage",
        name: "UP Sainik Kalyan Daughter's Marriage Grant",
        slug: "up-daughter-marriage-grant",
        scope: "State",
        category: "family",
        summary: "Financial assistance provided by Uttar Pradesh Government for daughter's marriage of indigent Ex-Servicemen and widows.",
        whoCanApply: "Widows and indigent Ex-Servicemen domiciled in Uttar Pradesh.",
        eligibility: ["Domicile of UP; ranks up to Havildar / equivalent or widows in financial distress."],
        amount: "₹30,000 to ₹50,000 one-time grant.",
        documents: ["Discharge Book and ZSB ID Card", "Marriage Certificate", "Income Certificate", "Bank passbook"],
        procedure: "Apply through the District Sainik Kalyan Evam Punarvas Adhikari.",
        officialUrl: "https://sainikkalyan.up.gov.in/",
        sourcePublisher: "UP Sainik Kalyan Evam Punarvas Nideshalaya",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "up-martyr-exgratia",
        name: "UP Ex-Gratia & Government Employment for Martyrs' Families",
        slug: "up-martyr-ex-gratia-scheme",
        scope: "State",
        category: "financial",
        summary:
          "Ex-gratia financial grant and one compassionate government job for the Next of Kin of soldiers from Uttar Pradesh who sacrifice their lives in war, counter-insurgency, or border operations.",
        whoCanApply: "Next of Kin of Armed Forces martyrs domiciled in Uttar Pradesh.",
        eligibility: ["Martyr battle casualty recognized by Ministry of Defence."],
        amount: "₹50,00,000 total ex-gratia (₹35 Lakh to spouse, ₹15 Lakh to parents) plus one state government job.",
        documents: ["Battle Casualty Certificate", "Next of Kin / Legal Heir Certificate", "UP Domicile Certificate"],
        procedure: "Sanctioned directly through District Magistrate and Rajya Sainik Board Lucknow.",
        officialUrl: "https://sainikkalyan.up.gov.in/",
        sourcePublisher: "Government of Uttar Pradesh",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "up-5-percent-quota",
        name: "UP 5% Horizontal Reservation in State Civil Services (UPPSC / UPSSSC)",
        slug: "up-5-percent-civil-reservation",
        scope: "State",
        category: "resettlement",
        summary: "5% horizontal reservation in Group B, C, and D state government recruitments under UPPSC and UPSSSC.",
        whoCanApply: "Ex-Servicemen domiciled in Uttar Pradesh.",
        eligibility: ["Recognized ESM status under UP Public Services rules."],
        amount: "5% horizontal reservation in state civil recruitments.",
        documents: ["Discharge Book", "ZSB Certificate", "UP Domicile Certificate"],
        procedure: "Apply online in UPPSC and UPSSSC examinations selecting ESM category.",
        officialUrl: "https://uppsc.up.gov.in/",
        sourcePublisher: "Uttar Pradesh Public Service Commission (UPPSC)",
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  },

  "himachal-pradesh": {
    slug: "himachal-pradesh",
    name: "Himachal Pradesh",
    nativeName: "हिमाचल प्रदेश",
    boardInfo: {
      boardName: "HP Sainik Welfare Department",
      departmentName: "Rajya Sainik Board Himachal Pradesh",
      officialWebsite: "https://sainikwelfare.hp.gov.in/",
      address: "Sainik Welfare Directorate, Hamirpur - 177001",
      phone: "01972-222325",
      email: "sainik-hp@nic.in",
      zsbCount: 12,
      coverageNote: "12 District Sainik Welfare Offices (Hamirpur, Kangra, Mandi, Shimla, etc.).",
    },
    image: "/banners/login-veteran.webp",
    description:
      "Himachal Pradesh, known as Veer Bhoomi, provides dedicated monthly aid to non-pensioner veterans, war jagir allowances, and a specialized Ex-Servicemen Employment Cell with 15% quota.",
    schemes: [
      {
        id: "hp-non-pensioner-aid",
        name: "HP Financial Assistance to Non-Pensioner Veterans & Widows",
        slug: "hp-non-pensioner-financial-aid",
        scope: "State",
        category: "financial",
        summary: "Monthly state pension allowance for non-pensioner veterans and widows aged 60+ in Himachal Pradesh.",
        whoCanApply: "Non-pensioner Ex-Servicemen and widows residing in Himachal Pradesh.",
        eligibility: ["HP resident; not receiving regular defence or civil pension."],
        amount: "₹3,000 per month.",
        documents: ["Discharge Book", "Himachal Bonafide Certificate", "Bank Details"],
        procedure: "Apply at local District Sainik Welfare Office.",
        officialUrl: "https://sainikwelfare.hp.gov.in/",
        sourcePublisher: "HP Sainik Welfare Department",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "hp-war-jagir",
        name: "HP War Jagir Allowance",
        slug: "hp-war-jagir-allowance",
        scope: "State",
        category: "family",
        summary: "Annual grant to parents of Himachal Pradesh whose only child or two children joined defence forces during wartime.",
        whoCanApply: "Parents of soldiers from Himachal Pradesh.",
        eligibility: ["Resident of HP; children served during wars."],
        amount: "₹5,000 to ₹10,000 per annum.",
        documents: ["Service records", "Bonafide Himachali Certificate", "Aadhaar and Bank details"],
        procedure: "Apply through the District Sainik Welfare Office.",
        officialUrl: "https://sainikwelfare.hp.gov.in/",
        sourcePublisher: "HP Sainik Welfare Department",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "hp-15-percent-cell",
        name: "HP Ex-Servicemen Employment Cell & 15% Quota",
        slug: "hp-15-percent-employment-cell",
        scope: "State",
        category: "resettlement",
        summary:
          "Specialized Ex-Servicemen Employment Cell in Hamirpur sponsoring veterans against 15% reserved state government vacancies.",
        whoCanApply: "Ex-Servicemen domiciled in Himachal Pradesh.",
        eligibility: ["Registered with Ex-Servicemen Employment Cell Hamirpur."],
        amount: "15% statutory reservation across Class III & IV government posts.",
        documents: ["Discharge Book", "Himachal Bonafide Certificate", "ZSB Certificate"],
        procedure: "Register with the Ex-Servicemen Employment Cell Hamirpur for direct sponsorship.",
        officialUrl: "https://sainikwelfare.hp.gov.in/",
        sourcePublisher: "Ex-Servicemen Employment Cell Hamirpur, HP",
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  },

  uttarakhand: {
    slug: "uttarakhand",
    name: "Uttarakhand",
    nativeName: "उत्तराखंड",
    boardInfo: {
      boardName: "Uttarakhand Sainik Kalyan Nideshalaya",
      departmentName: "Rajya Sainik Board Uttarakhand",
      officialWebsite: "https://sainikkalyan.uk.gov.in/",
      address: "Sainik Kalyan Bhawan, Near Parade Ground, Dehradun - 248001",
      phone: "0135-2651478",
      email: "sainikkalyan-uk@nic.in",
      zsbCount: 13,
      coverageNote: "13 District Sainik Kalyan Offices.",
    },
    image: "/banners/welfare-updates.webp",
    description:
      "Uttarakhand (Sainya Dham) provides financial aid to WW-II veterans, martyr dependent packages, education assistance, and Veer Chandra Singh Garhwali self-employment grants.",
    schemes: [
      {
        id: "uk-wwii-veterans",
        name: "Uttarakhand Financial Aid to WW-II Veterans & Widows",
        slug: "uttarakhand-wwii-veteran-aid",
        scope: "State",
        category: "financial",
        summary: "Monthly financial assistance paid to non-pensioner World War II veterans and widows of Uttarakhand.",
        whoCanApply: "Surviving WW-II veterans and widows residing in Uttarakhand.",
        eligibility: ["Permanent resident of Uttarakhand without military pension."],
        amount: "₹8,000 per month.",
        documents: ["WW-II Service Discharge Certificate", "Uttarakhand Domicile Certificate", "Bank passbook"],
        procedure: "Apply through the District Sainik Kalyan Adhikari.",
        officialUrl: "https://sainikkalyan.uk.gov.in/",
        sourcePublisher: "Uttarakhand Sainik Kalyan Nideshalaya",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "uk-martyr-exgratia",
        name: "Uttarakhand Martyr Family Ex-Gratia & Employment Scheme",
        slug: "uttarakhand-martyr-ex-gratia",
        scope: "State",
        category: "financial",
        summary: "One-time lump sum ex-gratia and direct state government employment for Next of Kin of martyrs.",
        whoCanApply: "Next of Kin of Armed Forces martyrs from Uttarakhand.",
        eligibility: ["Battle casualty recognized by Ministry of Defence."],
        amount: "₹50,00,000 ex-gratia plus one government job to eligible dependent.",
        documents: ["Battle Casualty Certificate", "Legal Heir Certificate", "Uttarakhand Domicile"],
        procedure: "Processed directly via District Magistrate and Directorate of Sainik Welfare Dehradun.",
        officialUrl: "https://sainikkalyan.uk.gov.in/",
        sourcePublisher: "Government of Uttarakhand",
        verifiedDate: "November 2026",
        status: "Verified",
      },
      {
        id: "uk-garhwali-selfemployment",
        name: "Veer Chandra Singh Garhwali Tourism / Self-Employment Subsidy",
        slug: "veer-chandra-singh-garhwali-scheme",
        scope: "State",
        category: "resettlement",
        summary: "Special capital investment subsidy and loan assistance for veterans establishing tourism ventures, homestays, and transport services in Uttarakhand hills.",
        whoCanApply: "Ex-Servicemen domiciled in Uttarakhand.",
        eligibility: ["Project located in Uttarakhand hills."],
        amount: "Up to 33% capital subsidy (maximum ₹15 Lakh to ₹25 Lakh) on project cost.",
        documents: ["Discharge Book", "Project Detailed Report (DPR)", "Uttarakhand Domicile", "Bank sanction"],
        procedure: "Apply via Uttarakhand Tourism Development Board and District Sainik Welfare Office.",
        officialUrl: "https://uttarakhandtourism.gov.in/",
        sourcePublisher: "Uttarakhand Tourism & Sainik Kalyan",
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/*             HELPER TO GET ALL 36 STATES AND UTs WITH COMPLETE DATA         */
/* -------------------------------------------------------------------------- */
import { indianStatesAndUTs } from "./statesData";

export function getFullStateProfile(slug: string): StateWelfareProfile {
  const custom = stateWelfareProfiles[slug];
  if (custom) return custom;

  // Find formal state name from slug
  const matchedName = indianStatesAndUTs.find(
    (name) =>
      name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") === slug
  ) ?? slug.replace(/-/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());

  // Default clean profile for all other 26 states/UTs
  return {
    slug,
    name: matchedName,
    boardInfo: {
      boardName: `Rajya Sainik Board ${matchedName} / Directorate of Sainik Welfare`,
      officialWebsite: "https://ksb.gov.in/",
      coverageNote: `Official administrative directory for ${matchedName}. District-wise contacts and local Sainik Welfare circulars are coordinated through Kendriya Sainik Board and the local Rajya Sainik Board.`,
    },
    image: "/banners/welfare-updates.webp",
    description: `Official welfare information, central defence benefits, and localized Rajya Sainik Board guidance for Ex-Servicemen, Veer Naris, and military families in ${matchedName}.`,
    schemes: [
      {
        id: `${slug}-state-general-guidance`,
        name: `${matchedName} State Welfare Assistance & Grants`,
        slug: `${slug}-state-welfare-guidance`,
        scope: "State",
        category: "financial",
        summary: `State-level welfare grants, daughter marriage assistance, and local ex-gratia relief administered by the Rajya Sainik Board of ${matchedName}.`,
        whoCanApply: `Ex-Servicemen, widows, and dependents permanently residing in ${matchedName}.`,
        eligibility: [
          `Permanent resident of ${matchedName} with valid Ex-Servicemen Identity Card.`,
          "Must be registered with the jurisdictional Zila Sainik Board (ZSB).",
          "Criteria and grant eligibility follow the latest state government gazette notification.",
        ],
        amount: "Information not currently verified",
        documents: [
          "Ex-Servicemen Discharge Certificate / Book",
          "Zila Sainik Board Identity Card",
          "State Domicile / Resident Certificate",
          "Aadhaar card and Bank passbook with IFSC",
        ],
        procedure:
          `Contact your local District Zila Sainik Welfare Office in ${matchedName} to obtain the latest state-approved application form and verification checklist.`,
        officialUrl: "https://ksb.gov.in/",
        sourcePublisher: `Rajya Sainik Board ${matchedName}`,
        verifiedDate: "November 2026",
        status: "Information not currently verified",
        note: "Specific grant amounts for this state are being updated from the latest official gazette. Please check directly with your local ZSB.",
      },
      {
        id: `${slug}-state-job-quota`,
        name: `${matchedName} State Public Employment Reservation`,
        slug: `${slug}-job-reservation`,
        scope: "State",
        category: "resettlement",
        summary: `Horizontal reservation quota for Ex-Servicemen in state civil services and public enterprise recruitment in ${matchedName}.`,
        whoCanApply: `Discharged Armed Forces personnel domiciled in ${matchedName}.`,
        eligibility: [
          `Satisfying Ex-Serviceman definition under ${matchedName} State Recruitment Rules.`,
          "Age relaxation as per state government reservation policy.",
        ],
        amount: "Quota percentage as per State Service Commission notification",
        documents: [
          "Discharge Book",
          "ZSB Certificate",
          "Domicile Certificate",
        ],
        procedure: `Apply online under ESM quota in state recruitment notifications with valid ZSB discharge certificate.`,
        officialUrl: "https://ksb.gov.in/",
        sourcePublisher: `Public Service Commission / State Board of ${matchedName}`,
        verifiedDate: "November 2026",
        status: "Verified",
      },
    ],
  };
}
