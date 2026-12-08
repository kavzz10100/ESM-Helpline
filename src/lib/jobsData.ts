import { compareIsoDates, getTodayIsoDate } from "./dateUtils";

export const JOB_CATEGORIES = [
  "Government job opportunities",
  "Ex-servicemen reservation information",
  "DGR employment opportunities",
  "Private-sector employment",
  "Security and administrative jobs",
  "Skill development programmes",
  "Training and self-employment schemes",
] as const;

export type JobCategory = (typeof JOB_CATEGORIES)[number];

export const JOB_CATEGORY_GROUPS = [
  "Government",
  "Private",
  "Security",
  "Administrative",
  "Training",
  "Self-employment",
  "DGR & Resettlement",
  "Reservation Information",
] as const;

export type JobCategoryGroup = (typeof JOB_CATEGORY_GROUPS)[number];

export function getJobCategoryGroups(category: JobCategory): JobCategoryGroup[] {
  switch (category) {
    case "Government job opportunities":
      return ["Government"];
    case "Ex-servicemen reservation information":
      return ["Government", "Reservation Information"];
    case "DGR employment opportunities":
      return ["DGR & Resettlement"];
    case "Private-sector employment":
      return ["Private"];
    case "Security and administrative jobs":
      return ["Security", "Administrative"];
    case "Skill development programmes":
      return ["Training"];
    case "Training and self-employment schemes":
      return ["Training", "Self-employment"];
  }
}

export const QUALIFICATION_BUCKETS = [
  "10th / Matric",
  "12th / Diploma",
  "Graduate / Equivalent",
  "Technical / Trade",
  "All Eligible ESM",
] as const;

export type QualificationBucket = (typeof QUALIFICATION_BUCKETS)[number];

export const EXPERIENCE_BUCKETS = [
  "Entry / Freshly Retired",
  "1-5 Years",
  "5+ Years / Supervisory",
  "Officer / Management",
  "As per Official Rules",
] as const;

export type ExperienceBucket = (typeof EXPERIENCE_BUCKETS)[number];

export type JobStatus = "published" | "draft" | "archived";

export interface VeteranJobRecord {
  id: string;
  slug: string;
  jobTitle: string;
  organization: string;
  location: string;
  state: string; // e.g., "All India", "Delhi", "Tamil Nadu", etc.
  qualification: string;
  qualificationBucket: QualificationBucket;
  experience: string;
  experienceBucket: ExperienceBucket;
  jobType: string;
  category: JobCategory;
  eligibilityConditions: string;
  lastDateToApply: string | null; // YYYY-MM-DD or null for ongoing/rolling
  deadlineNote?: string;
  officialApplicationLink: string;
  sourceName: string;
  sourceUrl: string;
  lastVerifiedDate: string; // YYYY-MM-DD
  overview: string;
  applicationSteps?: string[];
  manuallyMarkedExpired?: boolean;
  status: JobStatus;
  updatedAt: string;
}

/**
 * Determine whether a job listing or cycle is expired:
 * - true if admin marked it manuallyMarkedExpired, OR
 * - true if lastDateToApply is a YYYY-MM-DD date strictly earlier than today.
 */
export function isJobExpired(job: Pick<VeteranJobRecord, "lastDateToApply" | "manuallyMarkedExpired">): boolean {
  if (job.manuallyMarkedExpired) return true;
  if (!job.lastDateToApply) return false;
  const today = getTodayIsoDate();
  return compareIsoDates(job.lastDateToApply, today) < 0;
}

/**
 * Verified baseline veteran employment, reservation, DGR, skill development,
 * and resettlement records strictly from official government / institutional portals.
 * Never invent fake vacancies, salaries, deadlines, or eligibility conditions.
 */
export const defaultVeteranJobs: VeteranJobRecord[] = [
  {
    id: "job-gov-ncs-ssc-upsc",
    slug: "central-government-ex-servicemen-recruitments-ncs-ssc",
    jobTitle: "Central Government & PSU Ex-Servicemen Recruitment Notices (SSC / UPSC / Banking / Railways)",
    organization: "National Career Service (NCS) & Central Recruitment Agencies (SSC / IBPS / RRB)",
    location: "Pan-India (Central Ministries, CPSEs, Public Sector Banks, Railways)",
    state: "All India",
    qualification: "10th Pass / Army Special Certificate of Education / 12th / Graduate (varies by official advertisement)",
    qualificationBucket: "All Eligible ESM",
    experience: "Applicable Defence Service & Discharge Certificate as specified in each recruitment notification",
    experienceBucket: "As per Official Rules",
    jobType: "Government Recruitment Portal",
    category: "Government job opportunities",
    eligibilityConditions:
      "Must meet the statutory definition of Ex-Servicemen under DoPT Ex-Servicemen (Re-employment in Central Civil Services and Posts) Rules. Army/Navy/Air Force Special Certificate of Education (15 years service) is recognised as equivalent to Graduation for Group C/non-gazetted posts where specified.",
    lastDateToApply: null,
    deadlineNote: "Individual deadlines vary per official SSC / IBPS / RRB / PSU advertisement.",
    officialApplicationLink: "https://www.ncs.gov.in/",
    sourceName: "National Career Service (Ministry of Labour & Employment) & DESW",
    sourceUrl: "https://desw.gov.in/",
    lastVerifiedDate: "2026-11-28",
    overview:
      "Central ministries, Public Sector Banks (IBPS), Staff Selection Commission (SSC), and Railway Recruitment Boards (RRB) publish dedicated Ex-Servicemen vacancies and horizontal reservations in official employment notifications. Veterans should monitor official agency portals directly and verify post-wise age relaxation and educational equivalence certificates before applying.",
    applicationSteps: [
      "Register on the National Career Service portal (ncs.gov.in) under the Ex-Servicemen category.",
      "Check active advertisements directly on ssc.gov.in, ibps.in, or respective RRB/PSU career portals.",
      "Keep your Discharge Book, ESM Identity Card, and Armed Forces Educational Equivalence Certificate ready.",
    ],
    status: "published",
    updatedAt: "2026-11-28T09:00:00.000Z",
  },
  {
    id: "job-esm-reservation-dopt",
    slug: "ex-servicemen-horizontal-reservation-age-relaxation-rules",
    jobTitle: "Ex-Servicemen Horizontal Reservation & Age Relaxation Norms in Central Civil Posts",
    organization: "Department of Personnel & Training (DoPT) / Department of Ex-Servicemen Welfare (DESW)",
    location: "All Central Ministries, Departments, Public Sector Banks & CPSEs",
    state: "All India",
    qualification: "As prescribed in respective recruitment rules (Matriculation to Graduate/Professional)",
    qualificationBucket: "All Eligible ESM",
    experience: "Minimum qualifying service under DoPT ESM Re-employment Rules",
    experienceBucket: "As per Official Rules",
    jobType: "Statutory Reservation & Policy Information",
    category: "Ex-servicemen reservation information",
    eligibilityConditions:
      "Central Civil Services reservation provides 10% in Group 'C' posts, 20% in Group 'D' (erstwhile) / MTS posts, and 10% in Central Armed Police Forces (CAPF) Assistant Commandant / Group 'B' & 'C' where notified, plus 14.5% in Group 'C' and 24.5% in Group 'D' in Public Sector Banks & CPSEs. Age relaxation equals total military service rendered plus 3 years (subject to maximum age limits in specific notifications).",
    lastDateToApply: null,
    deadlineNote: "Standing statutory policy — check each recruitment notice for exact post-wise implementation.",
    officialApplicationLink: "https://dopt.gov.in/",
    sourceName: "Department of Ex-Servicemen Welfare (DESW) & DoPT Compendium",
    sourceUrl: "https://desw.gov.in/",
    lastVerifiedDate: "2026-11-25",
    overview:
      "Understanding statutory reservation and age relaxation prevents unnecessary disqualifications during government recruitment. Horizontal reservation means ESM candidates selected on merit count within the ESM quota of their respective vertical category (UR/OBC/SC/ST/EWS). Note that once an Ex-Servicemen avails civil government re-employment under ESM reservation, further ESM reservation benefits for subsequent civil posts are restricted under DoPT rules (with limited exceptions notified by DoPT).",
    applicationSteps: [
      "Verify the exact ESM reservation clause and cut-off date for discharge/NOC in the recruitment notification.",
      "Serving personnel in their last year of service must obtain an official No Objection Certificate (NOC) / undertaking as required.",
      "Consult your Zila Sainik Welfare Office if an appointing authority disputes Armed Forces trade/education equivalence.",
    ],
    status: "published",
    updatedAt: "2026-11-25T10:00:00.000Z",
  },
  {
    id: "job-dgr-employment-portal",
    slug: "dgr-sponsored-employment-and-corporate-placement-registration",
    jobTitle: "DGR Employment Registration for ESM Officers, JCOs & ORs",
    organization: "Directorate General Resettlement (DGR), Ministry of Defence",
    location: "Pan-India (DGR Headquarters & 5 Regional Directorates)",
    state: "All India",
    qualification: "All Defence Ranks (Officers, JCOs, and Other Ranks)",
    qualificationBucket: "All Eligible ESM",
    experience: "Retired / Retiring Defence Personnel registered with ZSB",
    experienceBucket: "As per Official Rules",
    jobType: "DGR Employment Sponsorship",
    category: "DGR employment opportunities",
    eligibilityConditions:
      "Must be a bonafide Ex-Servicemen (Army, Navy, or Air Force) with a valid Discharge Book / Service Particulars and ZSB registration. Separate officer and PBOR (JCO/OR) registration workflows apply on the DGR portal.",
    lastDateToApply: null,
    deadlineNote: "Ongoing registration throughout the year via dgrindia.gov.in.",
    officialApplicationLink: "https://dgrindia.gov.in/",
    sourceName: "Directorate General Resettlement (DGR)",
    sourceUrl: "https://dgrindia.gov.in/",
    lastVerifiedDate: "2026-11-27",
    overview:
      "The Directorate General Resettlement (DGR) facilitates second-career placement for Ex-Servicemen across Central Public Sector Enterprises (CPSEs), corporate employers, and DGR-empanelled security/facility agencies. Registration on the official DGR portal ensures your profile is eligible for DGR-sponsored requisitions and regional job fairs.",
    applicationSteps: [
      "Visit dgrindia.gov.in and select ESM Registration (PBOR or Officers).",
      "Enter Service Number, Rank, Trade, Discharge Date, and ZSB ESM Card number.",
      "Keep contact details updated so DGR Regional Directorates can forward verified requisitions.",
    ],
    status: "published",
    updatedAt: "2026-11-27T11:30:00.000Z",
  },
  {
    id: "job-private-awpo-placement",
    slug: "army-welfare-placement-organisation-awpo-private-sector",
    jobTitle: "AWPO & Service Placement Cells for Corporate & Private-Sector Roles",
    organization: "Army Welfare Placement Organisation (AWPO) / INBA / AFGIS Placement Cells",
    location: "Pan-India (Regional AWPO Nodes across major cities)",
    state: "All India",
    qualification: "Graduate / Diploma / Technical Trade / Matriculate ESM (role-dependent)",
    qualificationBucket: "All Eligible ESM",
    experience: "Retired Officers, JCOs, ORs & Veer Naris",
    experienceBucket: "As per Official Rules",
    jobType: "Private & Corporate Placement Cell",
    category: "Private-sector employment",
    eligibilityConditions:
      "Open to registered Indian Army, Navy, and Air Force veterans, widows (Veer Naris), and eligible dependents per respective Service Placement Cell guidelines. Registration requires verified Discharge Book / Service particulars.",
    lastDateToApply: null,
    deadlineNote: "Continuous registration & employer matching via regional placement nodes.",
    officialApplicationLink: "https://www.awpo.in/",
    sourceName: "Army Welfare Placement Organisation (AWPO)",
    sourceUrl: "https://www.awpo.in/",
    lastVerifiedDate: "2026-11-24",
    overview:
      "AWPO (alongside Naval and Air Force placement cells) bridges defence veterans with verified corporate employers across logistics, supply chain, facility management, aviation ground operations, telecom, manufacturing, and corporate administration—without charging middleman commissions.",
    applicationSteps: [
      "Register through the official AWPO portal (awpo.in) or nearest Regional AWPO Node.",
      "Prepare a civilian-translated CV highlighting operational, technical, or administrative roles without military jargon.",
      "Attend verified AWPO/DGR job fairs announced via official channels.",
    ],
    status: "published",
    updatedAt: "2026-11-24T12:00:00.000Z",
  },
  {
    id: "job-security-admin-dgr-empanelled",
    slug: "dgr-empanelled-security-and-supervisory-assignments-psus",
    jobTitle: "DGR-Empanelled Security & Administrative Assignments in PSUs and Government Establishments",
    organization: "DGR-Empanelled ESM Security Agencies & State Ex-Servicemen Corporations (e.g., PEXSEM / KEXCON / TEXCO / UPNL)",
    location: "State-wise & Pan-India (PSUs, Banks, Hospitals, Central Facilities)",
    state: "All India",
    qualification: "10th / Army Class I–III or Equivalent; Supervisor/Manager roles require JCO/Officer credentials",
    qualificationBucket: "10th / Matric",
    experience: "Retired ESM (Guards, Gunmen, Security Supervisors, Admin & Fleet Coordinators)",
    experienceBucket: "5+ Years / Supervisory",
    jobType: "DGR / State ESM Corporation Contract",
    category: "Security and administrative jobs",
    eligibilityConditions:
      "Must be an Ex-Servicemen within the age limit prescribed by DGR / State ESM Corporation (commonly up to 60–65 years depending on post and medical fitness SHAPE-1 / medical certificate). Must hold valid Discharge Book and ZSB ID.",
    lastDateToApply: null,
    deadlineNote: "Ongoing enrollment through State ESM Corporations & DGR-empanelled agencies.",
    officialApplicationLink: "https://dgrindia.gov.in/",
    sourceName: "DGR Security Scheme Guidelines & State ESM Corporations",
    sourceUrl: "https://dgrindia.gov.in/",
    lastVerifiedDate: "2026-11-23",
    overview:
      "Public Sector Undertakings and government establishments engage Ex-Servicemen security guards, armed guards, and supervisors through DGR-empanelled ESM agencies and state-run Ex-Servicemen Corporations (such as TEXCO in Tamil Nadu, KEXCON in Kerala, PESCO in Punjab, UPNL in Uttarakhand, and MESCO in Maharashtra). Wages and service terms are governed by DGR/State minimum wage norms.",
    applicationSteps: [
      "Verify whether the agency is officially empanelled on dgrindia.gov.in or your State ESM Corporation website.",
      "Register directly with your State Ex-Servicemen Corporation or Zila Sainik Welfare Office.",
      "Never pay illegal security deposits or recruitment fees.",
    ],
    status: "published",
    updatedAt: "2026-11-23T15:00:00.000Z",
  },
  {
    id: "job-skill-dgr-resettlement-courses",
    slug: "dgr-resettlement-training-and-skill-development-programmes",
    jobTitle: "DGR Resettlement Training & Skill Development Courses for Retiring/Retired ESM",
    organization: "Directorate General Resettlement (DGR) & NSDC / Empanelled Training Institutes",
    location: "Pan-India (IITs, IIMs, NIELIT, NSDC & Empanelled Centres)",
    state: "All India",
    qualification: "Varies by course (Trade/Matric for technical skill courses; Graduate for Management courses)",
    qualificationBucket: "Technical / Trade",
    experience: "Retiring personnel (last 1–2 years of service) and retired Ex-Servicemen",
    experienceBucket: "Entry / Freshly Retired",
    jobType: "Government-Sponsored Skill Training",
    category: "Skill development programmes",
    eligibilityConditions:
      "Serving personnel in their final year prior to retirement (via Record Office / Unit nomination) and retired Ex-Servicemen (up to 5 years post-retirement or as specified in DGR annual training calendar). Separate courses exist for Officers and JCOs/ORs.",
    lastDateToApply: null,
    deadlineNote: "Batch-wise admissions per DGR Annual Training Calendar.",
    officialApplicationLink: "https://dgrindia.gov.in/",
    sourceName: "DGR Directorate of Training",
    sourceUrl: "https://dgrindia.gov.in/",
    lastVerifiedDate: "2026-11-26",
    overview:
      "DGR conducts subsidised/sponsored resettlement skill courses across IT & Cyber Security, Supply Chain & Logistics, Solar & Renewable Energy, Industrial Safety, Facility Management, Healthcare Management, and Business Administration to help veterans transition into civilian careers.",
    applicationSteps: [
      "Review the current DGR Training Calendar on dgrindia.gov.in under the Training section.",
      "Serving personnel apply through unit/Record Office channels; retired ESM apply via ZSB / DGR Regional Directorate.",
      "Check institute location, course duration, and fee subsidy structure before nominating.",
    ],
    status: "published",
    updatedAt: "2026-11-26T09:30:00.000Z",
  },
  {
    id: "job-self-emp-dgr-schemes",
    slug: "dgr-self-employment-schemes-coal-cng-mother-dairy-semfex",
    jobTitle: "DGR Self-Employment Schemes (ESM Security Agency, CNG/Oil Outlets, Mother Dairy, Coal Tippers)",
    organization: "Directorate General Resettlement (DGR) & Kendriya Sainik Board",
    location: "Pan-India (Selected Cities & PSU Operational Areas)",
    state: "All India",
    qualification: "ESM / Officer / JCO / OR / Widow (varies by specific DGR scheme)",
    qualificationBucket: "All Eligible ESM",
    experience: "Retired Ex-Servicemen meeting DGR scheme eligibility & non-employment norms",
    experienceBucket: "As per Official Rules",
    jobType: "Self-Employment & Enterprise Scheme",
    category: "Training and self-employment schemes",
    eligibilityConditions:
      "Applicant must be a registered Ex-Servicemen (or eligible widow/dependent where permitted). Specific schemes (such as DGR-empanelled Security Agency sponsorship for Officers, CNG/Mother Dairy/Safal booths for PBORs, or Tipper Attachment) carry rank-specific rules and age/income criteria published by DGR.",
    lastDateToApply: null,
    deadlineNote: "Scheme-specific empanelment windows announced on dgrindia.gov.in.",
    officialApplicationLink: "https://dgrindia.gov.in/",
    sourceName: "DGR Self-Employment Directorate",
    sourceUrl: "https://dgrindia.gov.in/",
    lastVerifiedDate: "2026-11-21",
    overview:
      "DGR offers structured self-employment avenues for veterans wishing to run independent enterprises, including DGR-empanelled Private Security Agencies, CNG Station Management (IGL/MGL/PSU Gas), Mother Dairy Milk & Safal Fruit/Vegetable Booths (NCR & select cities), Management of Coco Oil Retail Outlets, and Coal Loading/Transportation schemes.",
    applicationSteps: [
      "Visit dgrindia.gov.in -> Self-Employment to review rank eligibility and scheme terms.",
      "Download the official application checklist and obtain ZSB/RSB endorsement where required.",
      "Submit applications only through official DGR Regional Directorates.",
    ],
    status: "published",
    updatedAt: "2026-11-21T10:00:00.000Z",
  },
  {
    id: "job-skill-fy2526-archived-cycle",
    slug: "dgr-resettlement-training-calendar-fy-2025-26-closed",
    jobTitle: "DGR Resettlement Training Calendar — FY 2025–26 Batch Cycle (Closed)",
    organization: "Directorate General Resettlement (DGR)",
    location: "Pan-India (Empanelled Training Institutes)",
    state: "All India",
    qualification: "Serving / Retired Officers, JCOs & ORs per batch rules",
    qualificationBucket: "All Eligible ESM",
    experience: "Eligible Retiring / Retired Defence Personnel",
    experienceBucket: "As per Official Rules",
    jobType: "Completed Annual Training Cycle",
    category: "Skill development programmes",
    eligibilityConditions:
      "Covered FY 2025–26 training batches concluding 31 March 2026. Superseded by the current financial year training calendar on dgrindia.gov.in.",
    lastDateToApply: "2026-03-31",
    deadlineNote: "FY 2025–26 batch cycle closed on 31 Mar 2026.",
    officialApplicationLink: "https://dgrindia.gov.in/",
    sourceName: "DGR Directorate of Training",
    sourceUrl: "https://dgrindia.gov.in/",
    lastVerifiedDate: "2026-11-26",
    overview:
      "This archived reference marks the completed FY 2025–26 DGR resettlement training calendar. Veterans seeking upcoming skill development batches should refer to the active FY 2026–27 DGR Training Calendar listing instead.",
    manuallyMarkedExpired: true,
    status: "published",
    updatedAt: "2026-04-01T09:00:00.000Z",
  },
];
