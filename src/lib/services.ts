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
  icon: "badge" | "file" | "users" | "pen" | "heart";
  category: "Pension" | "Family & records" | "Health";
  summary: string;
  /** Header/card photo path in /public */
  image: string;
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
    slug: "life-certificate",
    image: "/LIFE_CERTIFICATE.jpeg",
    title: "Life Certificate Assistance",
    shortTitle: "Life Certificate",
    icon: "badge",
    category: "Pension",
    summary:
      "Complete your annual life certificate (Jeevan Pramaan / Digital Life Certificate) accurately on SPARSH or bank portals so your defence pension continues without interruption.",
    metaTitle: "Life Certificate for Defence Pensioners: SPARSH & DLC Guide",
    metaDescription:
      "Step-by-step guidance on submitting Jeevan Pramaan digital life certificate (DLC) and SPARSH annual identification for Indian Armed Forces pensioners and Veer Naris.",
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
        text: "Log in to your SPARSH portal account after 48 to 72 hours to verify that your 'Next Identification Due Date' has been updated by 12 months.",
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
          "SPARSH periodically synchronizes with the National Jeevan Pramaan server in batch cycles, which can take 48 to 96 hours.",
        solution:
          "Keep your Pramaan ID receipt safe. If identification is not updated after 5 working days, lodge a grievance on SPARSH with your Pramaan ID.",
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
        a: "Log in to your SPARSH profile at sparsh.defencepension.gov.in, navigate to 'Identification', and verify that the 'Next Due Date' reflects the next calendar year. This update typically appears within 2 to 4 working days of DLC submission.",
      },
      {
        q: "Does ESM Helpline charge any fee for life certificate assistance?",
        a: "No. ESM Helpline provides 100% free guidance. We do not charge fees, take payments, or ask for private banking credentials or OTPs. All government services are free or charged only as per official CSC rates.",
      },
    ],
    related: ["initiate-family-pension", "echs-card", "death-report"],
  },
  {
    slug: "death-report",
    image: "/DEATH_REPORT.jpg",
    title: "Death Report Assistance",
    shortTitle: "Death Report",
    icon: "file",
    category: "Family & records",
    summary:
      "Timely and respectful guidance for families to intimate a defence pensioner's demise on SPARSH and Record Offices, halting overpayments and paving the way for family pension.",
    metaTitle: "Report Death of Defence Pensioner: SPARSH Guide & Steps",
    metaDescription:
      "Guide for Next of Kin to report the demise of an Indian Army, Navy, or Air Force pensioner on SPARSH without login, avoiding pension recovery and initiating family pension.",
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
          "Notify the bank and submit death intimation on SPARSH within 7 to 10 days of demise to freeze excess pension credits.",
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
        q: "How does ESM Helpline support bereaved families?",
        a: "Our volunteers provide respectful, clear, step-by-step guidance on organizing documents, submitting the online death report on SPARSH, contacting the Record Office, and preparing for the family pension claim.",
      },
    ],
    related: ["initiate-family-pension", "name-dob-correction-nok", "echs-card"],
  },
  {
    slug: "initiate-family-pension",
    image: "/FAMILY_PENSION.jpg",
    title: "Initiate Family Pension",
    shortTitle: "Family Pension",
    icon: "users",
    category: "Pension",
    summary:
      "Comprehensive, empathetic guidance for Veer Naris and eligible dependents to claim defence family pension under SPARSH and PCDA regulations smoothly.",
    metaTitle: "Defence Family Pension Guide: SPARSH Application & Steps",
    metaDescription:
      "Complete guide for widows and dependents of Indian Armed Forces veterans on applying for defence family pension on SPARSH, eligibility, documents, and first identification.",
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
      "Navigating single bank account requirements, joint endorsement verifications, and first digital identification can be daunting for elderly widows and grieving families. ESM Helpline assists beneficiaries in assembling clean, compliant document sets.",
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
        a: "If the spouse was already endorsed in the original PPO, SPARSH can sanction family pension in 3 to 6 weeks. If non-endorsed, Record Office verification and Part II order publication may take 2 to 4 months.",
      },
      {
        q: "Does the family pensioner also get ECHS healthcare cards?",
        a: "Yes. Family pensioners and eligible dependents are fully entitled to ECHS benefits. Once the Family PPO is issued, the family pensioner should update their 64KB smart card category at the Station HQ.",
      },
      {
        q: "Does ESM Helpline process or approve the pension?",
        a: "No. ESM Helpline is an independent volunteer initiative. We guide families on organizing correct documentation and submitting through official channels. Sanction and payments are made solely by PCDA and Record Offices.",
      },
    ],
    related: ["death-report", "name-dob-correction-nok", "echs-card"],
  },
  {
    slug: "name-dob-correction-nok",
    image: "/NAME_DATE.jpg",
    title: "NOK Name / DOB Correction",
    shortTitle: "NOK Name / DOB Correction",
    icon: "pen",
    category: "Family & records",
    summary:
      "Guidance for ex-servicemen to rectify spelling mistakes, expanded initials, and date-of-birth discrepancies of Next of Kin across service records, PPOs, and SPARSH.",
    metaTitle: "NOK Name & Date of Birth Correction in Defence Records",
    metaDescription:
      "Learn how to correct Next of Kin (spouse/children) name and DOB errors in military service records, PPO, and SPARSH, securing a Corrigendum PPO without delay.",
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
        a: "From document submission to Record Office Part II order publication and Corrigendum PPO generation by PCDA, the process typically takes between 2 and 5 months depending on the completeness of documents.",
      },
      {
        q: "How can ESM Helpline assist me with my NOK correction?",
        a: "We audit your paperwork, draft compliant affidavit templates, identify the correct Record Office channels, and explain follow-up procedures — entirely free of charge.",
      },
    ],
    related: ["initiate-family-pension", "echs-card", "death-report"],
  },
  {
    slug: "echs-card",
    image: "/ECHS.png",
    title: "New ECHS Card Application Assistance",
    shortTitle: "New ECHS Card",
    icon: "heart",
    category: "Health",
    summary:
      "Comprehensive guidance for ex-servicemen, Veer Naris, and eligible dependents to apply online for the 64KB ECHS Smart Card for cashless medical care.",
    metaTitle: "New ECHS 64KB Smart Card Application: Eligibility & Steps",
    metaDescription:
      "Step-by-step guidance on applying for the 64KB ECHS Smart Card online, document checklists, beneficiary eligibility, temporary slip, and polyclinic benefits.",
    keywords: [
      "new ECHS card apply",
      "64KB ECHS smart card application",
      "ECHS eligibility defence",
      "ex-servicemen healthcare card",
      "ECHS online temporary slip",
    ],
    introduction: [
      "The Ex-Servicemen Contributory Health Scheme (ECHS) is a flagship welfare program of the Ministry of Defence that provides comprehensive, cashless healthcare to retired Armed Forces personnel and their eligible dependents through a nationwide network of service polyclinics, military hospitals, and empanelled private hospitals.",
      "To access outpatient treatment, cashless specialist consultations, diagnostic tests, and hospitalization, eligible beneficiaries must possess a valid 64KB ECHS Smart Card embedded with biometric authentication and verified family details.",
      "Applying for a fresh 64KB smart card or upgrading from older legacy cards (16KB/32KB) requires navigating the official online portal, formatting digital photographs and signatures, uploading service documents, and remitting applicable contribution fees. ESM Helpline guides veterans through every stage.",
    ],
    overview: [
      "Fresh applications are submitted exclusively online through the authorized ECHS portal (echs.sourceinfosys.com).",
      "While the physical 64KB smart card is printed and dispatched to your chosen Station Headquarters, an online Temporary Slip can be downloaded immediately upon initial verification to access urgent medical care.",
    ],
    whoFor: [
      "Ex-servicemen drawing pension from defence estimates (Army, Navy, Air Force, Coast Guard)",
      "Veer Naris and family pensioners receiving ordinary or special family pension",
      "Legally married spouses, dependent sons (up to 25 years or employment), and unmarried/widowed daughters",
      "Wholly dependent parents whose combined monthly income does not exceed the prescribed ceiling",
      "Permanently disabled children entitled to life-long medical cover",
    ],
    whenRequired: [
      "New Enrolment: Immediately upon retirement from Armed Forces or release with pension.",
      "Card Upgrade / Renewal: Migrating from older legacy 16KB or 32KB smart cards to the mandatory 64KB card.",
      "Card Replacement: In case of loss, theft, chip damage, or wear-and-tear of an active 64KB card.",
      "Card Data Correction: When updating dependent status, name spelling, DOB, or changing category to Veer Nari.",
    ],
    eligibility: [
      "You are a defence pensioner drawing service, disability, or family pension. Ex-servicemen discharged without pension are not eligible under statutory rules.",
      "There is no age ceiling or restriction based on pre-existing medical conditions when joining.",
      "You cannot hold concurrent membership in any other Government or PSU medical scheme (e.g. CGHS, Railways, CSMA); any existing scheme must be formally surrendered.",
      "War widows, battle casualties, and gallantry award recipients are entitled to ECHS membership with 100% exemption from contribution fees.",
    ],
    documents: [
      {
        name: "Pension Payment Order (PPO) / e-PPO Copy",
        note: "Crucial proof of defence pensioner status showing qualifying service and rank.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Discharge Book (Sena Seva Pustika) / Service Extract",
        note: "Must include all pages showing service particulars, exemplary character, and endorsed family composition.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Ex-Servicemen Identity Card (ESM I-Card)",
        note: "Issued by the concerned Zila Sainik Board (ZSB) / Rajya Sainik Board.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Aadhaar Card & PAN Card for Pensioner and All Dependents",
        note: "Required for digital KYC and identity verification during online application.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Passport-Size Digital Photographs (White Background)",
        note: "Clear, recent colour photographs of the veteran and each dependent (JPEG format, under 500KB).",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Digital Signature / Thumb Impression",
        note: "Scanned signatures or thumb prints on white paper for the pensioner and adult beneficiaries.",
        category: "authority",
        requirement: "mandatory",
        source: "official",
      },
      {
        name: "Blood Group Certificate / Medical Report for Each Member",
        note: "Conditional: Required to encode blood group data onto the 64KB smart card chip.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Disability Medical Certificate (if Applicable)",
        note: "Conditional: Mandatory for dependent children with permanent physical/mental disability claiming lifelong ECHS.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Police FIR / Loss Report & Lost Card Affidavit",
        note: "Conditional: Required specifically for Card Replacement cases due to loss or theft.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Old 16KB / 32KB Smart Card Surrender Proof",
        note: "Conditional: Required for Card Renewal / Upgrade cases transitioning to the 64KB system.",
        category: "additional",
        requirement: "conditional",
        source: "official",
      },
      {
        name: "Preferred Parent ECHS Polyclinic Name & Location",
        note: "Helps helpline volunteers guide you on selecting the most convenient polyclinic and referral network.",
        category: "helpline",
        requirement: "conditional",
        source: "helpline",
      },
    ],
    steps: [
      {
        title: "1. Confirm Scheme Eligibility & Gather Credentials",
        text: "Ensure you draw a qualifying defence pension and surrender any non-military government health schemes. Assemble PPO, discharge book, and identity cards.",
      },
      {
        title: "2. Register on the Official ECHS Portal",
        text: "Visit echs.sourceinfosys.com. Register with your mobile number, select applicant category (Ex-Serviceman / Family Pensioner), and verify mobile OTP.",
      },
      {
        title: "3. Complete Online Application & Add Beneficiaries",
        text: "Input service particulars, PPO number, and permanent address. Add individual profiles for your spouse and eligible dependent children/parents.",
      },
      {
        title: "4. Upload Documents, Photos & Signatures",
        text: "Upload scanned copies of PPO, discharge book, Aadhaar cards, passport photos, signatures, and blood group reports in prescribed file sizes.",
      },
      {
        title: "5. Remit One-Time Contribution (If Applicable)",
        text: "Pay the prescribed one-time contribution fee online based on your retirement rank/pension band. War widows and gallantry winners receive 100% fee exemption.",
      },
      {
        title: "6. Download Temporary Slip & Collect 64KB Smart Card",
        text: "Download the online temporary slip to begin medical treatment immediately. When notified by SMS, collect your printed 64KB card in person from your chosen Station HQ.",
      },
    ],
    commonProblems: [
      {
        issue: "Upload Failures Due to Non-Compliant Photo/File Sizes",
        explanation:
          "The ECHS portal strictly restricts document uploads to specific JPEG/PDF limits. Files exceeding 500KB or unclear scans cause repeated rejection.",
        solution:
          "Compress photographs and scanned documents using standard image utilities before uploading, ensuring white backgrounds for photographs.",
      },
      {
        issue: "Dependant Name Mismatch with PPO Records",
        explanation:
          "If a dependent's Aadhaar spelling does not match the family composition endorsed in the discharge book/PPO, the portal rejects the profile.",
        solution:
          "Ensure civil identity documents align with military service records before initiating the application, or apply for Record Office endorsement first.",
      },
      {
        issue: "Delay in Collecting Physical Card from Station HQ",
        explanation:
          "Cards are dispatched to Station Headquarters. Pensioners often miss SMS intimations and their cards remain uncollected at depot branches.",
        solution:
          "Track card production status regularly on the ECHS portal using your login, and visit the Station HQ once the status indicates 'Card Received'.",
      },
      {
        issue: "Emergency Treatment Without Physical Smart Card",
        explanation:
          "Pensioners awaiting card delivery mistakenly believe they cannot access polyclinic or empanelled hospital treatment.",
        solution:
          "Download and print the official Temporary Slip from the portal. When countersigned by the OIC Polyclinic, it provides full treatment cover.",
      },
    ],
    helplineHelp: [
      "Review your document readiness and confirm eligible family members before starting.",
      "Assist with photo/signature compression and document formatting to meet portal specifications.",
      "Walk you through the online application screens on echs.sourceinfosys.com line by line.",
      "Guide you on downloading and utilizing the Temporary Slip for immediate cashless healthcare.",
    ],
    officialLinks: [
      {
        label: "Official ECHS Smart Card Portal",
        url: "https://echs.sourceinfosys.com/",
        note: "Official portal for fresh 64KB card application, tracking status, and temporary slip download",
      },
      {
        label: "Central Organisation ECHS Website",
        url: "https://echs.gov.in/",
        note: "List of empanelled hospitals, polyclinics, grievance portals, and policy circulars",
      },
      {
        label: "Department of Ex-Servicemen Welfare (DESW)",
        url: "https://desw.gov.in/",
        note: "Ministry of Defence welfare policies, contribution slabs, and statutory notifications",
      },
    ],
    faqs: [
      {
        q: "Who is eligible to apply for the 64KB ECHS Smart Card?",
        a: "All ex-servicemen drawing pension or disability pension from defence estimates, along with their legally recognized spouses, dependent children (sons up to 25/employed, unmarried/widowed daughters), wholly dependent parents, and Veer Naris are eligible.",
      },
      {
        q: "Can ex-servicemen who retired without pension join ECHS?",
        a: "Under statutory Ministry of Defence regulations, ECHS is strictly an entitlement for defence pensioners. Non-pensioner ex-servicemen are currently not eligible for ECHS membership.",
      },
      {
        q: "What is the contribution fee for obtaining a new ECHS card?",
        a: "The one-time contribution fee is determined by rank and retirement year as prescribed by the Ministry of Defence. War widows, battle casualties, and gallantry award winners are 100% exempt from paying contribution fees.",
      },
      {
        q: "How can I get medical treatment while waiting for the physical smart card?",
        a: "You can download the official 'Temporary Slip' directly from the ECHS application portal once your application is verified. When countersigned by the Officer-in-Charge (OIC) of your parent polyclinic, it provides full cashless treatment privileges.",
      },
      {
        q: "Are married daughters eligible for ECHS medical cover?",
        a: "No. Under ECHS rules, daughters cease to be eligible upon marriage. However, widowed or divorced daughters who are wholly dependent on the pensioner and meet prescribed income criteria can be included.",
      },
      {
        q: "Can dependent parents be included in the veteran's ECHS card?",
        a: "Yes. Dependent father and mother can be included provided their combined monthly income from all sources does not exceed the prescribed limit (currently ₹9,000 + DA per month) and they reside with the pensioner.",
      },
      {
        q: "What is the validity of the 64KB ECHS Smart Card?",
        a: "The primary 64KB smart card for the pensioner and spouse is valid for life. Dependent children's cards are valid up to age 25 or until marriage/employment, and are renewed based on annual eligibility declarations.",
      },
      {
        q: "Does ESM Helpline charge any fees for helping with ECHS applications?",
        a: "No. ESM Helpline provides 100% free welfare guidance. We assist veterans in understanding procedures and formatting files without charging any service fee.",
      },
    ],
    related: ["life-certificate", "initiate-family-pension", "death-report"],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
