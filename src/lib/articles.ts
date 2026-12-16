export type ArticleDocument = {
  name: string;
  note: string;
  source: "official" | "helpline";
};

export type ArticleStep = {
  step: string;
  title: string;
  desc: string;
};

export type ArticleSubsection = {
  id?: string;
  h3: string;
  p?: string[];
  list?: string[];
};

export type ArticleSection = {
  id: string;
  h: string;
  p?: string[];
  list?: string[];
  subsections?: ArticleSubsection[];
  callout?: {
    title: string;
    text: string;
    type?: "info" | "warning" | "tip";
  };
};

export const blogCategories = [
  "All",
  "Pension & SPARSH",
  "Life Certificate & Jeevan Pramaan",
  "Family Pension",
  "ECHS & Medical Benefits",
  "Ex-Servicemen Welfare Schemes",
  "NOK Documentation",
  "Defence Welfare Updates",
] as const;

export type BlogCategory = (typeof blogCategories)[number];

export type Article = {
  slug: string;
  title: string;
  seoTitle?: string;
  description: string;
  published: string;
  updated?: string;
  category: Exclude<BlogCategory, "All">;
  featured?: boolean;
  image: string;
  altText: string;
  relatedService?: string;
  relatedArticles?: string[];
  introduction: string[];
  body: ArticleSection[];
  documents?: ArticleDocument[];
  steps?: ArticleStep[];
  sources: { label: string; url: string; note?: string }[];
  faqs: { q: string; a: string }[];
};

export const articles: Article[] = [
  {
    slug: "life-certificate-assistance",
    title: "How to Submit Digital Life Certificate via Jeevan Pramaan: Step-by-Step",
    seoTitle: "How to Submit Digital Life Certificate via Jeevan Pramaan",
    description:
      "Learn how to submit a Digital Life Certificate via Jeevan Pramaan Face RD or CSC under SPARSH PCDA(P) and verify your Pramaan ID online.",
    published: "2026-11-03",
    updated: "2026-11-20",
    category: "Life Certificate & Jeevan Pramaan",
    featured: true,
    image: "/LIFE_CERTIFICATE.webp",
    altText: "Defence pensioner completing Digital Life Certificate verification via Jeevan Pramaan portal",
    relatedService: "life-certificate",
    relatedArticles: ["sparsh-pension-migration-login-guide", "initiate-family-pension", "death-report-assistance"],
    introduction: [
      "Every defence pensioner, disability pensioner, and Veer Nari drawing family pension in India must complete annual identification to ensure uninterrupted monthly pension credits.",
      "With the transition to the System for Pension Administration (Raksha) — SPARSH — defence pensioners have multiple digital and physical submission avenues. This guide explains how to complete your Digital Life Certificate (DLC) using the Jeevan Pramaan Face RD app, Citizen Service Centres (CSCs), or manual certificates without encountering common portal pitfalls.",
    ],
    body: [
      {
        id: "why-annual-identification",
        h: "Why Annual Identification is Mandatory for Defence Pensioners",
        p: [
          "Annual identification (Life Certificate / Jeevan Pramaan) is a statutory requirement mandated by the Ministry of Defence and the Department of Pension & Pensioners' Welfare (DoPPW). It confirms to the Pension Disbursing Authority (PDA) that the beneficiary is alive to receive government benefits.",
          "Under SPARSH, identification is due based on the anniversary month of your previous submission (or retirement date). If identification is not completed within the prescribed window, automated payment cycles are temporarily paused until verification is restored.",
        ],
        callout: {
          title: "Important Milestone",
          text: "SPARSH provides a 12-month extension from your submission date. Check your monthly pension slip or SPARSH dashboard under 'Identification' to verify your exact next due date.",
          type: "info",
        },
      },
      {
        id: "submission-modes",
        h: "Available Modes of Submitting Life Certificate",
        p: [
          "Defence pensioners can select any of the following officially recognised methods based on their convenience, age, and mobility:",
        ],
        subsections: [
          {
            h3: "1. Aadhaar Face RD Mobile Application (Recommended for Elderly Pensioners)",
            p: [
              "Using an Android smartphone with the official 'Jeevan Pramaan Face App' and 'Aadhaar Face RD' service from UIDAI, pensioners can complete facial biometric identification from the comfort of their home without visiting a bank or purchasing fingerprint scanners.",
            ],
          },
          {
            h3: "2. Biometric Fingerprint or Iris Scanners at CSCs / Banks / Post Offices",
            p: [
              "Pensioners can visit any Citizen Service Centre (CSC), Department of Posts India Post Payments Bank (IPPB) doorstep agent, or authorized bank branch equipped with STQC-certified biometric scanners.",
            ],
          },
          {
            h3: "3. SPARSH Portal Online Submission & Manual Life Certificate",
            p: [
              "If biometric authentication is not possible, check the current SPARSH and pension disbursing authority instructions for accepted alternatives. The available forms, authorised signatories, and submission methods can vary; confirm them with the relevant official authority before submitting a paper certificate.",
            ],
          },
        ],
      },
      {
        id: "common-pitfalls",
        h: "Common Mistakes and How to Avoid Them",
        p: [
          "A digital life certificate submission may be delayed or fail to update if details are entered incorrectly. Common checks include:",
        ],
        list: [
          "Choosing a pension agency: Select the authority shown in the current official instructions for your pension. Options may depend on your pension profile; do not rely on an old bank or agency selection without confirming it.",
          "Entering pension details: Use the identifier and details requested by the current official workflow, matching your pension records.",
          "Assuming submission equals acceptance: Keep the acknowledgement and check the official portal for the certificate status. Processing and status updates may take time; no fixed update period is confirmed here.",
          "Mobile OTP Inactivity: Ensure your Aadhaar-linked mobile is active to receive the one-time authentication passcode.",
        ],
      },
      {
        id: "helpline-vs-government",
        h: "ESM Network Assistance vs. Official Processing",
        p: [
          "ESM Network is an independent assistance initiative. We provide information about smartphone app installation, document checklists, and SPARSH status tracking.",
          "We do not approve, sanction, or update life certificates on official government databases. All approvals and pension releases are executed solely by PCDA (P) Prayagraj, Record Offices, and authorised banks.",
        ],
      },
    ],
    documents: [
      {
        name: "Pension PPO or Profile Details",
        note: "The identifier requested can depend on the pension profile and current official workflow. Confirm the exact requirement through SPARSH or the relevant pension authority.",
        source: "official",
      },
      {
        name: "Aadhaar Card Number",
        note: "Only provide identity details through an official submission route when required by its current instructions. Do not send Aadhaar details to ESM Network.",
        source: "official",
      },
      {
        name: "Active Registered Mobile Number",
        note: "The official workflow may require a registered mobile number for authentication or acknowledgement; confirm current requirements before starting.",
        source: "official",
      },
      {
        name: "Pension Bank Account Number & IFSC",
        note: "Do not assume bank details are required for every submission method. Provide them only if requested by the official workflow.",
        source: "official",
      },
      {
        name: "Non-Re-employment / Non-Remarriage Declaration",
        note: "Declarations vary by pension type and individual circumstances. Follow the prompts and instructions applicable to your official pension profile.",
        source: "official",
      },
    ],
    steps: [
      {
        step: "1",
        title: "Check Your Due Date",
        desc: "Log in to SPARSH or check your latest monthly pension slip to verify the exact scheduled identification month.",
      },
      {
        step: "2",
        title: "Launch Jeevan Pramaan App",
        desc: "Open the Jeevan Pramaan application on your mobile device or approach a certified CSC/bank kiosk.",
      },
      {
        step: "3",
        title: "Follow the Current Agency Instructions",
        desc: "Use the pension category, sanctioning authority, and disbursing agency specified for your profile by the current official instructions.",
      },
      {
        step: "4",
        title: "Complete the Available Authentication",
        desc: "Follow the authentication method offered by the official app or service point and its current instructions.",
      },
      {
        step: "5",
        title: "Keep the Official Acknowledgement",
        desc: "Save the acknowledgement or Pramaan ID provided by the official service and avoid sharing it publicly.",
      },
      {
        step: "6",
        title: "Verify Status on SPARSH",
        desc: "Check the certificate or identification status through the official portal. A submitted request does not by itself confirm acceptance or a pension decision.",
      },
    ],
    sources: [
      { label: "Jeevan Pramaan Official Portal", url: "https://jeevanpramaan.gov.in/", note: "Government biometric DLC portal" },
      { label: "SPARSH Defence Pension Portal", url: "https://sparsh.defencepension.gov.in/", note: "PCDA defence pension portal" },
      { label: "Department of Pension & Pensioners' Welfare (DoPPW)", url: "https://pensionersportal.gov.in/", note: "Government pension circulars" },
      { label: "PCDA (P) Prayagraj", url: "https://pcdapension.nic.in/", note: "Principal Controller of Defence Accounts" },
    ],
    faqs: [
      {
        q: "What should I select as Disbursing Agency if my pension migrated to SPARSH?",
        a: "Use the sanctioning authority and disbursing agency shown in the current Jeevan Pramaan instructions for your pension profile. Selection labels and requirements may change; confirm them with the official portal or pension authority rather than relying on a generic answer.",
      },
      {
        q: "What if biometric fingerprint verification repeatedly fails for senior citizens?",
        a: "Check the current Jeevan Pramaan and SPARSH instructions for available authentication alternatives and approved service points. If using a paper certificate, confirm the accepted form, signatory, and submission method with the pension disbursing authority first.",
      },
      {
        q: "Can a family pensioner submit life certificate through the Face App?",
        a: "Eligibility and required details depend on the current official instructions and the pension profile. Check the Jeevan Pramaan or SPARSH guidance for family pensioners and answer any declarations truthfully.",
      },
      {
        q: "How many days does SPARSH take to update the life certificate status?",
        a: "A fixed update period could not be verified. Keep the official acknowledgement and check the certificate status on SPARSH. If it remains pending, follow the current official support instructions.",
      },
      {
        q: "Does ESM Network charge any fees for life certificate assistance?",
        a: "ESM Network's fee arrangements have not been independently confirmed. Ask for clarification before proceeding, and never share banking passwords, PINs, or Aadhaar OTPs.",
      },
    ],
  },
  {
    slug: "initiate-family-pension",
    title: "How Defence Family Pension Works for Veer Naris & Eligible Dependents",
    seoTitle: "Defence Family Pension Rules & Documents Explained",
    description:
      "Understand ordinary and special defence family pension rules, SPARSH application flow, single-account norms, and Veer Nari benefit records.",
    published: "2026-11-03",
    updated: "2026-11-18",
    category: "Family Pension",
    featured: true,
    image: "/FAMILY_PENSION.webp",
    altText: "Military family and Next of Kin reviewing defence pension documentation",
    relatedService: "initiate-family-pension",
    relatedArticles: ["death-report-assistance", "nok-name-dob-correction", "life-certificate-assistance"],
    introduction: [
      "Defence Family Pension provides lifelong financial support and medical entitlements to the surviving spouse, minor or dependent children, or dependent parents of a deceased Indian Armed Forces pensioner.",
      "In the modern digital SPARSH framework, transitioning from service pension to family pension requires a coordinated procedure involving death reporting, Record Office audit, and Family PPO generation. This guide details each step of the claim.",
    ],
    body: [
      {
        id: "entitlement-categories",
        h: "Categories of Defence Family Pension",
        p: [
          "Family pension in the Indian Armed Forces is governed by statutory Pension Regulations and categorized based on the circumstances of the soldier's demise:",
        ],
        subsections: [
          {
            h3: "1. Ordinary Family Pension (OFP)",
            p: [
              "Sanctioned when death occurs after retirement due to natural causes or medical reasons not attributable to military service. It is calculated according to prescribed Sixth and Seventh CPC pension matrices.",
            ],
          },
          {
            h3: "2. Special Family Pension (SFP) & Liberalized Family Pension (LFP)",
            p: [
              "Granted when demise is certified as attributable to or aggravated by military service conditions (SFP), or as a consequence of armed action, war, or anti-terrorist operations (LFP). These pensions carry higher disbursement rates and fee exemptions.",
            ],
          },
        ],
      },
      {
        id: "single-account-mandate",
        h: "The Single Bank Account Mandate",
        p: [
          "A frequent cause of delay in sanctioning family pension is the bank account structure. Under SPARSH and PCDA regulations, family pension cannot be released into a joint account where another person is the primary operating holder.",
          "The surviving spouse or eligible dependent must hold a single savings bank account (or an operational joint account where the claimant is the primary first holder with survivor clause) with an authorized pension bank. Aadhaar must be linked to this account.",
        ],
      },
      {
        id: "record-office-role",
        h: "The Role of Record Offices in Endorsement Verification",
        p: [
          "If the spouse's name was already endorsed in the original joint PPO, the transition on SPARSH is expedited. However, if the spouse was not jointly endorsed (common in older paper PPOs), the case requires Form 14 submission, marriage proof, and verification by the concerned Regimental Record Office before a Corrigendum PPO is issued.",
        ],
      },
      {
        id: "helpline-role",
        h: "How ESM Network Guides Families",
        p: [
          "Our veteran volunteers assist Veer Naris and bereaved families by reviewing document completeness, identifying the correct Record Office channels, and explaining the first Digital Life Certificate requirement.",
          "All statutory pension determinations, eligibility decisions, and fund transfers are managed exclusively by PCDA (P) Prayagraj and Record Offices.",
        ],
      },
    ],
    documents: [
      {
        name: "Death Certificate of the Deceased Pensioner",
        note: "Original municipal or Gram Panchayat certificate clearly stating date and cause of death.",
        source: "official",
      },
      {
        name: "Single Bank Account Passbook or Cancelled Cheque",
        note: "In the claimant's name showing single operating status, account number, and IFSC.",
        source: "official",
      },
      {
        name: "Claimant's Aadhaar Card & PAN Card",
        note: "Mandatory civil identity proof for KYC verification on SPARSH.",
        source: "official",
      },
      {
        name: "Original Pension Payment Order (PPO) Copy",
        note: "Shows joint endorsement or baseline military service particulars.",
        source: "official",
      },
      {
        name: "Discharge Book (Sena Seva Pustika) Family Details Page",
        note: "Extract proving recognized Next of Kin composition.",
        source: "official",
      },
      {
        name: "Marriage Certificate / Part II Order Copy",
        note: "Required if joint endorsement is missing or names differ across records.",
        source: "helpline",
      },
    ],
    steps: [
      {
        step: "1",
        title: "Report Demise Promptly",
        desc: "Intimate death on SPARSH and inform the pension bank immediately to avoid excess pension recovery.",
      },
      {
        step: "2",
        title: "Open Single Pension Bank Account",
        desc: "Open a single KYC-compliant bank account in the claimant's name and ensure Aadhaar is seeded.",
      },
      {
        step: "3",
        title: "Initiate Family Pension Request on SPARSH",
        desc: "Access SPARSH Services -> Initiate Family Pension. Upload death certificate and claimant bank details.",
      },
      {
        step: "4",
        title: "Record Office Audit & Sanction",
        desc: "The Record Office verifies service entitlement and PCDA Prayagraj issues the fresh Family e-PPO.",
      },
      {
        step: "5",
        title: "Submit First Digital Life Certificate",
        desc: "Complete your first DLC on Jeevan Pramaan using the new Family PPO number to trigger disbursements.",
      },
      {
        step: "6",
        title: "Update ECHS Smart Card",
        desc: "Transition your 64KB ECHS smart card category to Veer Nari / Family Pensioner at your Station HQ.",
      },
    ],
    sources: [
      { label: "SPARSH Initiate Family Pension Portal", url: "https://sparsh.defencepension.gov.in/?page=death", note: "Official demise & claim portal" },
      { label: "PCDA (P) Prayagraj Family Pension Section", url: "https://pcdapension.nic.in/", note: "Pension sanctioning authority" },
      { label: "Kendriya Sainik Board (KSB)", url: "https://ksb.gov.in/", note: "Welfare and financial relief schemes for widows" },
    ],
    faqs: [
      {
        q: "Who is entitled to claim defence family pension first?",
        a: "Under defence pension rules, the legally wedded spouse (widow or widower) has first priority. If there is no surviving spouse, eligible dependent children (sons up to 25 or until employed; unmarried/widowed daughters subject to income ceilings) follow, followed by dependent parents.",
      },
      {
        q: "Does a widow continue receiving family pension if she remarries?",
        a: "Under current defence pension guidelines, Ordinary Family Pension continues to the widow upon remarriage if she continues to support children of the deceased soldier or remarries the deceased's real brother. For Special Family Pension, benefits continue without restriction.",
      },
      {
        q: "Why is monthly family pension not credited immediately after PPO generation?",
        a: "After a Family PPO is generated, the claimant must submit their first Digital Life Certificate (DLC) on Jeevan Pramaan. Disbursing systems will not release payments until first identification is recorded.",
      },
      {
        q: "Can a disabled child receive lifelong family pension?",
        a: "Yes. Sons and daughters suffering from permanent physical or mental disability preventing them from earning a livelihood are eligible for life-long family pension, subject to medical board attestation and Record Office endorsement.",
      },
    ],
  },
  {
    slug: "death-report-assistance",
    title: "How to Report a Defence Pensioner's Death on SPARSH: Step-by-Step Guide",
    seoTitle: "How to Report Defence Pensioner Death on SPARSH",
    description:
      "Learn how Next of Kin can report a defence pensioner's death on SPARSH without login, prevent excess payments, and start family pension.",
    published: "2026-11-03",
    updated: "2026-11-15",
    category: "Pension & SPARSH",
    featured: false,
    image: "/DEATH_REPORT.webp",
    altText: "Official death intimation and defence record documentation guide",
    relatedService: "death-report",
    relatedArticles: ["initiate-family-pension", "life-certificate-assistance", "nok-name-dob-correction"],
    introduction: [
      "When an Indian Armed Forces veteran passes away, reporting the demise to the pension disbursing authority (SPARSH, Record Office, and pension paying bank) is the most critical immediate administrative responsibility for the family.",
      "Timely reporting stops monthly service pension payments to prevent overpayment accumulation that would otherwise be recovered from subsequent family pension arrears.",
    ],
    body: [
      {
        id: "public-report-death-portal",
        h: "No Login Password Required on SPARSH for Demise Intimation",
        p: [
          "A widespread misconception among bereaved families is that reporting a death requires knowing the deceased pensioner's SPARSH username and password.",
          "The SPARSH portal provides an open public service under 'Services' -> 'Report Event' -> 'Death' that family members can access without credentials. You only need the pensioner's Service Number or SPARSH PPO and a copy of the official death certificate.",
        ],
      },
      {
        id: "excess-pension-recovery",
        h: "Preventing Excess Pension Overpayments",
        p: [
          "Banks and SPARSH execute automated pension runs on specific monthly cut-off dates. If death is not intimated within 7 to 10 days of demise, service pension may continue to be credited.",
          "Government auditors strictly recover all amounts credited post-demise from subsequent family pension arrears. Notifying both the home bank branch in writing and the SPARSH portal promptly prevents this recovery hold-up.",
        ],
      },
      {
        id: "joint-accounts-protection",
        h: "Safeguarding Joint Bank Accounts",
        p: [
          "Under Reserve Bank of India and Ministry of Defence directives, a 'Former or Survivor' or 'Either or Survivor' pension account should not be permanently frozen when death is reported. Branch managers must allow the surviving spouse to operate the account upon submission of death proof.",
        ],
      },
    ],
    documents: [
      {
        name: "Official Municipal Death Certificate",
        note: "Issued by the Registrar of Births and Deaths or local Municipal Corporation.",
        source: "official",
      },
      {
        name: "Deceased Pensioner's PPO or SPARSH Pensioner ID",
        note: "To link the intimation to the specific defence record.",
        source: "official",
      },
      {
        name: "Discharge Book (Sena Seva Pustika)",
        note: "To confirm Regimental Record Office particulars and family endorsement.",
        source: "official",
      },
      {
        name: "Reporter's Aadhaar Card",
        note: "Verifies the identity of the family member intimating the demise.",
        source: "official",
      },
      {
        name: "Joint Bank Passbook Copy",
        note: "Submitted with written intimation to the pension bank branch.",
        source: "official",
      },
    ],
    steps: [
      {
        step: "1",
        title: "Secure Official Death Certificate",
        desc: "Obtain certified copies of the Death Certificate from the local Municipal Registrar or Gram Panchayat.",
      },
      {
        step: "2",
        title: "Notify Pension Bank in Writing",
        desc: "Submit a written intimation letter with death certificate to the branch manager to halt service credits.",
      },
      {
        step: "3",
        title: "Access SPARSH 'Report Death'",
        desc: "Visit sparsh.defencepension.gov.in. Navigate to Services -> Report Event -> Death.",
      },
      {
        step: "4",
        title: "Enter Pensioner Details & Upload Certificate",
        desc: "Input PPO number, date of death, place of demise, and upload a clear PDF/JPEG copy of the death certificate.",
      },
      {
        step: "5",
        title: "Note Token Reference Number",
        desc: "Preserve the unique tracking reference number generated on screen for Record Office follow-up.",
      },
      {
        step: "6",
        title: "Proceed to Family Pension Claim",
        desc: "For endorsed spouses, proceed directly into the Initiate Family Pension claim screen.",
      },
    ],
    sources: [
      { label: "SPARSH Report Death Service", url: "https://sparsh.defencepension.gov.in/?page=death", note: "Public death intimation form" },
      { label: "PCDA (P) Prayagraj Circulars", url: "https://pcdapension.nic.in/", note: "Guidelines on pension overpayment recovery" },
      { label: "Kendriya Sainik Board (KSB)", url: "https://ksb.gov.in/", note: "Immediate widow relief assistance" },
    ],
    faqs: [
      {
        q: "Do I need the deceased soldier's SPARSH password to intimate death?",
        a: "No. The SPARSH Report Death facility is available on the public portal without requiring login credentials.",
      },
      {
        q: "What should family members do if the death certificate has a spelling discrepancy?",
        a: "Apply for a corrigendum certificate from the municipal registrar immediately. If there is an unavoidable administrative delay, prepare a notarized affidavit explaining that both names represent the same individual.",
      },
      {
        q: "What happens if pension was credited into the account after the date of demise?",
        a: "Do not withdraw the excess amount. Inform the bank in writing so they can reverse the credit, or it will be deducted from subsequent family pension arrears.",
      },
    ],
  },
  {
    slug: "new-echs-card-application",
    title: "New 64KB ECHS Smart Card Application: Documents, Eligibility & Online Process",
    seoTitle: "New ECHS Smart Card Application: Documents & Process",
    description:
      "Learn eligibility rules, online portal steps, temporary slip usage, and 64KB ECHS smart card document norms for Indian defence beneficiaries.",
    published: "2026-11-03",
    updated: "2026-11-19",
    category: "ECHS & Medical Benefits",
    featured: true,
    image: "/ECHS.webp",
    altText: "Ex-Servicemen Contributory Health Scheme 64KB smart card application guide",
    relatedService: "echs-card",
    relatedArticles: ["nok-name-dob-correction", "life-certificate-assistance", "central-state-ex-servicemen-welfare-schemes"],
    introduction: [
      "The Ex-Servicemen Contributory Health Scheme (ECHS) is the flagship healthcare initiative of the Ministry of Defence, offering comprehensive cashless outpatient and inpatient medical care to defence pensioners and their dependents.",
      "To access treatment across military hospitals, service polyclinics, and nationwide empanelled private hospitals, beneficiaries must possess a valid 64KB ECHS Smart Card. This explainer walks through the online application and temporary slip procedures.",
    ],
    body: [
      {
        id: "echs-eligibility",
        h: "Who is Eligible for 64KB ECHS Smart Cards?",
        p: [
          "Under statutory Ministry of Defence regulations, ECHS membership is restricted to defence pensioners and their recognized family members:",
        ],
        list: [
          "Ex-servicemen drawing pension or disability pension from defence estimates (Army, Navy, Air Force, Coast Guard).",
          "Veer Naris and spouses receiving ordinary, special, or liberalized family pension.",
          "Dependent sons up to 25 years of age or until gainfully employed/married (whichever is earlier).",
          "Unmarried, widowed, or divorced daughters who are wholly dependent on the pensioner and meet prescribed income criteria.",
          "Permanently physically or mentally disabled children (entitled to life-long medical cover).",
          "Wholly dependent parents whose combined monthly income from all sources does not exceed ₹9,000 + applicable DA per month.",
        ],
        callout: {
          title: "Non-Pensioner Ex-Servicemen",
          text: "Ex-servicemen discharged without a qualifying defence pension are not eligible for statutory ECHS membership under current MoD rules.",
          type: "warning",
        },
      },
      {
        id: "temporary-slip-benefits",
        h: "The Temporary Slip: Immediate Cashless Healthcare",
        p: [
          "Veterans often worry that they will lack medical coverage while their physical 64KB plastic smart card is being manufactured and shipped to Station Headquarters.",
          "As soon as your online application is verified, the ECHS portal allows downloading an official 'Temporary Slip'. When countersigned by the Officer-in-Charge (OIC) of your parent polyclinic, this slip grants 100% cashless treatment privileges, laboratory tests, and hospital referrals.",
        ],
      },
      {
        id: "photo-signature-rules",
        h: "Strict Formatting Standards for Uploads",
        p: [
          "Over 60% of returned applications are rejected due to blurry photographs, colored backgrounds, or file size violations. Follow these specifications:",
        ],
        list: [
          "Photographs: Recent passport-size color photographs with a clean white background, under 500KB in JPEG format.",
          "Signatures: Scanned signature or clear thumb impression on plain white paper (not lined paper).",
          "Service Records: Clear PDF scans of all pages of the Discharge Book showing family composition and exemplary character.",
        ],
      },
    ],
    documents: [
      {
        name: "Pension Payment Order (PPO) or e-PPO Copy",
        note: "Primary proof of defence pensioner status.",
        source: "official",
      },
      {
        name: "Discharge Book (Sena Seva Pustika)",
        note: "All pages showing military service particulars and family composition.",
        source: "official",
      },
      {
        name: "Aadhaar Card & PAN Card for Pensioner and All Dependents",
        note: "Required for digital KYC verification.",
        source: "official",
      },
      {
        name: "Passport-Size Digital Photographs (White Background)",
        note: "Under 500KB in JPEG format for every enrolled beneficiary.",
        source: "official",
      },
      {
        name: "Blood Group Certificate for Each Member",
        note: "Encodes vital medical data onto the smart card microchip.",
        source: "official",
      },
      {
        name: "Disability Certificate from Medical Board (if applicable)",
        note: "Mandatory for lifelong cover of permanently disabled children.",
        source: "official",
      },
    ],
    steps: [
      {
        step: "1",
        title: "Register on ECHS Portal",
        desc: "Visit echs.sourceinfosys.com and create an account with your mobile number.",
      },
      {
        step: "2",
        title: "Fill Service Particulars",
        desc: "Enter service number, rank, regimental Record Office, and SPARSH PPO details.",
      },
      {
        step: "3",
        title: "Add Eligible Dependents",
        desc: "Create individual profiles for spouse, eligible children, and dependent parents.",
      },
      {
        step: "4",
        title: "Upload Photos, Signatures & Documents",
        desc: "Attach white-background photos, signatures, blood group reports, and discharge book pages.",
      },
      {
        step: "5",
        title: "Remit One-Time Contribution",
        desc: "Pay the prescribed one-time fee online. War widows and gallantry winners receive 100% exemption.",
      },
      {
        step: "6",
        title: "Download Temporary Slip & Collect Card",
        desc: "Print the temporary slip for immediate treatment. Collect your printed card from Station HQ when notified.",
      },
    ],
    sources: [
      { label: "ECHS Online Application Portal", url: "https://echs.sourceinfosys.com/", note: "Smart card application & tracking" },
      { label: "Central Organisation ECHS", url: "https://echs.gov.in/", note: "List of polyclinics and empanelled hospitals" },
      { label: "Department of Ex-Servicemen Welfare (DESW)", url: "https://desw.gov.in/", note: "Contribution slabs and policy circulars" },
    ],
    faqs: [
      {
        q: "What is the validity of the 64KB ECHS smart card?",
        a: "The primary 64KB smart card for the veteran and spouse is valid for life. Dependent children's cards are valid up to age 25 or until marriage/employment, renewed via annual eligibility declarations.",
      },
      {
        q: "Can ex-servicemen join ECHS if they retired without a pension?",
        a: "Under statutory Ministry of Defence rules, ECHS is strictly an entitlement for defence pensioners. Non-pensioner ex-servicemen are currently not eligible.",
      },
      {
        q: "Who is exempt from paying the ECHS one-time contribution fee?",
        a: "War widows, battle casualties, Veer Naris, and recipients of gallantry awards (Param Vir Chakra, Maha Vir Chakra, Vir Chakra, Ashok Chakra, Kirti Chakra, Shaurya Chakra) are 100% exempt from contribution fees.",
      },
      {
        q: "Can married daughters be included in ECHS medical cover?",
        a: "No. Daughters cease to be eligible upon marriage. However, widowed or divorced daughters who are wholly dependent on the veteran and meet prescribed income criteria can be enrolled.",
      },
    ],
  },
  {
    slug: "nok-name-dob-correction",
    title: "Next of Kin (NOK) Name & Date of Birth Correction in Defence Records & PPO",
    seoTitle: "NOK Name and Date of Birth Correction Process",
    description:
      "Guide on fixing spouse or dependent name spelling and date of birth mismatches across military discharge books, Part II Orders, and PPOs.",
    published: "2026-11-03",
    updated: "2026-11-17",
    category: "NOK Documentation",
    featured: false,
    image: "/NAME_DATE.webp",
    altText: "Reviewing military service discharge book and Next of Kin records",
    relatedService: "name-dob-correction-nok",
    relatedArticles: ["initiate-family-pension", "death-report-assistance", "new-echs-card-application"],
    introduction: [
      "Discrepancies in Next of Kin (NOK) records — such as misspelled names, expanded initials, or differing dates of birth between military service sheets and civil identity cards (Aadhaar/PAN) — represent the number one reason family pension claims and ECHS applications get delayed.",
      "In legacy service documents, names were frequently recorded phonetically. Rectifying these records requires a formal administrative procedure through your Regimental Record Office.",
    ],
    body: [
      {
        id: "why-part-ii-order",
        h: "Why a Part II Order is Essential for Record Rectification",
        p: [
          "A frequent mistake is attempting to update Next of Kin information exclusively on the SPARSH portal profile without Record Office sanction.",
          "Under military service law, family composition and legal kinship are owned and audited by the concerned Service Record Office (Army, Navy, or Air Force). PCDA Prayagraj cannot alter your PPO until the Record Office investigates civil evidence and publishes an amended Part II Order.",
        ],
      },
      {
        id: "expanded-initials",
        h: "Expanding Initials vs. Substantive Name Changes",
        p: [
          "In older military sheets, spouses were frequently entered with initials (e.g., 'K Radha' instead of 'Kavitha Radha'). When linking modern Aadhaar cards, digital validators flag this discrepancy.",
          "Expanding an initial to match a full name requires marriage proof, 10th school certificate, and a sworn joint affidavit. Major changes of surname or complete name alterations may require newspaper publications in two daily papers.",
        ],
      },
      {
        id: "dob-variations",
        h: "Date of Birth Discrepancies and Vigilance Audits",
        p: [
          "If the date of birth in civil records differs from the original unit declaration by more than 3 years, Record Offices perform thorough vigilance scrutiny to prevent fraudulent dependency claims.",
          "Conclusive civil proof — such as a municipal birth certificate, school leaving marksheet, or hospital delivery extract — is essential to substantiate the genuine date of birth.",
        ],
      },
    ],
    documents: [
      {
        name: "Extract of Service Record / Sheet Roll / Discharge Book",
        note: "Baseline military record showing original unit declaration.",
        source: "official",
      },
      {
        name: "Original PPO and Corrigendum PPO (if any)",
        note: "Shows how Next of Kin details are currently endorsed.",
        source: "official",
      },
      {
        name: "Aadhaar Card & PAN Card of Pensioner and NOK",
        note: "Civil identity proof demonstrating current legal usage.",
        source: "official",
      },
      {
        name: "10th / 12th Board Certificate or Municipal Birth Certificate",
        note: "Primary conclusive evidence for date of birth verification.",
        source: "official",
      },
      {
        name: "Sworn Notarised Joint Affidavit",
        note: "Stating that the name in service records and civil IDs refers to the same individual.",
        source: "official",
      },
      {
        name: "Two Daily Newspaper Clippings (if required by Record Office)",
        note: "One English and one regional vernacular newspaper advertisement for major changes.",
        source: "helpline",
      },
    ],
    steps: [
      {
        step: "1",
        title: "Conduct Document Audit",
        desc: "Compare Discharge Book, PPO, Aadhaar, PAN, and Voter ID character by character.",
      },
      {
        step: "2",
        title: "Confirm Record Office SOP",
        desc: "Contact your respective Regimental Record Office (e.g. Artillery, ASC, EME, NAVPEN, AFRO).",
      },
      {
        step: "3",
        title: "Draft Notarized Affidavit",
        desc: "Prepare a sworn joint affidavit on non-judicial stamp paper in the prescribed format.",
      },
      {
        step: "4",
        title: "Submit Dossier via Registered Post / Portal",
        desc: "Send complete dossier by Registered Post with tracking, or via e-RODRA / NAVPEN digital portals.",
      },
      {
        step: "5",
        title: "Publication of Part II Order",
        desc: "The Record Office audits civil evidence and publishes an amended Casualty / Part II Order.",
      },
      {
        step: "6",
        title: "Issuance of Corrigendum PPO",
        desc: "PCDA Prayagraj issues the official Corrigendum PPO, permanently updating the SPARSH database.",
      },
    ],
    sources: [
      { label: "e-RODRA Portal (Army Records)", url: "https://rodra.gov.in/", note: "Indian Army digital record repository" },
      { label: "PCDA (P) Prayagraj Corrigendum Section", url: "https://pcdapension.nic.in/", note: "PPO amendment guidelines" },
      { label: "SPARSH Profile Management", url: "https://sparsh.defencepension.gov.in/", note: "View current Next of Kin endorsement" },
    ],
    faqs: [
      {
        q: "Why should Next of Kin corrections be done during the veteran's lifetime?",
        a: "Rectifying errors while the veteran is alive is significantly faster and requires fewer legal attestations. If left uncorrected, the surviving spouse faces prolonged delays in receiving family pension upon demise.",
      },
      {
        q: "What is a Corrigendum PPO?",
        a: "A Corrigendum PPO is an official amendment order issued by PCDA that updates details (such as spouse name, revised date of birth, or updated pension amounts) in the original Pension Payment Order.",
      },
      {
        q: "Can I correct my wife's name on SPARSH without contacting the Record Office?",
        a: "No. Core identity parameters and family composition are legally governed by your military Record Office. You must obtain an amended Part II order from the Record Office before SPARSH can update.",
      },
    ],
  },
  {
    slug: "sparsh-pension-migration-login-guide",
    title: "SPARSH Defence Pension Migration: First-Time Login, Password Reset & Pension Slips",
    seoTitle: "SPARSH Pension Migration & First Login Guide",
    description:
      "Check your SPARSH pension migration status, recover first-time portal login credentials, reset passwords, and download monthly pension slips.",
    published: "2026-11-10",
    updated: "2026-11-21",
    category: "Pension & SPARSH",
    featured: false,
    image: "/banners/sparsh-ppo-guidance.webp",
    altText: "Indian Army defence pensioner accessing the SPARSH digital pension portal",
    relatedService: "sparsh-ppo-guidance",
    relatedArticles: ["life-certificate-assistance", "death-report-assistance", "initiate-family-pension"],
    introduction: [
      "The System for Pension Administration (Raksha) — SPARSH — is the Ministry of Defence's comprehensive online pension initiative administered by the Principal Controller of Defence Accounts (PCDA).",
      "Over 25 lakh legacy defence pensioners have been migrated from traditional bank Central Pension Processing Centres (CPPCs) to SPARSH. This guide explains how to check migration status, log in for the first time, and download monthly pension slips.",
    ],
    body: [
      {
        id: "check-migration-status",
        h: "How to Check Your SPARSH Migration Status",
        p: [
          "Pensioners do not need an active login to determine whether their record has migrated to SPARSH. The SPARSH portal offers a public lookup service:",
        ],
        list: [
          "Visit sparsh.defencepension.gov.in and click 'Know Your SPARSH PPO / Migration Status'.",
          "Search using your Army/Navy/Air Force Service Number, Bank Account Number, or Legacy PPO Number.",
          "If migrated, the portal displays your 12-digit SPARSH PPO Number and default username.",
        ],
      },
      {
        id: "first-time-login-format",
        h: "First-Time Login Credentials Structure",
        p: [
          "Understanding your default username is simple once you have your 12-digit SPARSH PPO number:",
        ],
        list: [
          "For Service Pensioners: Your 12-digit SPARSH PPO number followed by '01' (e.g. 10120220012301).",
          "For Family Pensioners: Your 12-digit SPARSH PPO number followed by '02' or '03' as specified in your welcome SMS.",
          "Initial Password: Sent via SMS to your registered mobile. If not received, use 'Forgot Password' with your 12-digit username.",
        ],
      },
      {
        id: "download-pension-slip",
        h: "Downloading Monthly Pension Slips and Form 16",
        p: [
          "Once logged in, pensioners can view detailed monthly pension slips itemizing Basic Pension, Dearness Relief (DR), commutation deductions, and arrears, as well as annual Form 16 tax certificates.",
        ],
      },
    ],
    documents: [
      {
        name: "Original Military Regimental Service Number",
        note: "To search your migration record in public SPARSH database.",
        source: "official",
      },
      {
        name: "Pension Bank Account Number",
        note: "Used to cross-verify identity and locate migrated PPO.",
        source: "official",
      },
      {
        name: "Active Mobile Number Registered with Aadhaar",
        note: "Required to receive one-time SMS passcodes during password reset.",
        source: "official",
      },
    ],
    steps: [
      {
        step: "1",
        title: "Visit SPARSH Migration Status Tool",
        desc: "Go to sparsh.defencepension.gov.in and select 'Know Your SPARSH PPO'.",
      },
      {
        step: "2",
        title: "Enter Service or Bank Account Number",
        desc: "Input your military service number or legacy pension bank account to fetch your 12-digit SPARSH PPO.",
      },
      {
        step: "3",
        title: "Initiate Password Reset",
        desc: "Click 'Forgot Password' on the login screen, enter your 14-digit username (12-digit PPO + '01'), and submit.",
      },
      {
        step: "4",
        title: "Authenticate with OTP",
        desc: "Enter the OTP delivered to your registered mobile and establish a strong new password.",
      },
      {
        step: "5",
        title: "Log in & Access Dashboard",
        desc: "Log in to check identification due dates, profile particulars, and monthly pension slips.",
      },
    ],
    sources: [
      { label: "SPARSH Official Portal", url: "https://sparsh.defencepension.gov.in/", note: "PCDA defence pension portal" },
      { label: "PCDA (P) Prayagraj SPARSH Advisory", url: "https://pcdapension.nic.in/", note: "Official migration circulars" },
      { label: "CGDA Official Website", url: "https://cgda.nic.in/", note: "Controller General of Defence Accounts" },
    ],
    faqs: [
      {
        q: "How can I tell if my pension has moved to SPARSH?",
        a: "Check your latest bank statement. If the pension credit narration says 'SPARSH' or 'PCDA' rather than your bank CPPC, your pension is disbursed through SPARSH. You can also verify on sparsh.defencepension.gov.in.",
      },
      {
        q: "What should I do if I did not receive my SPARSH login SMS?",
        a: "Find your 12-digit SPARSH PPO using the 'Know Your SPARSH PPO' tool on the website, then use 'Forgot Password' with your username (12-digit PPO + '01') to receive an OTP and set your password.",
      },
      {
        q: "Will my monthly pension amount decrease after SPARSH migration?",
        a: "No. SPARSH is an automated administrative disbursement platform. It implements Seventh CPC formulas and Dearness Relief exactly as authorized by the Ministry of Defence.",
      },
    ],
  },
  {
    slug: "central-state-ex-servicemen-welfare-schemes",
    title: "Kendriya Sainik Board (KSB) Welfare Schemes: Education, Marriage & Ex-Gratia Grants",
    seoTitle: "KSB Welfare Schemes for Veterans & Widows Guide",
    description:
      "Explore Kendriya Sainik Board education scholarships, daughter marriage grants, and financial aid programmes funded via the AFFD Fund.",
    published: "2026-11-12",
    updated: "2026-11-22",
    category: "Ex-Servicemen Welfare Schemes",
    featured: false,
    image: "/banners/welfare-schemes.webp",
    altText: "Kendriya Sainik Board and Rajya Sainik Board ex-servicemen welfare assistance",
    relatedService: "initiate-family-pension",
    relatedArticles: ["new-echs-card-application", "life-certificate-assistance", "initiate-family-pension"],
    introduction: [
      "The Kendriya Sainik Board (KSB), operating under the Department of Ex-Servicemen Welfare (DESW), Ministry of Defence, administers vital welfare schemes financed through the Armed Forces Flag Day Fund (AFFDF).",
      "These schemes provide financial support to non-pensioner ex-servicemen, disabled soldiers, widows (Veer Naris), and their dependent children. This guide provides an overview of major KSB welfare schemes and online application rules.",
    ],
    body: [
      {
        id: "major-ksb-schemes",
        h: "Key Financial Schemes Under Raksha Mantri Ex-Servicemen Welfare Fund",
        p: [
          "Eligible ex-servicemen up to the rank of Havildar/equivalent and their widows can apply online through ksb.gov.in for multiple welfare benefits:",
        ],
        subsections: [
          {
            h3: "1. Children Education Grant",
            p: [
              "Financial assistance of ₹1,000 per month per child (up to two children) from Class 1 to Graduation to encourage dependent children to complete their education.",
            ],
          },
          {
            h3: "2. Daughter's Marriage Grant",
            p: [
              "A one-time grant of ₹50,000 for the marriage of eligible daughters of non-pensioner ex-servicemen and widows (up to two daughters).",
            ],
          },
          {
            h3: "3. Penury Grant for Non-Pensioner Veterans",
            p: [
              "Monthly subsistence assistance of ₹4,000 for non-pensioner ex-servicemen and widows aged 65 years and above who possess no other regular source of livelihood.",
            ],
          },
          {
            h3: "4. Medical Grant for Non-ECHS Beneficiaries",
            p: [
              "Financial assistance for critical inpatient treatment for eligible non-pensioner veterans who do not qualify for ECHS coverage.",
            ],
          },
        ],
      },
      {
        id: "rsb-zsb-channel",
        h: "Verification Channel: ZSB and RSB Recommendation",
        p: [
          "All online applications submitted on ksb.gov.in are routed first to your local Zila Sainik Board (ZSB). The ZSB Welfare Officer conducts physical verification of Discharge Books and ESM Identity Cards before recommending the case to the Rajya Sainik Board (RSB) and KSB New Delhi.",
        ],
      },
    ],
    documents: [
      {
        name: "Discharge Book / Service Certificate",
        note: "Showing qualifying military service, rank, and exemplary character.",
        source: "official",
      },
      {
        name: "Ex-Servicemen Identity Card (ESM I-Card)",
        note: "Issued by the concerned Zila Sainik Welfare Office.",
        source: "official",
      },
      {
        name: "School / College Bonafide Certificate (for Education Grant)",
        note: "Signed by the head of the institution verifying regular enrolment.",
        source: "official",
      },
      {
        name: "Official Marriage Certificate (for Marriage Grant)",
        note: "Issued by the Registrar of Marriages / Municipal authority.",
        source: "official",
      },
      {
        name: "Bank Passbook with Account Number & IFSC",
        note: "For direct electronic benefit transfer (DBT) to the claimant's account.",
        source: "official",
      },
    ],
    steps: [
      {
        step: "1",
        title: "Register on KSB Portal",
        desc: "Visit ksb.gov.in and register as an Ex-Serviceman or Widow with your ESM Identity Card.",
      },
      {
        step: "2",
        title: "Select Desired Welfare Scheme",
        desc: "Choose Education Grant, Daughter's Marriage, or Penury assistance from the scheme list.",
      },
      {
        step: "3",
        title: "Upload Supporting Certificates",
        desc: "Upload scanned copies of Discharge Book, bonafide school certificates, and bank passbook.",
      },
      {
        step: "4",
        title: "Submit for ZSB Verification",
        desc: "Submit online. Visit your local Zila Sainik Board with original documents for in-person attestation.",
      },
      {
        step: "5",
        title: "Track Payment Approval",
        desc: "Track status on ksb.gov.in. Approved funds are disbursed directly via DBT into your bank account.",
      },
    ],
    sources: [
      { label: "Kendriya Sainik Board Official Portal", url: "https://ksb.gov.in/", note: "Official welfare grant application portal" },
      { label: "Department of Ex-Servicemen Welfare (DESW)", url: "https://desw.gov.in/", note: "Ministry of Defence welfare department" },
    ],
    faqs: [
      {
        q: "Who is eligible to apply for KSB education grants?",
        a: "Welfare grants under AFFDF are primarily intended for non-pensioner ex-servicemen, disabled soldiers, and widows up to the rank of Havildar/equivalent in the Army, Navy, and Air Force.",
      },
      {
        q: "Can applications be submitted physically on paper?",
        a: "No. All Kendriya Sainik Board welfare applications must be submitted online through ksb.gov.in, followed by document verification at your parent Zila Sainik Board.",
      },
      {
        q: "How many children are eligible for the children education grant?",
        a: "Assistance is granted for up to two dependent children from Class 1 to Graduation.",
      },
    ],
  },
  {
    slug: "defence-pension-grievance-redressal-guide",
    title: "Defence Pension Grievance Redressal: How to Lodge Complaints on CPGRAMS & SPARSH",
    seoTitle: "Defence Pension Grievances: CPGRAMS & SPARSH",
    description:
      "Escalate defence pension delays, OROP arrear discrepancies, and portal errors cleanly through SPARSH grievances and the CPGRAMS portal.",
    published: "2026-11-14",
    updated: "2026-11-23",
    category: "Defence Welfare Updates",
    featured: false,
    image: "/banners/grievance-redressal.webp",
    altText: "Defence pension grievance redressal through official government grievance portals",
    relatedService: "name-dob-correction-nok",
    relatedArticles: ["sparsh-pension-migration-login-guide", "life-certificate-assistance", "initiate-family-pension"],
    introduction: [
      "Defence pensioners and Veer Naris occasionally face complex administrative roadblocks — such as delayed family pension sanctions, uncredited OROP arrears, incorrect disability percentages, or frozen bank accounts.",
      "The Government of India has instituted transparent, monitored digital grievance mechanisms to resolve these issues. This explainer covers how to lodge and escalate complaints through SPARSH and the Centralized Public Grievance Redress and Monitoring System (CPGRAMS).",
    ],
    body: [
      {
        id: "level-1-sparsh-grievance",
        h: "Level 1: SPARSH In-Portal Grievance Mechanism",
        p: [
          "For issues related directly to monthly pension slips, identification records, or SPARSH profile fields, pensioners should first lodge a grievance inside SPARSH:",
        ],
        list: [
          "Log in to sparsh.defencepension.gov.in and click 'Grievance' -> 'Lodge Grievance'.",
          "Select the category: Disbursement, Identification, Commutation, or Record Correction.",
          "Attach supporting documents (PPO copy, bank passbook, or Pramaan ID receipt).",
          "A unique Grievance Registration Number is issued for tracking resolution timelines.",
        ],
      },
      {
        id: "level-2-cpgrams",
        h: "Level 2: Escalation to CPGRAMS (pgportal.gov.in)",
        p: [
          "If a SPARSH grievance remains unresolved, check the current CPGRAMS instructions to determine whether and how to escalate it to the relevant government authority:",
        ],
        list: [
          "Visit pgportal.gov.in and select 'Lodge Public Grievance'.",
          "Select Ministry: 'Defence', Department: 'Department of Ex-Servicemen Welfare' or 'Defence (Finance / CGDA)'.",
          "Explain the grievance clearly, mention your 12-digit SPARSH PPO, and upload previous complaint tokens.",
          "Track the grievance through CPGRAMS and follow the current instructions and response timeframe shown for your case.",
        ],
      },
      {
        id: "toll-free-helplines",
        h: "PCDA(P) Contact Information",
        p: [
          "For current contact channels, use the PCDA (P) Prayagraj website. Contact details can change; confirm them on the official source before calling.",
        ],
      },
    ],
    documents: [
      {
        name: "12-Digit SPARSH PPO Number or Legacy e-PPO",
        note: "Essential to trace your audit file and disbursing record.",
        source: "official",
      },
      {
        name: "Bank Passbook Showing Last 6 Months' Entries",
        note: "Proof of missing pension, incorrect deduction, or stopped disbursement.",
        source: "official",
      },
      {
        name: "Previous Written Representations / Token Receipts",
        note: "Required for escalation to demonstrate that Level 1 avenues were pursued.",
        source: "official",
      },
    ],
    steps: [
      {
        step: "1",
        title: "Identify the Exact Nature of Grievance",
        desc: "Clarify whether the issue relates to identification, missing arrears, or service record mismatch.",
      },
      {
        step: "2",
        title: "Lodge Level 1 Grievance on SPARSH",
        desc: "Submit through your SPARSH dashboard under 'Grievances' and note the registration number.",
      },
      {
        step: "3",
        title: "Allow 30 Days for Resolution",
        desc: "Monitor the grievance status and follow the response timeframe shown by the portal.",
      },
      {
        step: "4",
        title: "Escalate to CPGRAMS if Unresolved",
        desc: "Visit pgportal.gov.in, select Department of Ex-Servicemen Welfare, and lodge an escalation grievance.",
      },
      {
        step: "5",
        title: "Approach Armed Forces Tribunal as Final Recourse",
        desc: "For legal disputes on service conditions or disability pension entitlement, consult the Armed Forces Tribunal (AFT).",
      },
    ],
    sources: [
      { label: "CPGRAMS Official Grievance Portal", url: "https://pgportal.gov.in/", note: "Centralized Public Grievance Portal" },
      { label: "SPARSH Grievance Redressal", url: "https://sparsh.defencepension.gov.in/", note: "Direct SPARSH grievance submission" },
      { label: "PCDA (P) Prayagraj", url: "https://pcdapension.nic.in/", note: "Check the official website for current contact details" },
    ],
    faqs: [
      {
        q: "How long does PCDA or SPARSH take to resolve a grievance?",
        a: "Response times vary by grievance and authority. Track the reference through SPARSH or CPGRAMS and follow the current instructions for your case.",
      },
      {
        q: "What is the difference between SPARSH Grievance and CPGRAMS?",
        a: "SPARSH Grievance is the internal departmental service managed directly by PCDA. CPGRAMS is the Government of India's central apex grievance portal overseen by the Prime Minister's Office and DARPG for escalated complaints.",
      },
      {
        q: "Can ESM Network file a CPGRAMS complaint on my behalf?",
        a: "No. ESM Network does not file official legal or government grievances on behalf of citizens. We provide step-by-step educational guidance so pensioners and families can file their own complaints securely.",
      },
    ],
  },
  {
    slug: "defence-pension-documentation-checklist",
    title: "Defence Pension Documentation Checklist & Common SPARSH Issues",
    seoTitle: "Defence Pension Documentation Checklist & SPARSH Guide",
    description:
      "Complete defence pension documentation checklist for Indian Armed Forces veterans, Veer Naris, and families, plus solutions for common SPARSH issues.",
    published: "2026-12-01",
    updated: "2026-12-12",
    category: "Pension & SPARSH",
    image: "/banners/document-checklist.webp",
    altText: "Organised Indian Armed Forces Discharge Book, PPO file, and pension documentation checklist",
    relatedService: "sparsh-ppo-guidance",
    relatedArticles: [
      "sparsh-pension-migration-login-guide",
      "life-certificate-assistance",
      "initiate-family-pension",
    ],
    introduction: [
      "Keeping an organised, error-free set of service and pension documents is the single best safeguard for Indian Ex-Servicemen, Defence Pensioners, and Veer Naris. Most delays in SPARSH PDV, Digital Life Certificate validation, or family pension claims happen because names, dates of birth, or bank details diverge across records.",
      "This checklist brings together the essential military, identity, and banking documents every defence pensioner household should maintain, alongside practical ways to resolve common SPARSH hurdles.",
    ],
    body: [
      {
        id: "core-service-documents",
        h: "Essential Military Service & Pension Records to Preserve",
        p: [
          "Keep both clean digital PDF scans and neatly indexed physical photocopies of these core records so neither the veteran nor family members ever face urgent document hunts:",
        ],
        list: [
          "Original Pension Payment Order (Legacy Bank PPO) and the 12-digit SPARSH e-PPO / Corrigendum PPOs.",
          "Discharge Book (Sena Seva Pustika) / Release Certificate showing service number, rank, qualifying service, and family composition.",
          "Published Part II Orders for marriage, childbirth, spouse name/DOB endorsement, and disability assessments.",
          "Zila Sainik Board (ZSB) Ex-Servicemen Identity Card or Widow Identity Card.",
        ],
      },
      {
        id: "civil-and-banking-records",
        h: "Civil Identity & Banking Alignment",
        p: [
          "Modern portals such as SPARSH, Jeevan Pramaan, and ECHS cross-verify civil identity databases against defence records:",
        ],
        list: [
          "Aadhaar Card and PAN Card of the pensioner and Next of Kin (with exact spelling matching the PPO).",
          "Active pension savings bank passbook displaying IFSC code and Aadhaar seeding status.",
          "Active mobile number linked with both Aadhaar (UIDAI) and your SPARSH pensioner profile.",
          "Annual Form 16 and monthly pension slips downloaded from SPARSH My Documents.",
        ],
        callout: {
          title: "Proactive Family Readiness Tip",
          text: "Verify that your spouse's full name and date of birth in Aadhaar match your PPO and Part II Order while you are active. Resolving mismatches early prevents family pension hold-ups later.",
          type: "tip",
        },
      },
      {
        id: "common-sparsh-issues",
        h: "Common SPARSH Issues and Practical Next Steps",
        subsections: [
          {
            h3: "1. First-Time Login or Mobile Number Not Receiving OTP",
            p: [
              "If your old SIM card is inactive, use the 'Update Mobile Number' option on the public SPARSH portal with Aadhaar/PPO verification or visit your nearest designated SPARSH Service Centre (CSC, bank branch, or DPDO).",
            ],
          },
          {
            h3: "2. Identification Overdue Despite Submitting Jeevan Pramaan",
            p: [
              "Ensure 'SPARSH-PCDA (P)' was selected as the Disbursing Agency rather than your former pension bank. Retain your 10-digit Pramaan ID receipt and verify the updated due date inside SPARSH.",
            ],
          },
          {
            h3: "3. Missing Arrears, Wrong Rank, or NOK Discrepancy",
            p: [
              "Download your latest e-PPO and Corrigendum PPO from SPARSH, compare with your Discharge Book, and lodge a documented SPARSH Grievance (or escalate via CPGRAMS if unresolved).",
            ],
          },
        ],
      },
    ],
    documents: [
      {
        name: "12-Digit SPARSH e-PPO & Legacy PPO",
        note: "Used for SPARSH status checks, Jeevan Pramaan DLC, and family pension claims.",
        source: "official",
      },
      {
        name: "Discharge Book & Part II Orders",
        note: "Authoritative Record Office proof of service and family endorsements.",
        source: "official",
      },
      {
        name: "Aadhaar, PAN & Pension Bank Passbook",
        note: "Must match service records in spelling and date of birth.",
        source: "official",
      },
      {
        name: "Printout of Interactive Document Checklist",
        note: "Generate a tailored PDF checklist on our Document Checklist tool before visiting an office.",
        source: "helpline",
      },
    ],
    steps: [
      {
        step: "01",
        title: "Audit Character-by-Character Spelling",
        desc: "Place your PPO, Discharge Book, Aadhaar, and PAN side-by-side to spot abbreviated initials or DOB mismatches.",
      },
      {
        step: "02",
        title: "Verify SPARSH Profile & PDV",
        desc: "Log in directly on sparsh.defencepension.gov.in and confirm your bank IFSC, mobile number, and NOK particulars.",
      },
      {
        step: "03",
        title: "Download Key Annual Statements",
        desc: "Save copies of your latest e-PPO, Form 16, and Jeevan Pramaan Pramaan ID acknowledgement in a family folder.",
      },
    ],
    sources: [
      { label: "SPARSH Defence Pension Portal", url: "https://sparsh.defencepension.gov.in/", note: "Official MoD pension portal" },
      { label: "PCDA (Pensions) Prayagraj", url: "https://pcdapension.nic.in/", note: "Official OROP tables & circulars" },
      { label: "Jeevan Pramaan Portal", url: "https://jeevanpramaan.gov.in/", note: "Digital Life Certificate guidance" },
    ],
    faqs: [
      {
        q: "Where can I generate a printable checklist for my specific defence service?",
        a: "Use the ESM Network Document Checklist Builder (/document-checklist) to select SPARSH, Life Certificate, Family Pension, NOK Correction, or ECHS and download a clean PDF.",
      },
      {
        q: "Does ESM Network store my PPO or Aadhaar copies?",
        a: "No. Keep original PPO, Aadhaar, and banking documents secure and only upload credentials on official government portals.",
      },
    ],
  },
];

export const getArticle = (slug: string) => articles.find((a) => a.slug === slug);
