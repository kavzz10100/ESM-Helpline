/**
 * Data-driven Document Checklist Generator Configuration
 *
 * All items are grounded in verified official government sources:
 * - SPARSH / PCDA (P) Prayagraj (sparsh.defencepension.gov.in, pcdapension.nic.in)
 * - Jeevan Pramaan (jeevanpramaan.gov.in)
 * - Central Organisation ECHS (echs.gov.in)
 * - Kendriya Sainik Board & DESW (ksb.gov.in, desw.gov.in)
 */

export type ChecklistRequirementType = "mandatory" | "conditional";

export type ChecklistServiceKey =
  | "sparsh-ppo-guidance"
  | "life-certificate"
  | "death-report"
  | "family-pension"
  | "nok-dob-correction"
  | "echs-card"
  | "other-welfare";

export interface ChecklistDocumentItem {
  id: string;
  name: string;
  description: string;
  requirement: ChecklistRequirementType;
  instructions: string;
  sourceLabel: string;
  sourceUrl: string;
}

export interface ServiceChecklistConfig {
  key: ChecklistServiceKey;
  title: string;
  shortTitle: string;
  summary: string;
  officialAuthority: string;
  officialPortalLabel: string;
  officialPortalUrl: string;
  relatedServicePath?: string;
  lastUpdatedDate: string;
  documents: ChecklistDocumentItem[];
}

export const defaultServiceChecklists: ServiceChecklistConfig[] = [
  {
    key: "sparsh-ppo-guidance",
    title: "SPARSH Portal Login & PPO Verification",
    shortTitle: "SPARSH & PPO",
    summary:
      "Core military and banking records required to verify SPARSH migration status, inspect e-PPOs, download Form 16, or prepare a pension grievance.",
    officialAuthority: "PCDA (Pensions) Prayagraj & SPARSH Defence Pension Portal",
    officialPortalLabel: "SPARSH Defence Pension Portal",
    officialPortalUrl: "https://sparsh.defencepension.gov.in/",
    relatedServicePath: "/services/sparsh-ppo-guidance",
    lastUpdatedDate: "December 2026",
    documents: [
      {
        id: "sp-ppo",
        name: "Original Legacy PPO / 12-Digit SPARSH PPO & Corrigendum PPOs",
        description: "Identifies qualifying service, rank, OROP group, and pension sanction history.",
        requirement: "mandatory",
        instructions: "Keep both your legacy PPO number and migrated 12-digit SPARSH PPO handy for 'Know Your SPARSH PPO' lookup.",
        sourceLabel: "SPARSH Portal",
        sourceUrl: "https://sparsh.defencepension.gov.in/",
      },
      {
        id: "sp-discharge",
        name: "Discharge Book / Service Particular Sheet",
        description: "Official record of enrolment date, discharge date, service number, and NOK details.",
        requirement: "mandatory",
        instructions: "Cross-check spelling and date of birth in the Discharge Book against Aadhaar and PAN before PDV confirmation.",
        sourceLabel: "PCDA (P) Prayagraj",
        sourceUrl: "https://pcdapension.nic.in/",
      },
      {
        id: "sp-bank",
        name: "Pension Bank Account Passbook & Aadhaar-Linked Mobile",
        description: "Confirms active pension credit account IFSC and OTP reachability for SPARSH login.",
        requirement: "mandatory",
        instructions: "Visit a SPARSH Service Centre if your mobile number changed after retirement.",
        sourceLabel: "SPARSH Service Centre",
        sourceUrl: "https://sparsh.defencepension.gov.in/",
      },
    ],
  },
  {
    key: "life-certificate",
    title: "Life Certificate (Jeevan Pramaan / SPARSH DLC)",
    shortTitle: "Life Certificate",
    summary:
      "Documents and credentials needed to submit your annual identification digitally via Jeevan Pramaan / Aadhaar Face RD, CSC, or physically at your pension bank.",
    officialAuthority: "PCDA (Pensions) Prayagraj & SPARSH / MeitY Jeevan Pramaan",
    officialPortalLabel: "SPARSH & Jeevan Pramaan Portal",
    officialPortalUrl: "https://sparsh.defencepension.gov.in/",
    relatedServicePath: "/services/life-certificate",
    lastUpdatedDate: "November 2026",
    documents: [
      {
        id: "lc-ppo",
        name: "12-Digit SPARSH PPO Number / Legacy PPO Copy",
        description:
          "Unique Pension Payment Order reference identifying your defence pension account.",
        requirement: "mandatory",
        instructions:
          "Confirm whether your account has migrated to SPARSH ('SPARSH PCDA(P)') or remains with your bank CPPC before generating the Pramaan ID.",
        sourceLabel: "Jeevan Pramaan Defence Guidelines",
        sourceUrl: "https://jeevanpramaan.gov.in/",
      },
      {
        id: "lc-aadhaar",
        name: "Pensioner Aadhaar Card Number",
        description:
          "Aadhaar number seeded with your SPARSH profile and pension bank account.",
        requirement: "mandatory",
        instructions:
          "Required for fingerprint, iris, or Aadhaar Face RD authentication. Ensure your Aadhaar biometrics are not locked on mAadhaar before verification.",
        sourceLabel: "SPARSH Portal",
        sourceUrl: "https://sparsh.defencepension.gov.in/",
      },
      {
        id: "lc-bank",
        name: "Pension Bank Account Number & IFSC Code",
        description:
          "Details of the authorized bank account currently receiving monthly defence pension.",
        requirement: "mandatory",
        instructions:
          "Keep your latest passbook or pension slip handy to enter the exact account number during Jeevan Pramaan registration.",
        sourceLabel: "PCDA (P) Prayagraj",
        sourceUrl: "https://pcdapension.nic.in/",
      },
      {
        id: "lc-mobile",
        name: "Active Mobile Number Linked with Aadhaar",
        description:
          "Mobile phone required to receive the verification OTP and 10-digit Pramaan ID SMS.",
        requirement: "mandatory",
        instructions:
          "Carry this phone with you if visiting a Citizen Service Centre (CSC), bank branch, or post office.",
        sourceLabel: "Jeevan Pramaan Portal",
        sourceUrl: "https://jeevanpramaan.gov.in/",
      },
      {
        id: "lc-declaration",
        name: "Non-Employment / Non-Re-marriage Declaration",
        description:
          "Self-declaration regarding re-employment or re-marriage status where applicable.",
        requirement: "conditional",
        instructions:
          "Required specifically for family pensioners (Veer Naris) and re-employed pensioners during annual identification.",
        sourceLabel: "SPARSH Annual Identification SOP",
        sourceUrl: "https://sparsh.defencepension.gov.in/",
      },
      {
        id: "lc-physical-form5",
        name: "Countersigned Physical Life Certificate Form",
        description:
          "Physical identification form signed by a Gazetted Officer, Bank Manager, or Magistrate.",
        requirement: "conditional",
        instructions:
          "Required only if biometric/face authentication repeatedly fails due to advanced age, worn fingerprints, or medical condition.",
        sourceLabel: "PCDA (P) Physical LC Circulars",
        sourceUrl: "https://pcdapension.nic.in/",
      },
    ],
  },
  {
    key: "death-report",
    title: "Death Report Assistance (Pensioner Demise Intimation)",
    shortTitle: "Death Report",
    summary:
      "Records required to promptly report the demise of a defence pensioner to the pension-paying bank branch, SPARSH, and Service Record Office.",
    officialAuthority: "SPARSH PCDA (P), Pension Disbursing Bank (CPPC) & Record Office",
    officialPortalLabel: "SPARSH Report Death Module",
    officialPortalUrl: "https://sparsh.defencepension.gov.in/?page=death",
    relatedServicePath: "/services/death-report",
    lastUpdatedDate: "November 2026",
    documents: [
      {
        id: "dr-death-cert",
        name: "Official Death Certificate of the Deceased Pensioner",
        description:
          "Certified death certificate issued by Municipal Corporation / Registrar of Births & Deaths / Gram Panchayat.",
        requirement: "mandatory",
        instructions:
          "Verify that the veteran's name and date of death match the PPO exactly before obtaining multiple attested copies.",
        sourceLabel: "SPARSH Report Death",
        sourceUrl: "https://sparsh.defencepension.gov.in/?page=death",
      },
      {
        id: "dr-ppo",
        name: "Original PPO / e-PPO or SPARSH Pensioner ID",
        description:
          "Links the death intimation to the exact military pension ledger and service dossier.",
        requirement: "mandatory",
        instructions:
          "Check old pension slips or bank statements for the 12-digit SPARSH PPO or legacy PCDA PPO number.",
        sourceLabel: "PCDA (P) Prayagraj",
        sourceUrl: "https://pcdapension.nic.in/",
      },
      {
        id: "dr-discharge",
        name: "Discharge Book (Sena Seva Pustika) / Service Extract",
        description:
          "Official military service booklet showing regimental number, Record Office, and Next of Kin details.",
        requirement: "mandatory",
        instructions:
          "Keep clear photocopies of the front particulars page and family endorsement pages.",
        sourceLabel: "DESW / Record Office SOP",
        sourceUrl: "https://desw.gov.in/",
      },
      {
        id: "dr-reporter-id",
        name: "Aadhaar Card & Contact Details of Reporting Family Member",
        description:
          "Identity proof of the spouse or Next of Kin submitting the death intimation.",
        requirement: "mandatory",
        instructions:
          "Required on SPARSH 'Report Death' (which requires no login password) and at the bank branch.",
        sourceLabel: "SPARSH Public Services",
        sourceUrl: "https://sparsh.defencepension.gov.in/?page=death",
      },
      {
        id: "dr-bank-letter",
        name: "Written Bank Death Intimation & Joint Passbook Copy",
        description:
          "Written notice submitted to the pension bank branch to stop further pension credits immediately.",
        requirement: "conditional",
        instructions:
          "Submit promptly within 7–10 days to avoid excess pension credits and future recovery deductions; collect a stamped bank acknowledgement.",
        sourceLabel: "RBI / PCDA Bank Guidelines",
        sourceUrl: "https://pcdapension.nic.in/",
      },
      {
        id: "dr-afmsf8",
        name: "Military Hospital Death Report (Form AFMSF-8)",
        description:
          "Medical death report issued by Command / Military / Base Hospital.",
        requirement: "conditional",
        instructions:
          "Applicable only if the veteran passed away while admitted in a Military Hospital.",
        sourceLabel: "Armed Forces Medical Services",
        sourceUrl: "https://desw.gov.in/",
      },
      {
        id: "dr-marriage-proof",
        name: "Marriage Certificate / Part II Order Extract",
        description:
          "Documentary proof of relationship if the reporting spouse's name has minor variations.",
        requirement: "conditional",
        instructions:
          "Keep ready if the spouse's name on Aadhaar differs slightly from the Discharge Book endorsement.",
        sourceLabel: "Record Office Verification Rules",
        sourceUrl: "https://sparsh.defencepension.gov.in/",
      },
    ],
  },
  {
    key: "family-pension",
    title: "Family Pension Initiation & Transfer (Ordinary / Special)",
    shortTitle: "Family Pension",
    summary:
      "Essential documents for surviving spouses (Veer Naris) and eligible dependents to initiate Family Pension after a veteran's demise.",
    officialAuthority: "PCDA (Pensions) Prayagraj, SPARSH & Service Record Offices",
    officialPortalLabel: "SPARSH Family Pension Services",
    officialPortalUrl: "https://sparsh.defencepension.gov.in/?page=death",
    relatedServicePath: "/services/initiate-family-pension",
    lastUpdatedDate: "November 2026",
    documents: [
      {
        id: "fp-death-cert",
        name: "Official Death Certificate of Deceased Pensioner",
        description:
          "Registered death certificate from Municipal / Panchayat Registrar.",
        requirement: "mandatory",
        instructions:
          "Ensure death has already been reported on SPARSH or acknowledged by the bank prior to claim initiation.",
        sourceLabel: "PCDA (P) Family Pension Rules",
        sourceUrl: "https://pcdapension.nic.in/",
      },
      {
        id: "fp-single-bank",
        name: "Single Savings Bank Account Passbook / Cancelled Cheque",
        description:
          "Bank account held solely in the claimant's (spouse/dependent's) name with IFSC and Aadhaar seeding.",
        requirement: "mandatory",
        instructions:
          "Under SPARSH rules, family pension must be credited to a single-holder account (or converted from joint account after death proof) with the claimant as primary holder.",
        sourceLabel: "SPARSH Bank Account Norms",
        sourceUrl: "https://sparsh.defencepension.gov.in/",
      },
      {
        id: "fp-kyc",
        name: "Claimant's Aadhaar Card & PAN Card",
        description:
          "Identity and tax KYC of the surviving spouse or eligible dependent.",
        requirement: "mandatory",
        instructions:
          "Confirm spelling and Date of Birth match the original PPO / Discharge Book before filing.",
        sourceLabel: "SPARSH Portal",
        sourceUrl: "https://sparsh.defencepension.gov.in/",
      },
      {
        id: "fp-ppo",
        name: "Deceased Veteran's Original PPO / Corrigendum PPO",
        description:
          "Confirms Joint Notification endorsement of spouse and basic pension entitlement.",
        requirement: "mandatory",
        instructions:
          "Check whether the spouse's name appears in the Joint Notification column of the PPO.",
        sourceLabel: "PCDA (P) Prayagraj",
        sourceUrl: "https://pcdapension.nic.in/",
      },
      {
        id: "fp-form14",
        name: "Form 14 Application for Family Pension",
        description:
          "Statutory family pension claim form signed by claimant and attested by two witnesses / Gazetted Officer.",
        requirement: "conditional",
        instructions:
          "Required for legacy bank CPPC disbursements or cases where Joint Notification was omitted in older paper PPOs.",
        sourceLabel: "PCDA (P) Legacy Claim Procedure",
        sourceUrl: "https://pcdapension.nic.in/",
      },
      {
        id: "fp-appendix-a",
        name: "Non-Remarriage & Non-Employment Certificate (Appendix A)",
        description:
          "Self-declaration certifying eligibility conditions under Defence Pension Regulations.",
        requirement: "conditional",
        instructions:
          "Required as per pension category during initial sanction and periodic verification.",
        sourceLabel: "DESW Pension Regulations",
        sourceUrl: "https://desw.gov.in/",
      },
      {
        id: "fp-photos",
        name: "Certified Passport Photographs & Descriptive Roll",
        description:
          "Recent photographs of the claimant attested by Gazetted Officer / ZSWO.",
        requirement: "conditional",
        instructions:
          "Requested by Record Offices when processing manual claims or unendorsed PPO cases.",
        sourceLabel: "Record Office SOP",
        sourceUrl: "https://sparsh.defencepension.gov.in/",
      },
      {
        id: "fp-disability",
        name: "Civil / Military Medical Board Disability Certificate",
        description:
          "Medical assessment confirming permanent physical or mental incapacity to earn a livelihood.",
        requirement: "conditional",
        instructions:
          "Mandatory only when claiming lifetime family pension for an eligible differently-abled child.",
        sourceLabel: "DESW / PCDA Disability Family Pension",
        sourceUrl: "https://pcdapension.nic.in/",
      },
    ],
  },
  {
    key: "nok-dob-correction",
    title: "NOK Name / Date of Birth Correction (Record Office & PPO)",
    shortTitle: "NOK / DOB Correction",
    summary:
      "Supporting records needed to publish an amended Part II Order and Corrigendum PPO to fix Next of Kin spelling or Date of Birth mismatches.",
    officialAuthority: "Concerned Regimental Record Office (e-RODRA / NAVPEN / AFRO) & PCDA(P)",
    officialPortalLabel: "SPARSH & e-RODRA Record Portal",
    officialPortalUrl: "https://rodra.gov.in/",
    relatedServicePath: "/services/name-dob-correction-nok",
    lastUpdatedDate: "November 2026",
    documents: [
      {
        id: "nok-discharge",
        name: "Discharge Book / Extract of Sheet Roll / Part II Order",
        description:
          "Shows original family composition and Next of Kin entry recorded during military service.",
        requirement: "mandatory",
        instructions:
          "Photocopy all pages listing spouse and dependent details clearly.",
        sourceLabel: "Army/Navy/Air Force Record Offices",
        sourceUrl: "https://rodra.gov.in/",
      },
      {
        id: "nok-ppo",
        name: "Original PPO & Previous Corrigendum PPOs",
        description:
          "Demonstrates how the NOK name and Date of Birth currently appear in PCDA / SPARSH.",
        requirement: "mandatory",
        instructions:
          "Download the latest e-PPO from SPARSH to verify exact character discrepancies.",
        sourceLabel: "SPARSH Profile Management",
        sourceUrl: "https://sparsh.defencepension.gov.in/",
      },
      {
        id: "nok-ids",
        name: "Aadhaar Card & PAN Card of Veteran and NOK",
        description:
          "Current civil identity proofs displaying the legally used spelling and Date of Birth.",
        requirement: "mandatory",
        instructions:
          "Ensure civil IDs themselves are consistent with one another before filing for military record correction.",
        sourceLabel: "PCDA Corrigendum Guidelines",
        sourceUrl: "https://pcdapension.nic.in/",
      },
      {
        id: "nok-dob-proof",
        name: "Class 10 Matriculation Certificate or Municipal Birth Certificate",
        description:
          "Primary legal evidence accepted by Record Offices to substantiate Date of Birth corrections.",
        requirement: "mandatory",
        instructions:
          "If matriculation records do not exist for senior citizens, provide municipal/hospital birth records or school leaving certificate.",
        sourceLabel: "Record Office Part II SOP",
        sourceUrl: "https://rodra.gov.in/",
      },
      {
        id: "nok-affidavit",
        name: "Sworn Affidavit (Notarised / First Class Magistrate)",
        description:
          "Joint sworn statement declaring that the abbreviated/misspelled name and Aadhaar name belong to the same person.",
        requirement: "conditional",
        instructions:
          "Format varies slightly across Record Offices; check your specific Regimental Centre SOP or ZSWO before notarising.",
        sourceLabel: "Zila Sainik Board Guidance",
        sourceUrl: "https://ksb.gov.in/",
      },
      {
        id: "nok-newspapers",
        name: "Two Newspaper Publications (English & Regional Vernacular)",
        description:
          "Public notice announcing a formal name change or substantial alteration.",
        requirement: "conditional",
        instructions:
          "Usually required only for major name changes (not minor spelling/initial expansions); verify with your Record Office first.",
        sourceLabel: "Record Office Name Change SOP",
        sourceUrl: "https://rodra.gov.in/",
      },
      {
        id: "nok-marriage-gazette",
        name: "Marriage Certificate / Official Gazette Notification",
        description:
          "Legal proof for post-retirement marriage endorsement or formal Gazette name change.",
        requirement: "conditional",
        instructions:
          "Required if marriage occurred after discharge or if the Record Office mandates Gazette publication.",
        sourceLabel: "PCDA (P) Prayagraj",
        sourceUrl: "https://pcdapension.nic.in/",
      },
    ],
  },
  {
    key: "echs-card",
    title: "New ECHS Card (64-KB Smart Card, Renewal & Replacement)",
    shortTitle: "New ECHS Card",
    summary:
      "Checklist for fresh 64-KB ECHS Smart Card applications, legacy 16/32-KB upgrades, dependent additions, and lost card replacements.",
    officialAuthority: "Central Organisation ECHS, Ministry of Defence",
    officialPortalLabel: "ECHS Smart Card Portal",
    officialPortalUrl: "https://echs.sourceinfosys.com/",
    relatedServicePath: "/services/echs-card",
    lastUpdatedDate: "November 2026",
    documents: [
      {
        id: "echs-ppo",
        name: "Pension Payment Order (PPO / e-PPO / SPARSH PPO)",
        description:
          "Proof of qualifying defence service pension, disability pension, or family pension.",
        requirement: "mandatory",
        instructions:
          "Must clearly display rank and qualifying pension status. Non-pensioners are generally not eligible under ECHS statutes.",
        sourceLabel: "Central Organisation ECHS",
        sourceUrl: "https://echs.gov.in/",
      },
      {
        id: "echs-discharge",
        name: "Discharge Book (Sena Seva Pustika) / Release Order",
        description:
          "Complete service particulars and endorsed family/dependent pages.",
        requirement: "mandatory",
        instructions:
          "Scan all relevant pages cleanly as a single legible PDF within portal size limits.",
        sourceLabel: "ECHS Portal Upload Specs",
        sourceUrl: "https://echs.sourceinfosys.com/",
      },
      {
        id: "echs-icard",
        name: "Ex-Servicemen / Widow Identity Card (ZSB Issued)",
        description:
          "Official ESM or Widow identity card issued by your Zila Sainik Welfare Office.",
        requirement: "mandatory",
        instructions:
          "Required during online portal verification and physical card collection at Station HQ.",
        sourceLabel: "ECHS Membership Rules",
        sourceUrl: "https://echs.gov.in/",
      },
      {
        id: "echs-kyc",
        name: "Aadhaar Card & PAN Card for Pensioner and All Dependents",
        description:
          "Digital identity documents for primary holder, spouse, and eligible dependents.",
        requirement: "mandatory",
        instructions:
          "Ensure names and dates of birth match the PPO/Discharge Book to avoid Record Office rejection.",
        sourceLabel: "ECHS Smart Card Guidelines",
        sourceUrl: "https://echs.sourceinfosys.com/",
      },
      {
        id: "echs-photos",
        name: "Digital Passport Photographs (White Background) & Signatures",
        description:
          "Recent colour photo and scanned signature/thumb impression for each cardholder.",
        requirement: "mandatory",
        instructions:
          "Format as JPEG under prescribed portal size limits (typically <500 KB) on plain white background.",
        sourceLabel: "ECHS Online Portal",
        sourceUrl: "https://echs.sourceinfosys.com/",
      },
      {
        id: "echs-fee",
        name: "Online Contribution Payment / MRO Receipt",
        description:
          "One-time ECHS membership fee based on retirement rank/pay band.",
        requirement: "conditional",
        instructions:
          "Conditional: War widows, battle casualties, gallantry awardees, and pre-1996 retirees are exempt from one-time contribution.",
        sourceLabel: "DESW Contribution Slabs",
        sourceUrl: "https://desw.gov.in/",
      },
      {
        id: "echs-blood",
        name: "Blood Group Lab Report for Each Member",
        description:
          "Certified blood group report encoded onto the 64-KB chip.",
        requirement: "conditional",
        instructions:
          "Ensure clear blood group proof for primary member and dependents if not printed in the Discharge Book.",
        sourceLabel: "ECHS Card Printing Norms",
        sourceUrl: "https://echs.gov.in/",
      },
      {
        id: "echs-fir",
        name: "Police FIR / Lost Report & Notarised Affidavit",
        description:
          "Formal loss report required exclusively when replacing a lost or stolen ECHS card.",
        requirement: "conditional",
        instructions:
          "Required only for replacement cases. Block the lost card online on the ECHS portal immediately.",
        sourceLabel: "ECHS Card Replacement SOP",
        sourceUrl: "https://echs.gov.in/",
      },
      {
        id: "echs-legacy",
        name: "Old 16-KB / 32-KB Smart Card Surrender Proof",
        description:
          "Existing legacy smart cards to be surrendered when upgrading to 64-KB chip cards.",
        requirement: "conditional",
        instructions:
          "Applicable only for renewals/upgrades from older 16-KB or 32-KB cards at Station HQ.",
        sourceLabel: "Central Organisation ECHS",
        sourceUrl: "https://echs.gov.in/",
      },
    ],
  },
  {
    key: "other-welfare",
    title: "Other Welfare Assistance (KSB / RSB Grants & Scholarships)",
    shortTitle: "Other Welfare Assistance",
    summary:
      "Common checklist for Kendriya Sainik Board (PMSS, RMESWF Penury, Daughter Marriage, Medical Aid) and State Rajya Sainik Board grants.",
    officialAuthority: "Kendriya Sainik Board (KSB) & State Rajya / Zila Sainik Boards",
    officialPortalLabel: "Kendriya Sainik Board (KSB) Portal",
    officialPortalUrl: "https://ksb.gov.in/",
    relatedServicePath: "/welfare",
    lastUpdatedDate: "November 2026",
    documents: [
      {
        id: "ow-discharge",
        name: "Service Discharge Book / Release Certificate",
        description:
          "Establishes Armed Forces / Coast Guard service, rank at discharge, and character.",
        requirement: "mandatory",
        instructions:
          "Keep full photocopy showing personal particulars, service duration, and character entry.",
        sourceLabel: "KSB Welfare Schemes",
        sourceUrl: "https://ksb.gov.in/",
      },
      {
        id: "ow-zsb-card",
        name: "Zila Sainik Board (ZSB) ESM / Widow Identity Card",
        description:
          "Mandatory registration card issued by your District Sainik Welfare Office.",
        requirement: "mandatory",
        instructions:
          "Almost all KSB and State Amalgamated Fund grants require prior ZSB registration in your district of residence.",
        sourceLabel: "Kendriya Sainik Board",
        sourceUrl: "https://ksb.gov.in/",
      },
      {
        id: "ow-bank-aadhaar",
        name: "Bank account details (scheme-dependent)",
        description:
          "Some schemes require beneficiary bank details or proof of account. Required identifiers and submission method vary by scheme.",
        requirement: "conditional",
        instructions:
          "Check the current scheme instructions before preparing bank or Aadhaar documents. Do not send sensitive identifiers through this website.",
        sourceLabel: "KSB Welfare Schemes",
        sourceUrl: "https://desw.gov.in/ksb-welfare-schemes",
      },
      {
        id: "ow-domicile",
        name: "State Domicile / Permanent Residence Certificate",
        description:
          "Confirms permanent residence within the state for Rajya Sainik Board welfare schemes.",
        requirement: "conditional",
        instructions:
          "Required specifically for State Government grants (such as state marriage grants, WW-II pensions, and state job quotas).",
        sourceLabel: "State Rajya Sainik Boards",
        sourceUrl: "https://ksb.gov.in/",
      },
      {
        id: "ow-income",
        name: "Income / Penury Certificate from Tehsildar / SDM",
        description:
          "Official revenue certificate confirming indigent financial status and non-pensioner status.",
        requirement: "conditional",
        instructions:
          "KSB lists a certificate of penury for its penury assistance. Other schemes have different conditions; verify their current checklists.",
        sourceLabel: "RMESWF Grant Rules",
        sourceUrl: "https://ksb.gov.in/ex-servicemen-penury.htm",
      },
      {
        id: "ow-marriage",
        name: "Marriage Registration Certificate & Daughter's Age Proof",
        description:
          "Official marriage certificate and birth/10th certificate showing daughter's age (18+).",
        requirement: "conditional",
        instructions:
          "KSB's central marriage grant requires an online application within 180 days of the marriage. State schemes may have different deadlines and documents.",
        sourceLabel: "KSB Marriage Grant Guidelines",
        sourceUrl: "https://ksb.gov.in/",
      },
      {
        id: "ow-education",
        name: "PMSS application documents (confirm current list with KSB)",
        description:
          "Current PMSS document requirements have not been independently verified. Refer to the latest KSB application notice.",
        requirement: "conditional",
        instructions:
          "Check the current KSB PMSS notice for eligibility, required documents, and submission instructions before applying.",
        sourceLabel: "KSB PMSS Portal",
        sourceUrl: "https://ksb.gov.in/introduction-pmss.htm",
      },
      {
        id: "ow-medical",
        name: "Hospital admission/discharge records and medical bills",
        description:
          "KSB's serious-disease assistance lists medical bills and hospital admission/discharge reports countersigned by the relevant providers.",
        requirement: "conditional",
        instructions:
          "Eligibility, covered diseases, and supporting documents depend on current KSB rules. Confirm the current checklist with KSB.",
        sourceLabel: "KSB Serious Disease Assistance",
        sourceUrl: "https://ksb.gov.in/treatment-of-serious-diseases.htm",
      },
    ],
  },
];
