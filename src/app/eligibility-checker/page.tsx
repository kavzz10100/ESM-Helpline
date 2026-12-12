import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageFAQs from "@/components/PageFAQs";
import { EligibilityChecker } from "@/components/eligibility/EligibilityChecker";
import { getAllWelfareStates } from "@/lib/welfareStore";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "Veteran Welfare Eligibility Checker | ESM Helpline Polur",
  description:
    "Answer 5 quick questions to discover potentially relevant Central (KSB, SPARSH, ECHS, DGR) and State Rajya Sainik Board welfare schemes, documents required, and official links.",
  alternates: { canonical: "/eligibility-checker" },
  openGraph: {
    type: "website",
    url: "/eligibility-checker",
    title: "Veteran Welfare Eligibility Checker | ESM Helpline Polur",
    description:
      "Preliminary scheme discovery tool for Indian Ex-Servicemen, Veer Naris, dependents, and military families across all 36 States & UTs.",
    images: [{ url: "/banners/eligibility-checker.jpg", width: 1280, height: 720, alt: "Veteran Welfare Eligibility Checker" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Veteran Welfare Eligibility Checker | ESM Helpline Polur",
    description:
      "Preliminary scheme discovery tool for Indian Ex-Servicemen, Veer Naris, dependents, and military families across all 36 States & UTs.",
    images: ["/banners/eligibility-checker.jpg"],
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
    a: "Choose 'Not sure' in Step 4. The checker will surface options marked for verification. Confirm your PPO status and all eligibility details with the relevant official authority; you can also submit a request to ESM Helpline Polur, though response times are not guaranteed.",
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
      <PageHero
        eyebrow="5-Step Scheme Discovery"
        title="Veteran Welfare Eligibility Checker"
        description="Discover potentially relevant Central and State Ex-Servicemen welfare schemes, required document checklists, and official application links in five simple steps."
        image="/banners/eligibility-checker.jpg"
        imageAlt="Indian Armed Forces veteran and spouse reviewing welfare scheme guides and tablet together"
        imagePosition="62% 24%"
        overlayStrength="medium"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Welfare Directory", href: "/welfare" },
          { label: "Eligibility Checker" },
        ]}
      />

      <main className="bg-[#F7F8F2] pb-20 pt-10 sm:pb-24 sm:pt-14">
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
            name: "Veteran Welfare Eligibility Checker | ESM Helpline Polur",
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
