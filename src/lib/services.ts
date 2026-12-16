export type DocCategory = "authority" | "additional" | "helpline";
export type DocRequirement = "mandatory" | "conditional";

export type Doc = {
  name: string;
  note?: string;
  category?: DocCategory;
  requirement?: DocRequirement;
  source: "official" | "helpline";
};

export type CommonProblem = {
  issue: string;
  explanation: string;
  solution: string;
};

export type Service = {
  slug: string;
  title: string;
  shortTitle: string;
  icon: "badge" | "file" | "users" | "pen" | "heart" | "shield";
  category: "Pension" | "Family & records" | "Health" | "Veteran Support";
  summary: string;
  /** Header/card photo path in /public */
  image: string;
  lastUpdated?: string;
  relatedArticle?: { slug: string; label: string };
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  introduction: string[];
  overview: string[];
  whoFor: string[];
  whenRequired: string[];
  eligibility: string[];
  documents: Doc[];
  steps: { title: string; text: string }[];
  commonProblems: CommonProblem[];
  helplineHelp: string[];
  officialLinks: { label: string; url: string; note: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  confirm?: string[];
};

export const SPARSH = "https://sparsh.defencepension.gov.in/";

export const services: Service[] = [
  {
    slug: "sparsh-ppo-guidance",
    image: "/banners/sparsh-ppo-guidance.webp",
    title: "Pension & SPARSH Guidance",
    shortTitle: "Pension & SPARSH",
    icon: "file",
    category: "Pension",
    lastUpdated: "December 2026",
    relatedArticle: {
      slug: "sparsh-pension-migration-login-guide",
      label: "How SPARSH Migration & First-Time Portal Login Work (Step-by-Step)",
    },
    summary:
      "Procedural support for SPARSH portal activation, 12-digit PPO verification, monthly pension slip & Form 16 downloads, and pension grievance documentation.",
    metaTitle: "SPARSH Pension Help & PPO Guidance for Veterans",
    metaDescription:
      "Get ex-servicemen pension help with SPARSH portal login, PPO verification, Form 16 downloads, and PCDA grievance records for Indian defence pensioners.",
    keywords: [
      "SPARSH pension help",
      "ex-servicemen pension help",
      "SPARSH PPO guidance",
      "PCDA Prayagraj pension",
      "SPARSH login recovery",
    ],
    introduction: [
      "The System for Pension Administration (Raksha) — SPARSH — is the Ministry of Defence and PCDA (Pensions) Prayagraj unified platform for sanctioning and disbursing defence pensions across the Army, Navy, Air Force, and Defence Civilians.",
      "After migration from a legacy pension paying bank (CPPC) to SPARSH, pensioners receive a 12-digit SPARSH PPO number and portal login credentials via SMS or email. Understanding how to verify your PDV (Pensioner Data Verification), inspect pension slips, download Form 16, and check Corrigendum PPOs prevents delays and unflagged discrepancies.",
      "ESM Network helps ex-servicemen, Veer Naris, and families organize service records, trace migration status on SPARSH, and prepare clean grievances for CPGRAMS or SPARSH Service Centres without ever asking for passwords or OTPs.",
    ],
    overview: [
      "On sparsh.defencepension.gov.in, migrated pensioners can check 'Know Your SPARSH PPO' using their legacy bank PPO number, Army/IC service number, or bank account number.",
      "All official data modifications, disability arrears, OROP revisions, and bank account updates must be submitted directly through your authenticated SPARSH profile or an authorized SPARSH Service Centre.",
    ],
    whoFor: [
      "Retired Indian Army, Navy, Air Force, and Defence Civilian service pensioners",
      "Veer Naris and family pensioners migrated from legacy bank disbursement to SPARSH",
      "Veterans seeking copies of e-PPOs, Corrigendum PPOs, or annual Form 16 statements",
      "Pensioners checking OROP revision arrears or unresolved pension deductions",
    ],
    whenRequired: [
      "Upon receiving migration SMS/email alerts from PCDA (P) / SPARSH with your new 12-digit SPARSH PPO.",
      "When you cannot locate your migrated SPARSH PPO number or first-time login credentials.",
      "Before filing an income tax return requiring Form 16 and monthly pension breakup statements.",
      "When discrepancies in qualifying service, rank, OROP table rate, or Next of Kin require formal Record Office / PCDA grievance tracking.",
    ],
    eligibility: [
      "Hold a sanctioned defence service, disability, or family pension under PCDA (Pensions) Prayagraj / Navy / Air Force.",
      "Possess your legacy PPO number, service number, or pension bank account record.",
      "Have an active mobile number seeded (or ready for Aadhaar/bank-level update at your SPARSH Service Centre).",
    ],
    documents: [
      {
        name: "Original Legacy PPO / e-PPO & Corrigendum PPOs",
        note: "Used to trace your legacy 12-digit / alphanumeric PPO to your new SPARSH PPO.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Discharge Book / Service Particular Sheet",
        note: "Essential to verify rank, qualifying service years, group classification, and NOK details.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Pension Bank Account Passbook & PAN / Aadhaar Copy",
        note: "Needed for cross-checking bank IFSC, TDS Form 16, and mobile seeding verification.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "SPARSH Service Request ID / CPGRAMS Reference Number",
        note: "Conditional: Helpful if you already submitted a ticket or grievance that requires escalation guidance.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Summary of Migration SMS or Portal Error Message",
        note: "Enables helpline volunteers to identify whether the blocker is mobile seeding, PDV pending, or PPO mismatch.",
        category: "helpline",
        requirement: "conditional",
        source: "helpline",
      },
    ],
    steps: [
      {
        title: "1. Check SPARSH Migration & PPO Mapping",
        text: "Visit sparsh.defencepension.gov.in and open 'Services -> Know Your SPARSH PPO' using your old PPO, service number, or bank account number.",
      },
      {
        title: "2. Activate Login & Complete PDV",
        text: "Log in with the SPARSH username sent via SMS/email, reset your password securely yourself, and verify your Pensioner Data Verification (PDV) fields carefully.",
      },
      {
        title: "3. Inspect Monthly Pension Slips & Corrigendum PPOs",
        text: "Download your latest e-PPO and pension slip under 'My Documents' to check Basic Pension, Dearness Relief, OROP revision, and Commutation end date.",
      },
      {
        title: "4. Track Grievances on SPARSH or CPGRAMS",
        text: "For incorrect pension rates, missing arrears, or wrong NOK data, raise a formal SPARSH grievance and link supporting Discharge Book / PPO copies or escalate via pgportal.gov.in.",
      },
    ],
    commonProblems: [
      {
        issue: "Registered Mobile Number Not Linked to SPARSH Profile",
        explanation:
          "Pensioners who changed SIM cards after retirement do not receive SPARSH OTPs or first-time login credentials.",
        solution:
          "Use the 'Update Mobile Number' request path on the SPARSH public portal with Aadhaar/PPO verification or visit the nearest SPARSH Service Centre (bank/CSC/DPDO) with Aadhaar and PPO copy.",
      },
      {
        issue: "Pensioner Data Verification (PDV) Shows Spelling or NOK Errors",
        explanation:
          "Legacy bank data occasionally carried abbreviated names or older bank account formats into SPARSH.",
        solution:
          "Flag the specific discrepancy during PDV or submit an authenticated Part II Order / Discharge Extract to your Record Office for formal Corrigendum PPO correction.",
      },
    ],
    helplineHelp: [
      "Guide veterans in checking whether their pension has migrated from bank CPPC to SPARSH.",
      "Explain how to read SPARSH e-PPO tables, commutation dates, and OROP revision entries.",
      "Assist in drafting clear grievance summaries with proper enclosures for SPARSH Service Centres or CPGRAMS.",
    ],
    officialLinks: [
      {
        label: "Official SPARSH Defence Pension Portal",
        url: "https://sparsh.defencepension.gov.in/",
        note: "Main Ministry of Defence portal for PPO lookup, pension slips, PDV, and DLC tracking",
      },
      {
        label: "PCDA (Pensions) Prayagraj Official Portal",
        url: "https://pcdapension.nic.in/",
        note: "Official OROP tables, defence pension circulars, and PPO status resources",
      },
      {
        label: "CPGRAMS Central Grievance Portal",
        url: "https://pgportal.gov.in/",
        note: "Government grievance portal for unresolved Ministry of Defence / DESW pension issues",
      },
    ],
    faqs: [
      {
        q: "How can I find my 12-digit SPARSH PPO number if I never received an SMS?",
        a: "Open sparsh.defencepension.gov.in, go to 'Services' -> 'Know Your SPARSH PPO', and enter your old legacy PPO number, Army/Navy/Air Force service number, or bank account number to check if migration is complete.",
      },
      {
        q: "Who handles mobile number updates if I cannot log into SPARSH?",
        a: "Official SPARSH Service Centres (CSC centres, designated pension banks, DPDOs, and Record Office helpdesks) and the SPARSH public mobile-update module process mobile updates against your Aadhaar and PPO.",
      },
      {
        q: "Does ESM Network ever ask for my SPARSH password or Aadhaar OTP?",
        a: "Never. ESM Network never asks for passwords, banking PINs, or Aadhaar/SPARSH OTPs. Perform all authenticated logins directly on official government portals.",
      },
      {
        q: "Where do I download Form 16 for income tax filing after SPARSH migration?",
        a: "Inside your authenticated SPARSH portal dashboard, open 'My Documents -> Income Tax / Form 16' to download official financial-year statements.",
      },
    ],
    related: ["life-certificate", "initiate-family-pension", "echs-card"],
  },
  {
    slug: "life-certificate",
    image: "/banners/life-certificate.webp",
    title: "Digital Life Certificate for Defence Pensioners",
    shortTitle: "Digital Life Certificate",
    icon: "badge",
    category: "Pension",
    lastUpdated: "December 2026",
    relatedArticle: {
      slug: "life-certificate-assistance",
      label: "How to Submit Digital Life Certificate via Jeevan Pramaan: Step-by-Step",
    },
    summary:
      "Request procedural help for annual Digital Life Certificate submission on SPARSH and bank portals so your defence pension continues without disruption.",
    metaTitle: "Life Certificate Assistance for Defence Pensioners",
    metaDescription:
      "Request procedural help with annual digital life certificates on SPARSH and banks so your defence pension continues smoothly without payment delays.",
    keywords: [
      "life certificate defence pensioner",
      "Jeevan Pramaan defence",
      "SPARSH annual identification",
      "digital life certificate SPARSH",
      "DLC face authentication pensioner",
    ],
    introduction: [
      "Every defence pensioner and family pensioner in India must complete annual identification (Life Certificate / Jeevan Pramaan) to verify that they are alive. This statutory requirement ensures that monthly pension payments continue seamlessly into the pensioner's authorized bank account.",
      "With the implementation of the System for Pension Administration (Raksha) — SPARSH — defence pensioners can submit their identification digitally using biometric authentication (fingerprint, iris, or Face RD app) or through Citizen Service Centres (CSCs), bank branches, and post offices.",
      "Failing to submit your life certificate within the designated identification window can lead to temporary stoppage of pension credits. Our helpline guides veterans and elderly Veer Naris step-by-step through the identification options.",
    ],
    overview: [
      "Annual identification can be submitted through the Government of India's Jeevan Pramaan portal, Aadhaar Face RD mobile app, SPARSH portal, Citizen Service Centres (CSCs), or physical life certificates at authorized bank branches.",
      "Defence pensioners who have been migrated to SPARSH must ensure their identification is recorded under 'SPARSH PCDA(P) Prayagraj' to avoid delays in pension credit.",
    ],
    whoFor: [
      "Indian Army, Navy, Air Force, and Coast Guard retired service pensioners",
      "Veer Naris and family pensioners drawing ordinary or special family pension",
      "Disability pensioners and gallantry award pensioners",
      "Family members and caregivers assisting elderly or bedridden veterans with digital authentication",
    ],
    whenRequired: [
      "Annually during your designated identification month (as indicated in your SPARSH portal dashboard or bank pension slip).",
      "During the annual nationwide DLC submission campaign (typically October/November each calendar year).",
      "Immediately upon migration from legacy bank disbursement to SPARSH if flagged as identification overdue.",
      "Following resumption of pension disbursements if payments were halted due to an expired prior identification.",
    ],
    eligibility: [
      "Hold an active defence pension account disbursed via SPARSH or legacy bank CPPC.",
      "Possess a valid Aadhaar number seeded with the pension bank account and SPARSH profile.",
      "Have an active mobile number registered with Aadhaar (or access to biometric fingerprint/iris devices or Face RD app).",
      "Pensioners unable to authenticate biometrically due to age or infirmity may submit a physical certificate countersigned by a gazetted officer, bank manager, or magistrate.",
    ],
    documents: [
      {
        name: "12-Digit SPARSH PPO Number / Legacy PPO Copy",
        note: "Required to identify your pension record accurately in the Jeevan Pramaan portal or bank.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Aadhaar Card Number",
        note: "Must be seeded with the pension disbursing authority for biometric and Face RD authentication.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Pension Bank Account Number & IFSC",
        note: "Entered during digital identification to verify the account receiving monthly pension.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Active Mobile Number Registered with Aadhaar",
        note: "Needed to receive the one-time authentication OTP and final Pramaan ID confirmation SMS.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Non-Employment / Non-Re-marriage Declaration",
        note: "Conditional: Required specifically for family pensioners and re-employed pensioners where applicable.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Countersigned Physical Life Certificate Form (Form 5)",
        note: "Conditional: Required only if choosing manual physical submission at a bank branch, DPDO office, or when biometric/face authentication fails.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Current Disbursing Authority Status (SPARSH vs Bank)",
        note: "Helps helpline volunteers advise whether to select SPARSH or bank CPPC during identification.",
        category: "helpline",
        requirement: "conditional",
        source: "helpline",
      },
      {
        name: "Brief Description of Any Previous Authentication Errors",
        note: "Details of biometric failure, mobile mismatch, or portal error codes to provide targeted guidance.",
        category: "helpline",
        requirement: "conditional",
        source: "helpline",
      },
    ],
    steps: [
      {
        title: "1. Verify Identification Due Date",
        text: "Log in to SPARSH or check your monthly pension slip to verify your scheduled identification month. Do not wait for the final day of the cycle.",
      },
      {
        title: "2. Choose the Preferred Submission Mode",
        text: "Select either the Jeevan Pramaan Face App on an Android smartphone, a nearby Citizen Service Centre (CSC) / post office with biometric scanners, or your pension bank branch.",
      },
      {
        title: "3. Input Pension Disbursing Agency Details Accurately",
        text: "Select Category as 'Defence', Sanctioning Authority as 'PCDA(P) Prayagraj' or respective agency, and Disbursing Agency as 'SPARSH PCDA(P)' if migrated to SPARSH (or your respective bank for legacy accounts).",
      },
      {
        title: "4. Complete Biometric or Face Authentication",
        text: "Perform facial scan using the Aadhaar Face RD app, or place your thumb/iris on the certified scanner at the service centre.",
      },
      {
        title: "5. Preserve Pramaan ID and Transaction SMS",
        text: "Once accepted, an acknowledgement SMS with your 10-digit Pramaan ID will be delivered to your registered mobile. Download the digital certificate from jeevanpramaan.gov.in.",
      },
      {
        title: "6. Check Status Confirmation on SPARSH",
        text: "Check the Identification section of your SPARSH profile for the updated next due date. If it has not changed, retain your Pramaan ID and follow the current SPARSH support instructions.",
      },
    ],
    commonProblems: [
      {
        issue: "Fingerprint Rejection for Senior Veterans",
        explanation:
          "Elderly pensioners often have worn biometric ridge patterns, causing repeated fingerprint scanner rejections at banks and CSC centres.",
        solution:
          "Use the Jeevan Pramaan Face RD mobile app which authenticates using facial recognition, or request an Iris scan at a regional centre.",
      },
      {
        issue: "Selecting Wrong Disbursing Agency on Jeevan Pramaan",
        explanation:
          "Migrated pensioners who select their bank instead of SPARSH find that their identification is not recognized by PCDA, resulting in pension stoppage.",
        solution:
          "Always select 'SPARSH PCDA (P) Allahabad / Prayagraj' as both the Sanctioning and Disbursing Authority once your pension has moved to SPARSH.",
      },
      {
        issue: "Aadhaar Mobile Number Mismatch",
        explanation:
          "The Aadhaar Face App requires receiving an OTP on the mobile registered in the UIDAI database. If that mobile is inactive, login fails.",
        solution:
          "Visit a nearby Aadhaar Seva Kendra or post office to update your active mobile number, or use biometric authentication at a CSC centre in the interim.",
      },
      {
        issue: "Identification Done but SPARSH Portal Not Updated",
        explanation:
          "The SPARSH profile may not immediately reflect the DLC status.",
        solution:
          "Keep your Pramaan ID receipt and check the current SPARSH status. If it remains unchanged, use the SPARSH grievance channel and include the acknowledgement details.",
      },
    ],
    helplineHelp: [
      "Verify whether your pension is disbursed through SPARSH or legacy bank CPPC.",
      "Provide step-by-step guidance on setting up and using the Jeevan Pramaan Face App.",
      "Check your document checklist so you have correct PPO numbers before visiting a centre.",
      "Explain how to check and track identification confirmation inside your SPARSH dashboard.",
    ],
    officialLinks: [
      {
        label: "Jeevan Pramaan Official Portal",
        url: "https://jeevanpramaan.gov.in/",
        note: "Download Face App, locate nearest biometric centre, and download Pramaan certificate",
      },
      {
        label: "SPARSH Defence Pension Portal",
        url: SPARSH,
        note: "Official portal for defence pensioners to check identification status and monthly slips",
      },
      {
        label: "Department of Pension & Pensioners' Welfare (DoPPW)",
        url: "https://pensionersportal.gov.in/",
        note: "Official circulars and advisories on Digital Life Certificates and guidelines",
      },
    ],
    faqs: [
      {
        q: "What is the difference between Jeevan Pramaan and SPARSH identification?",
        a: "Jeevan Pramaan is the Government of India's biometric identification platform. SPARSH is the defence pension management portal. When defence pensioners submit a certificate on Jeevan Pramaan selecting SPARSH PCDA(P), the certificate is automatically transmitted to SPARSH to update annual identification.",
      },
      {
        q: "When is the annual life certificate due for defence pensioners?",
        a: "Under SPARSH, identification is due in the anniversary month of your previous submission (or retirement month). The SPARSH dashboard displays your exact 'Next Identification Due Date'. Many pensioners also submit during the nationwide November drive.",
      },
      {
        q: "What should I select as the Pension Disbursing Agency (PDA) on Jeevan Pramaan?",
        a: "If your pension has been migrated to SPARSH, select: Category: Defence, Sanctioning Authority: Defence - PCDA (P) Prayagraj, Disbursing Agency: SPARSH PCDA (P). If your pension is still with a bank, select your bank name.",
      },
      {
        q: "Can senior citizens submit identification using a smartphone camera?",
        a: "Yes. By installing the official 'Jeevan Pramaan' app and the 'Aadhaar FaceRD' app from Google Play Store on an Android phone, you can complete face authentication without visiting any bank or office.",
      },
      {
        q: "What can I do if biometric fingerprint authentication fails repeatedly?",
        a: "You have three reliable options: 1) Use the Jeevan Pramaan Face App for facial authentication, 2) Visit a centre with an Iris scanner, or 3) Submit a manual physical life certificate countersigned by an authorized signatory (bank manager or gazetted officer).",
      },
      {
        q: "Is a physical paper life certificate still accepted?",
        a: "Yes. The Ministry of Defence and DoPPW guidelines confirm that physical life certificates continue to be accepted. You can download the physical form from SPARSH or your bank, get it signed by an authorized signatory, and submit it at your branch.",
      },
      {
        q: "How can I verify that my digital certificate was accepted by SPARSH?",
        a: "Log in to your SPARSH profile at sparsh.defencepension.gov.in and check the 'Identification' section for the current status and next due date. If the status is unclear, follow the current SPARSH support instructions and retain your Jeevan Pramaan acknowledgement.",
      },
      {
        q: "Does ESM Network charge any fee for life certificate assistance?",
        a: "ESM Network's fee arrangements have not been independently confirmed. Ask for clarification before proceeding, and verify any government service charges with the relevant official provider. Never share passwords, PINs, or OTPs.",
      },
    ],
    related: ["initiate-family-pension", "echs-card", "death-report"],
  },
  {
    slug: "death-report",
    image: "/banners/death-report.webp",
    title: "Death Report Assistance for Defence Families",
    shortTitle: "Death Report",
    icon: "file",
    category: "Family & records",
    lastUpdated: "December 2026",
    relatedArticle: {
      slug: "death-report-assistance",
      label: "How to Report a Defence Pensioner's Death on SPARSH: Complete Walkthrough",
    },
    summary:
      "Compassionate, structured assistance for Next of Kin to report a defence pensioner's demise on SPARSH and Record Offices, halting excess credits cleanly.",
    metaTitle: "Defence Pensioner Death Report Assistance & Support",
    metaDescription:
      "Get compassionate help reporting a defence pensioner's demise on SPARSH and to Record Offices, preventing overpayments and preparing family pension.",
    keywords: [
      "report death defence pensioner",
      "SPARSH report death",
      "death intimation defence pensioner",
      "ex-servicemen death report",
      "pensioner demise intimation",
    ],
    introduction: [
      "When a defence pensioner passes away, intimating the demise to the pension disbursing authority (SPARSH, Record Office, and pension paying bank) is the most critical immediate administrative responsibility for the bereaved family.",
      "Prompt intimation ensures that regular pensioner credits are stopped, preventing excess pension accumulation that would otherwise be recovered from subsequent family pension arrears. It also activates the Record Office pipeline to sanction family pension for the surviving spouse or eligible Next of Kin.",
      "Under SPARSH, the 'Report Death' service is accessible to family members directly on the public portal without requiring the deceased pensioner's login credentials. Our volunteer desk assists families through this emotional and administrative transition.",
    ],
    overview: [
      "Demise reporting can be done through the public SPARSH portal, direct intimation to the pension-paying bank branch (for legacy pensioners), and official letter intimation to the concerned Record Office.",
      "Spouses endorsed in the PPO can report death and initiate family pension simultaneously on SPARSH, while other family members report death first and await Record Office verification.",
    ],
    whoFor: [
      "Widows, widowers, and nominated Next of Kin (NOK) of deceased defence pensioners",
      "Dependent children, guardians of minor dependents, or dependent parents",
      "Veteran welfare officers and family friends assisting grieving families with formalities",
    ],
    whenRequired: [
      "Immediately upon the demise of an Indian Army, Navy, Air Force, or Coast Guard pensioner.",
      "Before the next monthly pension cut-off date to prevent excess pension credit into the pensioner's account.",
      "Prior to applying for defence family pension, life insurance claims, or ECHS smart card beneficiary transition.",
      "When notifying the Zilla Sainik Welfare Office (ZSWO) for ex-gratia grant, state welfare assistance, or military funeral honours.",
    ],
    eligibility: [
      "The deceased individual was drawing a defence service, disability, or family pension.",
      "The applicant reporting the death is a recognized family member, spouse, or Next of Kin.",
      "The official death certificate has been issued by a recognized Municipal Corporation, Panchayat, or Registrar of Births & Deaths.",
    ],
    documents: [
      {
        name: "Official Death Certificate of the Deceased Pensioner",
        note: "Issued by the local Registrar of Births and Deaths / Municipal authority. Must clearly state name, date, and place of death.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Original PPO / e-PPO or SPARSH Pensioner ID",
        note: "Required to link the death intimation to the correct military service record.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Discharge Book (Sena Seva Pustika) / Service Extract",
        note: "Shows family composition and Next of Kin endorsement recorded by the Record Office.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Aadhaar Card of the Person Reporting",
        note: "Verifies the identity of the family member intimating the death.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Joint Bank Passbook / Death Intimation Letter to Bank",
        note: "Conditional: Submitted to the pension paying branch to freeze single accounts and stop excess pension credit.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Marriage Certificate / Part II Order Copy",
        note: "Conditional: Required if the spouse's name has slight spelling variations between Aadhaar and PPO.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Military Hospital Death Report (Form AFMSF-8)",
        note: "Conditional: Required only if demise occurred within a Military Hospital or Base Hospital.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Pensioner's Regimental Service Number & Record Office Name",
        note: "Enables our helpline to identify the specific Record Office handling the case.",
        category: "helpline",
        requirement: "conditional",
        source: "helpline",
      },
      {
        name: "Applicant Contact Details & Preferred Communication Channel",
        note: "Used by our volunteers to follow up with step-by-step guidance.",
        category: "helpline",
        requirement: "conditional",
        source: "helpline",
      },
    ],
    steps: [
      {
        title: "1. Obtain the Official Death Certificate",
        text: "Apply for and secure multiple certified copies of the official Death Certificate from the local Municipal Registrar or Gram Panchayat as soon as possible.",
      },
      {
        title: "2. Inform the Pension-Paying Bank Branch Immediately",
        text: "Submit a written death intimation letter with a copy of the death certificate to the bank where the pension was credited. This prevents excess credits that cause recovery delays later.",
      },
      {
        title: "3. Access the SPARSH 'Report Death' Service",
        text: "Visit sparsh.defencepension.gov.in. Navigate to 'Services' -> 'Report Death'. Note that no login or password is required for this public family service.",
      },
      {
        title: "4. Input Pensioner Details & Upload Death Certificate",
        text: "Enter the deceased pensioner's SPARSH PPO or service number, date of death, cause of death, and upload a clear PDF/image of the death certificate.",
      },
      {
        title: "5. Note the Token Number & Submit for Record Office Verification",
        text: "Upon submission, note the unique acknowledgement reference number. The intimation is routed automatically to the pensioner's Record Office for confirmation.",
      },
      {
        title: "6. Transition to Family Pension Application",
        text: "For surviving spouses, the SPARSH flow allows proceeding directly to family pension claim. Other legal dependents await Record Office confirmation before initiating the claim.",
      },
    ],
    commonProblems: [
      {
        issue: "Excess Pension Paid After Demise",
        explanation:
          "If the demise is not intimated before the monthly pension cut-off date, the bank or SPARSH continues crediting pension. The authorities will recover this entire amount from subsequent family pension arrears.",
        solution:
          "Notify the bank and submit death intimation through the applicable official channel promptly. Ask the bank or SPARSH for case-specific instructions about any credits made after the date of death.",
      },
      {
        issue: "Spelling Discrepancy on Death Certificate",
        explanation:
          "The death certificate issued by civil hospitals often has minor name variations compared to military service records, leading to Record Office verification hold-ups.",
        solution:
          "Ensure the hospital and registrar record the name exactly as shown in the military PPO and Aadhaar card before the final certificate is printed.",
      },
      {
        issue: "Not Knowing Whether Pension is SPARSH or Legacy Bank",
        explanation:
          "Families are often unsure whether the deceased had migrated to SPARSH or was receiving pension directly through a nationalised bank CPPC.",
        solution:
          "Check the latest bank statement or passbook entries. A credit marked 'SPARSH' or 'PCDA' indicates SPARSH; 'CPPC' indicates legacy bank.",
      },
      {
        issue: "Joint Account Frozen by Bank",
        explanation:
          "When a death is reported, some branch managers inadvertently freeze the entire joint account, leaving the surviving spouse without access to funds.",
        solution:
          "Under RBI and MoD rules, a 'Former or Survivor' or 'Either or Survivor' joint account must allow the survivor to operate the account upon submitting death proof.",
      },
    ],
    helplineHelp: [
      "Guide you step-by-step through the SPARSH online Report Death form without needing login passwords.",
      "Check that the death certificate and PPO details match before submission to avoid rejections.",
      "Explain the exact procedure to prevent bank recovery issues and safeguard family accounts.",
      "Help you identify the concerned Record Office contact details (Army, Navy, or Air Force).",
    ],
    officialLinks: [
      {
        label: "SPARSH Report Death & Intimation Portal",
        url: "https://sparsh.defencepension.gov.in/?page=death",
        note: "Official public page to intimate death and upload death certificate without login",
      },
      {
        label: "PCDA (P) Prayagraj Demise Guidelines",
        url: "https://pcdapension.nic.in/",
        note: "Official circulars and procedures regarding death intimation and family pension initiation",
      },
      {
        label: "Kendriya Sainik Board (KSB)",
        url: "https://ksb.gov.in/",
        note: "Welfare assistance and immediate financial relief schemes for widows and next of kin",
      },
    ],
    faqs: [
      {
        q: "Do I need a SPARSH login password to report a pensioner's death?",
        a: "No. The SPARSH portal provides a public 'Report Death' facility under 'Services' that does not require any login or password. Family members only need the pensioner's PPO or service number and the death certificate.",
      },
      {
        q: "Why is it important to intimate death to the bank and SPARSH immediately?",
        a: "If the pension authorities are not informed promptly, pension will continue to be credited into the account. When the death is later discovered, the entire overpaid amount must be refunded or deducted from family pension arrears.",
      },
      {
        q: "Can a widow report death and initiate family pension in the same step?",
        a: "Yes. In SPARSH, a surviving spouse who is already endorsed in the original PPO can report the demise and immediately proceed to initiate the family pension claim in a single integrated workflow.",
      },
      {
        q: "What if the pensioner was receiving pension from a bank and was not on SPARSH?",
        a: "If the pensioner was not migrated to SPARSH, report the death directly in writing to the home bank branch with a copy of the death certificate, PPO, and joint passbook. The bank CPPC will process the transition to family pension.",
      },
      {
        q: "What should family members do if the death certificate has a spelling error?",
        a: "Apply for a corrigendum certificate from the municipal registrar or panchayat secretary immediately. If there is an unavoidable delay, prepare a notarized affidavit explaining that both names refer to the same individual.",
      },
      {
        q: "Will the surviving spouse's ECHS card still work after the pensioner's death?",
        a: "Yes, but the card category must be transitioned to 'Family Pensioner / Veer Nari' status once the family pension is sanctioned. Do not discard the existing card.",
      },
      {
        q: "What if the pensioner passed away abroad or in a military hospital?",
        a: "Military hospital death certificates (Form AFMSF-8) are officially recognized. Deaths abroad require a certified local death certificate authenticated by the Indian Embassy or Consulate.",
      },
      {
        q: "How does ESM Network support bereaved families?",
        a: "Our volunteers provide respectful, clear, step-by-step guidance on organizing documents, submitting the online death report on SPARSH, contacting the Record Office, and preparing for the family pension claim.",
      },
    ],
    related: ["initiate-family-pension", "name-dob-correction-nok", "echs-card"],
  },
  {
    slug: "initiate-family-pension",
    image: "/banners/family-pension.webp",
    title: "Family Pension Assistance for Veer Naris & Families",
    shortTitle: "Family Pension",
    icon: "users",
    category: "Pension",
    lastUpdated: "December 2026",
    relatedArticle: {
      slug: "initiate-family-pension",
      label: "How Defence Family Pension Works for Veer Naris and Eligible Next of Kin",
    },
    summary:
      "Dedicated procedural assistance for Veer Naris and eligible dependents to assemble documents and initiate defence family pension under SPARSH and PCDA.",
    metaTitle: "Family Pension Assistance for Veer Naris & Families",
    metaDescription:
      "Guided Veer Nari family pension assistance under SPARSH and PCDA. Review mandatory documents, bank requirements, and first identification support.",
    keywords: [
      "defence family pension",
      "initiate family pension SPARSH",
      "widow pension ex-servicemen",
      "Veer Nari pension guide",
      "PCDA family pension claim",
    ],
    introduction: [
      "Defence Family Pension provides lifelong financial security to the surviving spouse, dependent children, or dependent parents of a deceased Indian Armed Forces pensioner. It is a statutory right sanctioned under the Pension Regulations for the Army, Navy, and Air Force.",
      "In the modern SPARSH ecosystem, the transition from service pension to family pension is initiated digitally under the 'Initiate Family Pension' service. Once the pensioner's demise is verified by the Record Office, PCDA issues an amended or fresh Family Pension Payment Order (e-PPO).",
      "Navigating single bank account requirements, joint endorsement verifications, and first digital identification can be daunting for elderly widows and grieving families. ESM Network assists beneficiaries in assembling clean, compliant document sets.",
    ],
    overview: [
      "Family pension is sanctioned under two main categories: Ordinary Family Pension (for demise occurring in non-service-attributable circumstances) and Special / Liberalized Family Pension (for war casualty or service-attributable casualties).",
      "Once the claim is sanctioned and the Family PPO is generated, the beneficiary must complete their first identification (DLC) to commence monthly disbursements.",
    ],
    whoFor: [
      "Widows and widowers of deceased Indian Armed Forces veterans (first priority)",
      "Unmarried, widowed, or divorced daughters eligible under prescribed age and income ceilings",
      "Physically or mentally challenged dependent children entitled to life-long family pension",
      "Wholly dependent parents where the deceased soldier left behind neither spouse nor eligible child",
    ],
    whenRequired: [
      "Following the demise of a defence pensioner once the death has been verified by the Record Office.",
      "When transitioning from a deceased pensioner's service pension to the surviving spouse's family pension.",
      "When an eligible dependent child or disabled dependent attains entitlement due to the passing of both parents.",
      "When seeking payment of family pension arrears accrued during the transition period.",
    ],
    eligibility: [
      "Demise of the defence pensioner has been formally reported and verified by the Record Office.",
      "The applicant is legally recognized as Next of Kin / family beneficiary in military service records.",
      "The claimant holds an active single bank account with an authorized nationalized or private pension bank.",
      "In the case of dependent children, eligibility is governed by age (sons up to 25 or until employment) and civil status (daughters until marriage/remarriage or subject to income criteria).",
    ],
    documents: [
      {
        name: "Death Certificate of the Deceased Pensioner",
        note: "Original municipal death certificate confirming the pensioner's demise.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Single Pension Bank Account Passbook or Cancelled Cheque",
        note: "Must clearly display claimant's name, single operating status, account number, and bank IFSC.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Claimant's Aadhaar Card & PAN Card",
        note: "Required for identity verification, SPARSH profile generation, and future DLC identification.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Deceased Pensioner's Original PPO Copy",
        note: "Proves joint endorsement of the spouse or establishes original pension entitlement.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Joint Photograph / Passport Photos of the Claimant",
        note: "Conditional: Required for descriptive roll verification by the Record Office.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Non-Remarriage / Non-Employment Certificate (Appendix A)",
        note: "Conditional: Undertaking submitted by the family pensioner to confirm ongoing eligibility as per pension regulations.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Disability Medical Certificate from Civil/Military Board",
        note: "Conditional: Mandatory only when claiming life-long family pension for a physically or mentally disabled child.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Form 14 Application for Family Pension",
        note: "Conditional: Required for legacy non-SPARSH bank CPPC cases or where spouse name was not endorsed in the original PPO.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Service Details (Army/Navy/Air Force Regimental Number & Record Office)",
        note: "Enables helpline volunteers to identify the concerned Record Office for follow-up.",
        category: "helpline",
        requirement: "conditional",
        source: "helpline",
      },
    ],
    steps: [
      {
        title: "1. Confirm Demise Reporting & Approval",
        text: "Ensure that the death of the pensioner has been officially reported on SPARSH or to the bank, and confirmed by the Record Office.",
      },
      {
        title: "2. Open a Single Bank Account in Claimant's Name",
        text: "Open a single savings bank account in the claimant's name in an authorized pension bank. Ensure Aadhaar is linked (seeded) with this account.",
      },
      {
        title: "3. Submit the 'Initiate Family Pension' Request",
        text: "Access the SPARSH portal or approach the pension bank/Record Office. Enter the deceased soldier's PPO details, claimant's KYC, and upload bank documents.",
      },
      {
        title: "4. Record Office Audit & PCDA Sanction",
        text: "The concerned Record Office audits service entitlement and forwards the claim to PCDA Prayagraj. A new Family Pension e-PPO is generated.",
      },
      {
        title: "5. Perform First Identification (Life Certificate)",
        text: "Upon generation of the Family PPO, the claimant must submit their first Digital Life Certificate via Jeevan Pramaan Face App to activate pension disbursements.",
      },
      {
        title: "6. Track Monthly Pension & Transition ECHS",
        text: "Confirm first pension disbursement and apply for updating the ECHS card to Veer Nari / Family Pensioner category.",
      },
    ],
    commonProblems: [
      {
        issue: "Spouse Name Not Endorsed in Original PPO",
        explanation:
          "In older paper PPOs issued decades ago, the wife's name was often omitted or recorded as 'Joint Notification Not Endorsed'.",
        solution:
          "Submit Form 14 along with marriage proof, discharge book extract, and Part II order copy to the Record Office for Corrigendum PPO issuance.",
      },
      {
        issue: "Using a Joint Account Instead of Single Account",
        explanation:
          "Many widows submit an old joint bank passbook. Under SPARSH guidelines, family pension must be credited to an account where the widow is the primary/single holder.",
        solution:
          "Convert the joint account to a single account with death certificate proof or open a fresh single KYC pension account.",
      },
      {
        issue: "Pension Stopped After Sanction Due to Missing First Identification",
        explanation:
          "Even after the Family PPO is sanctioned, banks and SPARSH will not release monthly pension until the family pensioner completes their first life certificate.",
        solution:
          "Submit a Digital Life Certificate on Jeevan Pramaan immediately upon receiving your Family PPO notification.",
      },
      {
        issue: "Delay in Record Office Sanction",
        explanation:
          "Incomplete document sets or unverified service particulars often cause claims to remain pending at Record Offices for months.",
        solution:
          "Verify the complete document checklist before submission and track the claim via SPARSH grievance or e-RODRA tracking portals.",
      },
    ],
    helplineHelp: [
      "Verify whether the spouse's name is jointly endorsed in the original PPO or requires Record Office sanction.",
      "Review bank passbooks and KYC documents to ensure they meet SPARSH family pension standards.",
      "Guide you step-by-step through the SPARSH online Initiate Family Pension claim screens.",
      "Assist with submitting the first Digital Life Certificate so monthly payments start promptly.",
    ],
    officialLinks: [
      {
        label: "SPARSH Initiate Family Pension",
        url: "https://sparsh.defencepension.gov.in/?page=death",
        note: "Direct portal link to start family pension claim for spouses and dependents",
      },
      {
        label: "Jeevan Pramaan Portal (First Identification)",
        url: "https://jeevanpramaan.gov.in/",
        note: "Required for submitting the first life certificate after family pension sanction",
      },
      {
        label: "PCDA (P) Family Pension Section",
        url: "https://pcdapension.nic.in/",
        note: "Official regulations, calculation tables, and circulars for ordinary and special family pensions",
      },
    ],
    faqs: [
      {
        q: "Who is entitled to receive defence family pension first?",
        a: "Under defence pension regulations, the legally wedded spouse (widow or widower) has first priority. If there is no surviving spouse, eligible dependent children (sons up to 25 or employment; unmarried/widowed/divorced daughters subject to income rules) follow, followed by dependent parents.",
      },
      {
        q: "Can a widow continue receiving family pension if she remarries?",
        a: "Under current defence pension rules, an Ordinary Family Pension to a widow continues even after remarriage if she has children to support or if she remarries the deceased soldier's real brother. For Special Family Pension (battle/duty casualties), pension continues without restriction.",
      },
      {
        q: "What is the difference between Ordinary and Special Family Pension?",
        a: "Ordinary Family Pension is granted when the death occurs due to natural causes not related to military service (calculated at 30% of last pay). Special Family Pension is granted when demise is attributable to or aggravated by military service (calculated at 60% of last pay).",
      },
      {
        q: "Is a single bank account compulsory for family pension?",
        a: "Yes. SPARSH and PCDA require family pension to be credited into a single savings account in the claimant's name (or an account where the claimant is the primary operating holder with survivor clause) to ensure direct, secure payments.",
      },
      {
        q: "Can a disabled child receive lifelong family pension?",
        a: "Yes. Sons and daughters suffering from any physical or mental disability that prevents them from earning a livelihood are eligible for life-long family pension, provided a certified medical board certificate is submitted and endorsed by the Record Office.",
      },
      {
        q: "How long does it take for a Family PPO to be issued?",
        a: "Processing depends on the claimant's records and the checks required by the competent authority. ESM Network cannot estimate an issue date; check the current status with SPARSH or the relevant Record Office.",
      },
      {
        q: "Does the family pensioner also get ECHS healthcare cards?",
        a: "Yes. Family pensioners and eligible dependents are fully entitled to ECHS benefits. Once the Family PPO is issued, the family pensioner should update their 64KB smart card category at the Station HQ.",
      },
      {
        q: "Does ESM Network process or approve the pension?",
        a: "No. ESM Network is an independent volunteer initiative. We guide families on organizing correct documentation and submitting through official channels. Sanction and payments are made solely by PCDA and Record Offices.",
      },
    ],
    related: ["death-report", "name-dob-correction-nok", "echs-card"],
  },
  {
    slug: "name-dob-correction-nok",
    image: "/banners/nok-correction.webp",
    title: "Records & NOK Name / DOB Correction",
    shortTitle: "Records Correction",
    icon: "pen",
    category: "Family & records",
    lastUpdated: "December 2026",
    relatedArticle: {
      slug: "nok-name-dob-correction",
      label: "NOK Name and Date of Birth Correction: Documents & Process",
    },
    summary:
      "Guidance for ex-servicemen to rectify spelling mistakes, expanded initials, and date-of-birth discrepancies of Next of Kin across service records and PPOs.",
    metaTitle: "NOK Name & Date of Birth Correction Assistance",
    metaDescription:
      "Help correcting Next of Kin name spelling and DOB errors in military service records, Part II Orders, PPOs, and SPARSH for defence veterans.",
    keywords: [
      "NOK name correction defence",
      "date of birth correction PPO",
      "Part II order correction",
      "corrigendum PPO defence",
      "ex-servicemen spouse name correction",
    ],
    introduction: [
      "Discrepancies in the Next of Kin (NOK) record — such as misspelled names, expanded initials, or differing dates of birth between military service records (PPO/Sheet Roll) and civil identity documents (Aadhaar/PAN) — represent one of the leading causes of delayed family pensions and rejected ECHS card applications.",
      "In earlier service documentation, names were frequently recorded phonetically or abbreviated with initials. When elderly veterans or family members attempt to link Aadhaar, apply for 64KB ECHS smart cards, or claim family pensions, these mismatches trigger administrative roadblocks.",
      "Rectifying Next of Kin records requires a formal administrative process through the concerned Record Office (Army, Navy, or Air Force), resulting in the publication of an amended Part II Order and the issuance of a Corrigendum PPO by PCDA. Our helpline guides veterans through the required documentation.",
    ],
    overview: [
      "Corrections are categorized into clerical/spelling corrections (minor) and substantive changes (major name changes or date-of-birth adjustments).",
      "While minor profile details can be updated on SPARSH, core record changes affecting Next of Kin entitlement must be sanctioned by the respective Record Office before PCDA issues a Corrigendum PPO.",
    ],
    whoFor: [
      "Ex-servicemen whose spouse's or dependent children's names differ between PPO and Aadhaar/PAN cards",
      "Veterans whose Next of Kin's date of birth was recorded incorrectly in discharge books or service sheets",
      "Veer Naris facing family pension hold-ups due to maiden vs married name variations",
      "Ex-servicemen whose children cannot obtain ECHS cards due to age/DOB mismatches",
    ],
    whenRequired: [
      "When discrepancy between military PPO and Aadhaar/PAN prevents digital life certificate (DLC) submission.",
      "When applying for 64KB ECHS Smart Cards for spouse or children and online verification fails due to data mismatch.",
      "During the lifetime of the veteran to prevent prolonged administrative delays in sanctioning future family pension.",
      "When adding a post-retirement spouse, newborn child, or legally adopted dependent to service records.",
    ],
    eligibility: [
      "The ex-serviceman or family pensioner holds a valid service number and original Pension Payment Order (PPO).",
      "The correction is requested for a recognized family member (spouse, legitimate child, or adopted child as per military orders).",
      "Supporting civil proof (such as 10th marksheet, municipal birth certificate, or marriage certificate) is available to substantiate the correction.",
    ],
    documents: [
      {
        name: "Extract of Service Record / Sheet Roll / Part II Order",
        note: "Provides the original baseline entry of family composition as published by the military unit/Record Office.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Original Pension Payment Order (PPO) & Corrigendum PPO (if any)",
        note: "Shows how the Next of Kin's name and DOB are currently endorsed in the pension system.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Aadhaar Card and PAN Card of both Pensioner and NOK",
        note: "Civil identity proof demonstrating the actual, legally used spelling and date of birth.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "10th / 12th Matriculation Certificate or Municipal Birth Certificate",
        note: "Conclusive civil evidence required for date-of-birth corrections as per Record Office SOPs.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Sworn Notarised Affidavit (in Prescribed Format)",
        note: "Conditional: Joint affidavit by pensioner and spouse declaring identity and explaining the discrepancy.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Two Newspaper Advertisements (National & Regional)",
        note: "Conditional: Mandated by certain Record Offices when a significant name alteration or expansion is requested.",
        category: "additional",
        requirement: "conditional",
        source: "helpline",
      },
      {
        name: "Marriage Certificate / Gazette Notification",
        note: "Conditional: Required for major name changes or post-retirement marriage endorsements.",
        category: "additional",
        requirement: "conditional",
        source: "helpline",
      },
      {
        name: "Exact Description of the Discrepancy Across All Documents",
        note: "Helps helpline volunteers map the exact divergence between service records and civil IDs.",
        category: "helpline",
        requirement: "conditional",
        source: "helpline",
      },
    ],
    steps: [
      {
        title: "1. Conduct a Thorough Document Audit",
        text: "Compare your Discharge Book, PPO, Aadhaar, PAN, and Voter ID side-by-side. Note the exact character-by-character variation in names and dates.",
      },
      {
        title: "2. Confirm Your Record Office's Specific SOP",
        text: "Contact your respective Record Office (e.g., ASC, Artillery, EME, Maratha LI, NAVPEN, AFRO). Each service arm has specific affidavit wordings and document checklists.",
      },
      {
        title: "3. Prepare Notarised Affidavit & Newspaper Publications",
        text: "Draft a sworn affidavit on non-judicial stamp paper attested by a Notary Public. If required by your Record Office, publish notifications in one English and one vernacular newspaper.",
      },
      {
        title: "4. Submit Application to Record Office / SPARSH",
        text: "Submit the complete dossier to your Record Office via registered post or digital portals (e-RODRA for Army, NAVPEN for Navy, AFRO for Air Force, or SPARSH profile update).",
      },
      {
        title: "5. Publication of Amended Part II Order",
        text: "The Record Office verifies civil documents against service sheets and publishes an amended Casualty / Part II Order (NE).",
      },
      {
        title: "6. Issuance of Corrigendum PPO by PCDA",
        text: "The Part II order is transmitted to PCDA Prayagraj, which issues a Corrigendum PPO updating the central SPARSH database permanently.",
      },
    ],
    commonProblems: [
      {
        issue: "Expanding Initials (e.g., 'K Radha' to 'Kavitha Radha')",
        explanation:
          "Old service documents routinely abbreviated names to initials. Modern Aadhaar guidelines require full expanded names, creating an apparent mismatch.",
        solution:
          "Provide the 10th marksheet, marriage certificate, and a sworn affidavit affirming that the initial and full name represent the same person.",
      },
      {
        issue: "Date of Birth Discrepancy Exceeding 3 Years",
        explanation:
          "If the date of birth differs significantly from the original unit declaration, Record Offices institute strict vigilance checks to prevent fraudulent benefits.",
        solution:
          "Submit municipal birth records, school leaving certificates, and hospital delivery records to conclusively substantiate the genuine date of birth.",
      },
      {
        issue: "Attempting Correction Exclusively on SPARSH Without Record Office",
        explanation:
          "Veterans frequently edit their SPARSH profile online, expecting PCDA to update it without realizing that NOK data is owned and audited by Record Offices.",
        solution:
          "Ensure your correction dossier is submitted directly to the concerned Record Office for Part II order publication; SPARSH updates follow sanction.",
      },
      {
        issue: "Postal Applications Lost in Transit",
        explanation:
          "Applications sent by ordinary post to massive regimental centres often get misplaced or delayed without an acknowledgement.",
        solution:
          "Always send dossiers by Registered Post / Speed Post with tracking, and utilize digital tracking portals like e-RODRA where supported.",
      },
    ],
    helplineHelp: [
      "Examine your document set to identify whether your case requires a minor clerical correction or a full Part II order.",
      "Provide sample draft formats for notarised affidavits tailored to defence Record Office requirements.",
      "Identify the exact postal address and digital portal for your respective Regimental Record Office.",
      "Guide you on tracking your application through e-RODRA, NAVPEN, or SPARSH grievance portals.",
    ],
    officialLinks: [
      {
        label: "SPARSH Profile Management Portal",
        url: SPARSH,
        note: "Check current Next of Kin endorsement and track Corrigendum PPOs",
      },
      {
        label: "PCDA (P) Prayagraj Corrigendum Section",
        url: "https://pcdapension.nic.in/",
        note: "Official information regarding PPO corrigendum orders and circulars",
      },
      {
        label: "e-RODRA (Record Office Digital Repository for Army)",
        url: "https://rodra.gov.in/",
        note: "Digital tracking and record management portal for Indian Army personnel",
      },
    ],
    faqs: [
      {
        q: "Why is correcting Next of Kin (NOK) details crucial during the veteran's lifetime?",
        a: "If Next of Kin errors remain uncorrected, the surviving spouse faces severe delays in sanctioning family pension upon the veteran's demise. Correcting it while the veteran is alive is significantly faster and requires fewer legal attestations.",
      },
      {
        q: "What is a Corrigendum PPO?",
        a: "A Corrigendum PPO is an official amendment order issued by PCDA that formally updates details (such as spouse name, date of birth, or revised pension entitlement) in the original Pension Payment Order.",
      },
      {
        q: "Can I correct my wife's name directly in SPARSH without the Record Office?",
        a: "No. Core identity parameters and family composition are legally owned by the respective military Record Office. You must obtain a Part II order from your Record Office, which is then communicated to PCDA to update SPARSH.",
      },
      {
        q: "Are newspaper advertisements always mandatory for name corrections?",
        a: "Not for minor spelling typos (such as 'Sita' vs 'Seeta'). However, if there is a major change, change of surname, or expansion of initials, most Record Offices mandate publication in two daily newspapers.",
      },
      {
        q: "How do I correct my dependent child's date of birth in service records?",
        a: "Submit an application to the Record Office with the child's municipal birth certificate or 10th board marksheet, joint affidavit, and PPO copy. The Record Office publishes a Part II order correcting the date of birth.",
      },
      {
        q: "Will a name or date-of-birth correction affect my monthly pension amount?",
        a: "No. A Next of Kin name or date-of-birth correction is an administrative identity rectification. It does not alter your service rank, qualifying service, or monthly pension entitlement.",
      },
      {
        q: "How long does the entire correction process typically take?",
        a: "The time depends on the documents and verification required by the relevant Record Office and PCDA. ESM Network cannot estimate an issue date; follow up with the authority handling the correction.",
      },
      {
        q: "How can ESM Network assist me with my NOK correction?",
        a: "The website provides information about documents and Record Office channels. Confirm the current procedure with the relevant Record Office; ESM Network's fee arrangements have not been independently confirmed.",
      },
    ],
    related: ["initiate-family-pension", "echs-card", "death-report"],
  },
  {
    slug: "echs-card",
    image: "/banners/echs-card.webp",
    title: "ECHS Smart Card & Healthcare Assistance",
    shortTitle: "ECHS Assistance",
    icon: "heart",
    category: "Health",
    lastUpdated: "December 2026",
    relatedArticle: {
      slug: "new-echs-card-application",
      label: "New ECHS Smart Card Application: Documents & Process",
    },
    summary:
      "Procedural guidance for ex-servicemen, Veer Naris, and eligible dependents applying online for the 64KB ECHS Smart Card, dependent additions, and polyclinic verification.",
    metaTitle: "ECHS Card Assistance & 64KB Smart Card Guidance",
    metaDescription:
      "Guided ECHS smart card application help for ex-servicemen, Veer Naris, and dependents. Prepare records, check official rates, and locate polyclinics.",
    keywords: [
      "new ECHS card apply",
      "ECHS card assistance",
      "64KB ECHS smart card guidance",
      "ECHS eligibility defence",
      "ex-servicemen healthcare card",
      "ECHS online temporary slip",
    ],
    introduction: [
      "The Ex-Servicemen Contributory Health Scheme (ECHS) delivers cashless outpatient and referral healthcare to Armed Forces veterans, Veer Naris, and eligible dependents through ECHS polyclinics, service hospitals, and empanelled facilities across India.",
      "Applicants apply online via the official 64KB Smart Card portal (echs.sourceinfosys.com), attach verified service and dependent records, complete OIC / Station Headquarters verification, and collect smart cards through their parent polyclinic.",
      "Card eligibility, dependent income limits, application documents, and printing rates are governed by Central Organisation ECHS policy. Always confirm the latest instructions on echs.gov.in before applying or remitting fees.",
    ],
    overview: [
      "The official ECHS website links to the 64-KB smart-card application portal at echs.sourceinfosys.com.",
      "ECHS circular B/49711/AG/ECHS/Policy/2026/04, dated 16 October 2026, lists smart-card printing rates (separate from any applicable one-time membership contribution); check the current circular before payment.",
    ],
    whoFor: [
      "Retired Indian Army, Navy, Air Force, and Coast Guard pensioners eligible under ECHS rules",
      "Veer Naris and family pensioners transitioning from a deceased veteran's primary card",
      "Eligible dependents (spouse, dependent children, or dependent parents) meeting ECHS income and age norms",
      "Existing ECHS members seeking replacement for lost, damaged, or older 16KB/32KB cards",
    ],
    whenRequired: [
      "Upon retirement or discharge when enrolling for initial 64KB ECHS smart cards for self and dependents.",
      "After a pensioner's demise when transitioning the primary card category to Veer Nari / Family Pensioner.",
      "When upgrading legacy 16KB/32KB cards or replacing a lost or damaged ECHS smart card.",
      "When adding a newly married spouse or newborn child to existing ECHS family records.",
    ],
    eligibility: [
      "Hold Ex-Servicemen / Defence Pensioner / Family Pensioner status governed by Central Organisation ECHS policy.",
      "Dependents must meet current ECHS dependency, age, marital status, and monthly income criteria (verify latest circulars on echs.gov.in).",
      "Non-pensioner ESM and pre-2003 retirees should confirm applicable one-time contribution and exemption rules directly on the official ECHS portal.",
    ],
    documents: [
      {
        name: "Original PPO / e-PPO & Discharge Book Copy",
        note: "Primary proof of military service, pension status, and family particulars recorded by the Record Office.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "PAN Card & Aadhaar Card of Primary Applicant & Dependents",
        note: "Used for online identity verification and exact name/DOB matching across the 64KB card database.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Passport-Size Photographs & Scanned Signatures",
        note: "Clear digital photos and signatures uploaded individually for the primary veteran and each eligible dependent.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "MRO / Online Contribution Receipt or Card Printing Fee Receipt",
        note: "Conditional: Applicable contribution or card printing payment receipt as specified on the ECHS portal.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "FIR / Police Loss Report & Old Card Copy (if Replacement)",
        note: "Conditional: Required when applying for replacement of a lost or damaged ECHS smart card.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Income Certificate / Dependency Affidavit for Parents or Adult Dependents",
        note: "Conditional: Required where ECHS policy mandates income ceiling verification for dependent parents or eligible daughters.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
    ],
    steps: [
      {
        title: "1. Check Current ECHS Instructions & Eligibility",
        text: "Review current eligibility, dependent income rules, required documents, and printing rates on echs.gov.in and echs.sourceinfosys.com.",
      },
      {
        title: "2. Register & Fill Service Particulars Online",
        text: "Create your applicant account on the 64KB Smart Card portal, enter service number, PPO details, and select your Station Headquarters and Parent Polyclinic.",
      },
      {
        title: "3. Add Dependents & Upload Clear Scans",
        text: "Ensure names and dates of birth match your PPO and Aadhaar exactly, then upload photos, signatures, and supporting records.",
      },
      {
        title: "4. Remit Applicable Fees & Track Verification",
        text: "Complete payment only through the official portal, download the Temporary Slip if eligible, and monitor Record Office / OIC approval for card collection.",
      },
    ],
    commonProblems: [
      {
        issue: "Application Rejected Due to PPO vs Aadhaar Name Mismatch",
        explanation:
          "Record Office / OIC verification flags applications when dependent names or dates of birth differ from military service sheets.",
        solution:
          "Cross-check Discharge Book, PPO, and Aadhaar character-by-character before submitting; resolve NOK mismatches with your Record Office first.",
      },
      {
        issue: "Need Medical Treatment Before Physical Smart Card Arrives",
        explanation:
          "Smart card printing and dispatch to the Parent Polyclinic can take time after OIC verification.",
        solution:
          "Check the ECHS portal for your Temporary Slip download and confirm interim OPD acceptance rules with your selected Parent Polyclinic.",
      },
    ],
    helplineHelp: [
      "Explain how to verify ECHS document alignment against your PPO and Discharge Book before uploading.",
      "Help locate your nearest Parent Polyclinic, Regional Centre, or empanelled facility using our ECHS Locator.",
      "Guide bereaved Veer Naris on transitioning existing ECHS cards to Family Pensioner status.",
    ],
    officialLinks: [
      {
        label: "Official ECHS Smart Card Portal",
        url: "https://echs.sourceinfosys.com/",
        note: "Linked from the official ECHS website for 64-KB smart-card applications",
      },
      {
        label: "ECHS Official Circulars",
        url: "https://www.echs.gov.in/circulars.php",
        note: "Includes the smart-card printing and processing rate circular dated 16 October 2026",
      },
      {
        label: "ECHS Regional Centres Directory",
        url: "https://www.echs.gov.in/regional_centres.php",
        note: "Official directory for regional centres, Station Headquarters, and attached polyclinics",
      },
    ],
    faqs: [
      {
        q: "Who is eligible to apply for the 64KB ECHS Smart Card?",
        a: "ECHS eligibility and dependent rules are set by current official policy. Check the ECHS website and card portal for the rules that apply to your case.",
      },
      {
        q: "Can ex-servicemen who retired without pension join ECHS?",
        a: "Confirm current eligibility with ECHS; do not rely on an unverified summary for a membership decision.",
      },
      {
        q: "What are the current ECHS smart-card printing rates?",
        a: "The ECHS circular dated 16 October 2026 lists ₹172.50 for a fresh card, ₹129.38 in lieu of an old card, and ₹51.75 for loss/damage. These are printing/processing rates, not necessarily the separate membership contribution. Verify current rates in the official ECHS circulars.",
      },
      {
        q: "How can I get medical treatment while waiting for the physical smart card?",
        a: "Check the current card portal and ECHS instructions for temporary-slip availability and acceptance. Treatment decisions are made by ECHS and the treating facility.",
      },
      {
        q: "Are married daughters eligible for ECHS medical cover?",
        a: "Dependent eligibility can depend on current ECHS rules and personal circumstances. Confirm the current criteria with ECHS.",
      },
      {
        q: "Can dependent parents be included in the veteran's ECHS card?",
        a: "Check current ECHS rules for eligible dependents and any income limits; those details can change.",
      },
      {
        q: "What is the validity of the 64KB ECHS Smart Card?",
        a: "Check the current ECHS card portal and policy circulars for validity and renewal requirements for each beneficiary category.",
      },
      {
        q: "Does ESM Network charge any fees for helping with ECHS applications?",
        a: "ESM Network's fee arrangements have not been independently confirmed. Ask for clarification before proceeding, and verify current ECHS requirements with the official authority.",
      },
    ],
    related: ["life-certificate", "initiate-family-pension", "death-report"],
  },
  {
    slug: "veteran-support",
    image: "/banners/welfare-schemes.webp",
    title: "Veteran Support, State Welfare & Resettlement Guidance",
    shortTitle: "Veteran Support",
    icon: "shield",
    category: "Veteran Support",
    lastUpdated: "December 2026",
    relatedArticle: {
      slug: "central-state-ex-servicemen-welfare-schemes",
      label: "Kendriya Sainik Board (KSB) Welfare Schemes: Education, Marriage & Ex-Gratia Grants",
    },
    summary:
      "Holistic procedural guidance for Indian Ex-Servicemen, Veer Naris, and eligible CAPF veterans on KSB grants, Rajya & Zila Sainik Board registration, and resettlement pathways.",
    metaTitle: "Veteran Support Services, KSB Grants & Sainik Welfare Help",
    metaDescription:
      "Access veteran support across India for Kendriya Sainik Board (KSB) grants, State Sainik Board registration, CAPF welfare distinctions, and resettlement.",
    keywords: [
      "ex-servicemen welfare services India",
      "veteran support India",
      "Kendriya Sainik Board grants",
      "Rajya Sainik Board registration",
      "CAPF veteran welfare guidance",
    ],
    introduction: [
      "Beyond monthly pension and healthcare, Indian Ex-Servicemen, Veer Naris, and eligible uniformed service families can access a wide network of Central and State welfare grants, educational scholarships, daughter marriage assistance, and second-career resettlement support.",
      "Navigating multiple authorities — including the Kendriya Sainik Board (KSB), State Rajya Sainik Boards (RSBs), District Zila Sainik Welfare Offices (ZSWOs), Directorate General Resettlement (DGR), and CAPF Welfare & Rehabilitation Board (WARB) — can feel complex when rules differ across branches and states.",
      "ESM Network brings these pathways together in one plain-language portal so veterans and families can identify their applicable authority, prepare verified paperwork, and connect directly with official channels.",
    ],
    overview: [
      "MoD Armed Forces Ex-Servicemen (Army, Navy, Air Force) register with their jurisdictional Zila Sainik Welfare Office (ZSWO) and apply for Central schemes via ksb.gov.in.",
      "CAPF and Assam Rifles retired personnel (CRPF, BSF, CISF, ITBP, SSB) are governed by Ministry of Home Affairs (MHA) / WARB portals and respective state Ex-CAPF notifications rather than MoD Sainik Boards.",
    ],
    whoFor: [
      "Retired Indian Army, Navy, and Air Force personnel registering with Zila Sainik Welfare Offices",
      "Veer Naris and dependent families seeking KSB penury, education (PMSS), or marriage grants",
      "Eligible CAPF / CRPF veterans checking MHA / WARB and state-specific welfare distinctions",
      "Transitioning veterans exploring DGR, AWPO, PSU, or state horizontal job reservations",
    ],
    whenRequired: [
      "Immediately after discharge when obtaining an ESM Identity Card from the local ZSWO.",
      "When applying for annual PMSS scholarships, daughter marriage grants, or KSB financial assistance.",
      "When relocating to a new district or state and transferring Sainik Board registration.",
      "When seeking post-retirement employment through DGR or state ex-servicemen corporations.",
    ],
    eligibility: [
      "Hold an honourable discharge or valid ESM / Veer Nari status as defined by MoD (DESW / KSB) or respective MHA / CAPF rules.",
      "Each KSB or State RSB scheme carries specific rank, pensioner/non-pensioner, and income criteria — verify current notifications before applying.",
    ],
    documents: [
      {
        name: "Discharge Book / Service Release Certificate",
        note: "Core proof of service, character at discharge, and entitlement category.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Zila Sainik Board ESM Identity Card / Widow Identity Card",
        note: "Required for nearly all KSB online portal registrations and state welfare applications.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "PPO / Family Pension Order & Aadhaar-Seeded Bank Passbook",
        note: "Used to verify pension status and Direct Benefit Transfer (DBT) bank details.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Bonafide Student Certificate / Marriage Proof / Medical Bills",
        note: "Conditional: Supporting proof specific to PMSS education, marriage, or medical assistance claims.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
    ],
    steps: [
      {
        title: "1. Confirm Your Applicable Welfare Authority",
        text: "Verify whether your branch falls under MoD (DESW / KSB / Sainik Boards) or MHA (CAPF WARB) using our Eligibility Checker.",
      },
      {
        title: "2. Register at Your Jurisdictional Zila Sainik Board",
        text: "Keep your Discharge Book, PPO, and Aadhaar ready to obtain or update your ESM / Widow Identity Card via our 36-State Welfare Directory.",
      },
      {
        title: "3. Prepare Scheme-Specific Supporting Records",
        text: "Generate a tailored document checklist and verify current grant rules on ksb.gov.in or your State RSB portal.",
      },
      {
        title: "4. Submit via Official Portal & Retain Acknowledgement",
        text: "Apply directly on official portals (ksb.gov.in, dgrindia.gov.in, or state portals) and follow ZSWO verification steps.",
      },
    ],
    commonProblems: [
      {
        issue: "Confusion Between Defence ESM and CAPF Ex-Servicemen Schemes",
        explanation:
          "Many state and central portals enforce distinct rules for MoD Armed Forces ESM versus MHA CAPF / CRPF retirees.",
        solution:
          "Check the specific scheme notification on our Eligibility Checker or State Welfare Directory before assembling applications.",
      },
      {
        issue: "ZSB Registration Not Updated After Relocating",
        explanation:
          "KSB applications route digitally to the Zila Sainik Board listed on the veteran's ESM Identity Card.",
        solution:
          "Apply for ZSB transfer/re-registration at your current district office using our State & District Welfare Directory.",
      },
    ],
    helplineHelp: [
      "Help veterans and Veer Naris identify relevant Central (KSB/DGR) and State RSB schemes.",
      "Direct readers to verified Zila Sainik Welfare Offices across all 36 States & Union Territories.",
      "Provide plain-language guidance on death intimation, resettlement portals, and grievance redressal.",
    ],
    officialLinks: [
      {
        label: "Kendriya Sainik Board (KSB) Portal",
        url: "https://ksb.gov.in/",
        note: "Official Ministry of Defence portal for PMSS scholarships, marriage, and penury grants",
      },
      {
        label: "Department of Ex-Servicemen Welfare (DESW)",
        url: "https://desw.gov.in/",
        note: "Official policy circulars, welfare schemes directory, and state RSB links",
      },
      {
        label: "Directorate General Resettlement (DGR)",
        url: "https://dgrindia.gov.in/",
        note: "Official second-career training, security agency sponsorship, and resettlement portal",
      },
    ],
    faqs: [
      {
        q: "How do I apply for Kendriya Sainik Board (KSB) welfare grants?",
        a: "Register on ksb.gov.in using your Zila Sainik Board ESM Identity Card details, select the scheme, upload required certificates, and track ZSB/RSB verification online.",
      },
      {
        q: "Are CAPF and CRPF veterans covered by State Sainik Boards?",
        a: "Central MoD KSB schemes apply to Armed Forces ESM. CAPF personnel are governed by MHA / WARB and specific state Ex-CAPF notifications where notified.",
      },
      {
        q: "How do I find my district Zila Sainik Welfare Office?",
        a: "Open the ESM Network State-Wise Welfare Directory, select your State or Union Territory, and search for your district office details and official state portal.",
      },
    ],
    related: ["sparsh-ppo-guidance", "initiate-family-pension", "echs-card"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);

const requestSlugByServiceSlug: Record<string, string> = {
  "sparsh-ppo-guidance": "sparsh-ppo-guidance",
  "life-certificate": "life-certificate",
  "death-report": "death-report",
  "initiate-family-pension": "family-pension",
  "name-dob-correction-nok": "nok-correction",
  "echs-card": "echs-card",
  "veteran-support": "veteran-support",
};

export function getServiceRequestPath(serviceSlug: string): string {
  return `/request/${requestSlugByServiceSlug[serviceSlug] ?? serviceSlug}`;
}

export function getServiceForRequestSlug(requestSlug: string): Service | undefined {
  const serviceSlug = Object.entries(requestSlugByServiceSlug).find(
    ([, slug]) => slug === requestSlug
  )?.[0];
  return getService(serviceSlug ?? requestSlug);
}

export function getRequestStaticParams(): { slug: string }[] {
  return Array.from(new Set([
    ...services.map((service) => service.slug),
    ...Object.values(requestSlugByServiceSlug),
  ])).map((slug) => ({ slug }));
}
