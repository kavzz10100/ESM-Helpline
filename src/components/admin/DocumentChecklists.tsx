"use client";

import { useState } from "react";
import Link from "next/link";
import {
  FileCheck2,
  ExternalLink,
  Shield,
  AlertTriangle,
  ChevronRight,
  BookOpen,
  CheckCircle,
} from "lucide-react";

interface ServiceDocGuide {
  slug: string;
  title: string;
  officialAuthority: string;
  officialPortal: string;
  portalUrl: string;
  expectedTurnaround: string;
  requiredDocuments: string[];
  officerProtocol: string[];
}

const serviceDocGuides: ServiceDocGuide[] = [
  {
    slug: "life-certificate",
    title: "1. Annual Identification / Life Certificate (SPARSH DLC)",
    officialAuthority: "Principal Controller of Defence Accounts (Pensions), Prayagraj & SPARSH",
    officialPortal: "SPARSH Portal & Jeevan Pramaan",
    portalUrl: "https://sparsh.defencepension.gov.in/",
    expectedTurnaround: "Instant confirmation; 24-48 hrs for SPARSH portal sync",
    requiredDocuments: [
      "Original PPO Number or SPARSH 12-digit PPO Number",
      "Pensioner Aadhaar Card (linked with bank account)",
      "Bank Account Number & IFSC code where pension is credited",
      "Active Mobile number registered with Aadhaar (for OTP)",
      "Aadhaar Face RD app / Iris scanner for biometric authentication",
    ],
    officerProtocol: [
      "Verify if veteran has migrated from legacy bank disbursement to SPARSH.",
      "If Face RD fails with biometric mismatch, check if pensioner has updated biometrics at Aadhaar Enrolment Centre in the past 10 years.",
      "Confirm SPARSH Disbursing Agency details before submission to prevent mismatched Pramaan ID generation.",
      "Check portal 'Track Identification Status' after 48 hours to confirm validity till Nov of next calendar year.",
    ],
  },
  {
    slug: "death-report",
    title: "2. Defence Pensioner Death Intimation & PPO Stoppage",
    officialAuthority: "CPPC (Centralised Pension Processing Centre) & SPARSH Record Office",
    officialPortal: "SPARSH Portal - Intimate Death Service",
    portalUrl: "https://sparsh.defencepension.gov.in/",
    expectedTurnaround: "Immediate pension stoppage; avoids excess pension recovery notices",
    requiredDocuments: [
      "Official Death Certificate issued by Municipal Corporation / Registrar of Births & Deaths",
      "Original Pension Payment Order (PPO / e-PPO / Corrigendum PPO)",
      "Discharge Book / Service Book copy with surviving spouse / NOK endorsement",
      "Bank Passbook / statement of single/joint pension account showing account details",
      "Aadhaar & PAN card copy of the surviving spouse / reporting Next-of-Kin",
    ],
    officerProtocol: [
      "URGENT: Advise NOK to notify the home bank branch in writing immediately with a copy of the death certificate to prevent excess credit.",
      "Excess pension credited after death must be refunded to avoid audit recovery from future family pension arrears.",
      "Obtain an official receipt/acknowledgement from the bank manager for the death intimation.",
      "Proceed immediately to initiate Form 14 for Family Pension endorsement.",
    ],
  },
  {
    slug: "initiate-family-pension",
    title: "3. Family Pension Initiation & SPARSH Claim Filing",
    officialAuthority: "PCDA (P) Prayagraj / Record Office (Army / Navy / Air Force)",
    officialPortal: "SPARSH PCDA Portal",
    portalUrl: "https://pcdapension.nic.in/",
    expectedTurnaround: "30 to 60 working days from date of verified Form 14 submission",
    requiredDocuments: [
      "Death Certificate of the deceased defence pensioner (original / notarised copy)",
      "Form 14 duly completed & signed by surviving spouse with two witness attestations",
      "Joint Bank Account passbook or individual account opened in spouse's name with SBI/PNB/Canara",
      "Joint Photograph of deceased pensioner & spouse (certified by Gazetted Officer / Record Office)",
      "Discharge Book with Joint Notification / endorsement sheet",
      "Original PPO and Latest Pension Slip",
      "Age proof of spouse (Aadhaar / Matriculation / Voter ID)",
    ],
    officerProtocol: [
      "Verify whether the original PPO had Joint Notification for Family Pension. If yes, bank or SPARSH can initiate smoothly without fresh Record Office sanction.",
      "If name of spouse in Aadhaar differs from Discharge Book, prepare an affidavit before filing Form 14 to avoid PCDA rejection.",
      "Track submission on SPARSH under 'Track Status' using the token number generated.",
    ],
  },
  {
    slug: "name-dob-correction-nok",
    title: "4. NOK Name / Date of Birth Correction in Service Records & PPO",
    officialAuthority: "Respective Branch Record Office (e.g. ASC, AMC, Artillery, Signals, EME)",
    officialPortal: "DESW & Service Record Offices",
    portalUrl: "https://www.desw.gov.in/",
    expectedTurnaround: "60 to 90 days for Part II Order promulgation & Corrigendum PPO",
    requiredDocuments: [
      "Ex-Serviceman Discharge Book (Original sheet showing Next-of-Kin column)",
      "Class 10 / Matriculation certificate or Birth Certificate of spouse / children",
      "Aadhaar Card, PAN Card, and Voter Identity Card of NOK",
      "First Class Judicial Magistrate Affidavit in prescribed format declaring identity",
      "Two leading newspaper publications (one English, one local vernacular) announcing name correction",
      "Joint photographs signed by the veteran and spouse",
    ],
    officerProtocol: [
      "Check whether name discrepancy is minor (spelling/initial) or major (complete name change).",
      "Minor spelling mistakes require only an affidavit and school certificate.",
      "Submit through the local Zila Sainik Welfare Office (ZSWO) or directly to the Officer-in-Charge, Records via registered post.",
      "Ensure Part II Order is published by Record Office before applying for Corrigendum PPO to PCDA.",
    ],
  },
  {
    slug: "echs-card",
    title: "5. New 64KB Smart Card Application for ECHS Medical Benefits",
    officialAuthority: "Central Organisation ECHS (Ex-Servicemen Contributory Health Scheme), New Delhi",
    officialPortal: "ECHS Online Smart Card Portal",
    portalUrl: "https://echs.sourceinfosys.com/",
    expectedTurnaround: "30 to 45 working days; temporary slip issued online immediately upon verification",
    requiredDocuments: [
      "Discharge Book / Service Certificate of Ex-Serviceman",
      "Original Retirement PPO / SPARSH Pensioner PPO Copy",
      "Military Receivable Order (MRO) challan / online payment receipt for 64KB card fee",
      "Individual Aadhaar cards for Ex-Serviceman, spouse, and eligible dependents",
      "Individual passport size photographs (white background) & digital signatures",
      "Income Certificate for dependent parents / disabled children",
    ],
    officerProtocol: [
      "Verify dependent eligibility: sons eligible up to age 26 or marriage/employment; daughters eligible until marriage.",
      "Check whether veteran has 16KB/32KB legacy card needing replacement with 64KB chip card.",
      "Once online application is approved by Station HQ, advise veteran to print the 'Temporary Slip' for immediate polyclinic & empanelled hospital treatment.",
    ],
  },
];

export function DocumentChecklists() {
  const [selectedSlug, setSelectedSlug] = useState<string>("life-certificate");
  const activeGuide = serviceDocGuides.find((g) => g.slug === selectedSlug) || serviceDocGuides[0];

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="p-4 rounded-xl bg-stone-900 border border-stone-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-base font-serif font-bold text-white flex items-center gap-2">
            <BookOpen className="h-4 w-4 text-brass-400" />
            <span>Service Document Verification & Compliance Manual</span>
          </h2>
          <p className="text-xs text-stone-300">
            Standard operating procedures and required documentation for SPARSH, PCDA, and ECHS casework.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-[11px] uppercase font-bold text-stone-400">Select Service:</span>
          <select
            value={selectedSlug}
            onChange={(e) => setSelectedSlug(e.target.value)}
            className="rounded-lg border border-stone-700 bg-stone-800 py-1.5 px-3 text-xs text-stone-100 focus:border-brass-500 focus:outline-none"
          >
            {serviceDocGuides.map((g) => (
              <option key={g.slug} value={g.slug}>
                {g.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Guide Content Display */}
      <div className="bg-stone-900 border border-stone-800 rounded-xl p-6 space-y-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 border-b border-stone-800 pb-4">
          <div>
            <h3 className="text-lg font-serif font-bold text-white tracking-wide">
              {activeGuide.title}
            </h3>
            <p className="text-xs text-brass-400 mt-1">
              Sanctioning Authority: <strong className="text-stone-300">{activeGuide.officialAuthority}</strong>
            </p>
          </div>

          <a
            href={activeGuide.portalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="py-1.5 px-3.5 rounded-lg bg-stone-800 hover:bg-stone-700 border border-stone-700 text-stone-200 text-xs font-medium flex items-center gap-1.5 shrink-0 transition-colors"
          >
            <span>Open {activeGuide.officialPortal}</span>
            <ExternalLink className="h-3.5 w-3.5 text-brass-400" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Required Documents */}
          <div className="bg-stone-800/80 border border-stone-700 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-brass-400 flex items-center gap-1.5">
              <FileCheck2 className="h-4 w-4" />
              <span>Mandatory Documentation Checklist</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {activeGuide.requiredDocuments.map((doc, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-stone-200">
                  <CheckCircle className="h-4 w-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{doc}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Welfare Officer Protocols */}
          <div className="bg-stone-800/80 border border-stone-700 rounded-xl p-5 space-y-3">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-brass-400 flex items-center gap-1.5">
              <Shield className="h-4 w-4" />
              <span>Helpline Coordinator Protocols</span>
            </h4>
            <ul className="space-y-2 text-xs">
              {activeGuide.officerProtocol.map((proto, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-stone-200">
                  <ChevronRight className="h-4 w-4 text-brass-400 shrink-0 mt-0.5" />
                  <span>{proto}</span>
                </li>
              ))}
            </ul>

            <div className="mt-4 pt-3 border-t border-stone-700/60 text-xs text-stone-400">
              Expected Turnaround Time:{" "}
              <strong className="text-stone-200">{activeGuide.expectedTurnaround}</strong>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
