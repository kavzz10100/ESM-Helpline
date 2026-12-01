import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import PageFAQs from "@/components/PageFAQs";
import { EligibilityChecker } from "@/components/eligibility/EligibilityChecker";
import { getAllWelfareStates } from "@/lib/welfareStore";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Veteran Welfare Eligibility Checker | ESM Helpline",
  description:
    "Answer 5 quick questions to discover potentially relevant Central (KSB, SPARSH, ECHS, DGR) and State Rajya Sainik Board welfare schemes, documents required, and official links.",
  alternates: { canonical: "/eligibility-checker" },
  openGraph: {
    type: "website",
    url: "/eligibility-checker",
    title: "Veteran Welfare Eligibility Checker | ESM Helpline",
    description:
      "Preliminary scheme discovery tool for Indian Ex-Servicemen, Veer Naris, dependents, and military families across all 36 States & UTs.",
    images: [{ url: "/map.png", width: 1983, height: 793, alt: "Veteran Welfare Eligibility Checker" }],
  },
};

const checkerFaqs = [
  {
    q: "Does this Eligibility Checker officially approve or guarantee a welfare grant?",
    a: "No. This is strictly a preliminary informational discovery tool. Final eligibility verification, document scrutiny, and benefit sanction rest solely with the official government authority (such as Kendriya Sainik Board, PCDA (Pensions), Central Organisation ECHS, or your State Rajya Sainik Board / Zila Sainik Welfare Office).",
  },
  {
    q: "Do I need to enter my Aadhaar number, PPO number, or bank details here?",
    a: "No. This tool works completely without sensitive personal identifiers, banking details, OTPs, or login credentials. It uses only your applicant category, service branch, state/district, pension status, and support requirement.",
  },
  {
    q: "Where do the scheme rules and grant figures come from?",
    a: "All scheme rules, document requirements, and procedures come exclusively from published Ministry of Defence portals (ksb.gov.in, desw.gov.in, sparsh.defencepension.gov.in, echs.gov.in, dgrindia.gov.in) and official State Directorate of Sainik Welfare notifications. Unconfirmed state figures are clearly labeled instead of invented.",
  },
  {
    q: "What if I am unsure about my pension or SPARSH status?",
    a: "Choose 'Not sure' in Step 4. The checker will surface both pension-linked options (with guidance on how to confirm your PPO status) and non-pensioner assistance paths, plus connect you with ESM Helpline volunteers if you need help verifying your records.",
  },
];

export default function EligibilityCheckerPage() {
  const states = getAllWelfareStates();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Welfare Directory", href: "/welfare" },
    { name: "Eligibility Checker", href: "/eligibility-checker" },
  ];

  return (
    <>
      <PageBanner
        banner="state"
        title="Veteran Welfare Eligibility Checker"
        lead="Discover potentially relevant Central and State Ex-Servicemen welfare schemes, required document checklists, and official application links in five simple steps."
        crumbs={crumbs}
      />

      <main className="bg-[#FAF8F5] pb-20 pt-10 sm:pb-24 sm:pt-14">
        <div className="container-x max-w-5xl">
          <EligibilityChecker states={states} />
        </div>

        <div className="container-x max-w-5xl mt-16">
          <PageFAQs
            title="Frequently Asked Questions About the Welfare Eligibility Checker"
            items={checkerFaqs}
          />
        </div>
      </main>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Welfare Directory", path: "/welfare" },
            { name: "Eligibility Checker", path: "/eligibility-checker" },
          ]),
          webPageLd({
            name: "Veteran Welfare Eligibility Checker | ESM Helpline",
            description:
              "Preliminary scheme discovery tool for Indian Ex-Servicemen, Veer Naris, dependents, and families across all 36 States & UTs.",
            path: "/eligibility-checker",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "Welfare Directory", path: "/welfare" },
              { name: "Eligibility Checker", path: "/eligibility-checker" },
            ],
          }),
          faqLd(checkerFaqs),
        ]}
      />
    </>
  );
}
