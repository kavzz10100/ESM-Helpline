import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageFAQs from "@/components/PageFAQs";
import { DocumentChecklistGenerator } from "@/components/checklist/DocumentChecklistGenerator";
import { getAllServiceChecklists } from "@/lib/checklistStore";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Document Checklist Generator for Ex-Servicemen | ESM Helpline Polur",
  description:
    "Interactive document checklist generator for Life Certificate, Death Report, Family Pension, NOK Name/DOB Correction, New ECHS Card, and Defence Welfare Grants. Print or download as PDF.",
  alternates: { canonical: "/document-checklist" },
  openGraph: {
    type: "website",
    url: "/document-checklist",
    title: "Document Checklist Generator | ESM Helpline Polur",
    description:
      "Prepare your defence pension, ECHS, and Record Office documents cleanly with mandatory/conditional tags, completion tracker, print view, and PDF export.",
    images: [{ url: "/banners/document-checklist.jpg", width: 1280, height: 720, alt: "ESM Helpline Polur Document Checklist Generator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Document Checklist Generator | ESM Helpline Polur",
    description:
      "Prepare your defence pension, ECHS, and Record Office documents cleanly with mandatory/conditional tags, completion tracker, print view, and PDF export.",
    images: ["/banners/document-checklist.jpg"],
  },
};

type Props = {
  searchParams: Promise<{ service?: string }>;
};

const checklistFaqs = [
  {
    q: "Do I need to upload any scanned documents or personal IDs to this website?",
    a: "No. This is strictly a document preparation checklist generator. Never upload sensitive files here—simply tick off the documents you already have ready, download or print your checklist, and submit documents directly on official government portals (SPARSH, ECHS, Jeevan Pramaan, KSB) or at your local Zila Sainik Welfare Office.",
  },
  {
    q: "Why are some documents marked 'Conditional'?",
    a: "Mandatory documents are required in nearly all standard cases, whereas Conditional documents apply only in specific scenarios—such as physical Life Certificates for elderly pensioners unable to complete biometric authentication, Form 14 when spouse details are missing from older PPOs, or FIRs for lost ECHS card replacement.",
  },
  {
    q: "Can document requirements differ depending on my Record Office or bank?",
    a: "Yes. Exact affidavit wording, newspaper publication requirements, or supporting annexures can vary based on individual service history, Army/Navy/Air Force Record Office SOPs, or State Rajya Sainik Board rules. Always confirm with the applicable official authority.",
  },
  {
    q: "Does the PDF download work without internet or printing setup?",
    a: "Yes. Clicking 'Download PDF' instantly generates a clean multi-page PDF file containing your selected service checklist, ticked availability marks, instructions, official source citations, and disclaimer.",
  },
];

export default async function DocumentChecklistPage({ searchParams }: Props) {
  const { service } = await searchParams;
  const checklists = getAllServiceChecklists();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "Document Checklist Generator", href: "/document-checklist" },
  ];

  return (
    <>
      <div className="no-print">
        <PageHero
          eyebrow="Printable & PDF Tool"
          title="Dynamic Document Checklist Generator"
          description="Select your defence welfare service, track which documents are ready, verify mandatory vs. conditional rules, and print or download your customized PDF checklist."
          image="/banners/document-checklist.jpg"
          imageAlt="Service discharge book, organized checklist folder, and reading glasses on a wooden desk"
          imagePosition="60% 50%"
          overlayStrength="strong"
          breadcrumbs={[
            { label: "Home", href: "/" },
            { label: "Services", href: "/services" },
            { label: "Document Checklist" },
          ]}
        />
      </div>

      <main className="bg-[#FAF9F6] pb-20 pt-10 sm:pb-24 sm:pt-14">
        <div className="container-x">
          <DocumentChecklistGenerator
            checklists={checklists}
            initialService={service}
          />
        </div>

        <div className="no-print container-x mt-16">
          <PageFAQs
            title="Frequently Asked Questions on Defence Document Checklists"
            items={checklistFaqs}
          />
        </div>
      </main>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "Document Checklist Generator", path: "/document-checklist" },
          ]),
          webPageLd({
            name: "Dynamic Document Checklist Generator | ESM Helpline Polur",
            description:
              "Interactive document checklist generator for Life Certificate, Death Report, Family Pension, NOK Correction, New ECHS Card, and Welfare Assistance.",
            path: "/document-checklist",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: "Document Checklist Generator", path: "/document-checklist" },
            ],
          }),
          faqLd(checklistFaqs),
        ]}
      />
    </>
  );
}
