import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageFAQs from "@/components/PageFAQs";
import { WelfareDirectory } from "@/components/welfare/WelfareDirectory";
import { getAllWelfareStates } from "@/lib/welfareStore";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "State-wise Sainik Welfare Directory",
  description:
    "Browse Rajya Sainik Boards, Zila Sainik Welfare Offices, and state schemes across all 28 Indian States and 8 Union Territories with official links.",
  alternates: { canonical: "/welfare" },
  openGraph: {
    type: "website",
    url: "/welfare",
    title: "State-wise Sainik Welfare Directory",
    description:
      "Browse Rajya Sainik Boards, Zila Sainik Welfare Offices, and state schemes across all 28 Indian States and 8 Union Territories with official links.",
    images: [{ url: "/state.webp", width: 1600, height: 900, alt: "State-wise Sainik Welfare Directory" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "State-wise Sainik Welfare Directory",
    description:
      "Browse Rajya Sainik Boards, Zila Sainik Welfare Offices, and state schemes across all 28 Indian States and 8 Union Territories with official links.",
    images: ["/state.webp"],
  },
};

const directoryFaqs = [
  {
    q: "How do state welfare schemes differ from central defence schemes?",
    a: "Central and state welfare programmes are administered by different authorities. Scheme availability, eligibility, benefits, documents, and application steps can change. Use the linked official source for the current rules that apply to your case.",
  },
  {
    q: "Are eligibility criteria and grant amounts the same across states?",
    a: "No single rule or amount is assumed in this directory. State and Union Territory rules are scheme-specific; check the cited government notification or contact the relevant Sainik Welfare Directorate before applying.",
  },
  {
    q: "How do I find district welfare office details?",
    a: "Select a state or Union Territory, then search or select a district. Contact details are shown only when marked as verified; otherwise, use the linked official state portal to confirm the current office and contact information.",
  },
  {
    q: "What does “Information not yet verified” mean?",
    a: "We have not confirmed that record against a current, specific official source. Do not rely on an unverified address, contact, scheme amount, or eligibility detail; follow the linked official portal instead.",
  },
  {
    q: "Does ESM Network charge any fees for welfare guidance?",
    a: "ESM Network's fee arrangements have not been independently confirmed. Ask for clarification before proceeding, and verify any government charges with the relevant official provider.",
  },
];

export default function WelfareDirectoryPage() {
  const states = getAllWelfareStates();

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "State & District Welfare Directory", href: "/welfare" },
  ];

  return (
    <>
      <PageHero
        eyebrow="28 States & 8 Union Territories"
        title="State & District Ex-Servicemen Welfare Directory"
        description="Search welfare resources across all 28 Indian States and 8 Union Territories. Official portals, district records, and scheme details include source and verification notes; unconfirmed information is clearly identified."
        image="/state.webp"
        imageAlt="Map of India, brass compass, and olive welfare register on a desk mat"
        imagePosition="64% 55%"
        overlayStrength="medium"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "State-wise Welfare" }]}
      />

      <main className="bg-[#F7F8F2] pb-20 pt-10 sm:pb-24 sm:pt-14">
        <div className="container-x">
          <WelfareDirectory states={states} />
        </div>

        <div className="container-x mt-16">
          <PageFAQs
            title="Frequently Asked Questions on State Ex-Servicemen Welfare Schemes"
            items={directoryFaqs}
          />
        </div>
      </main>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "State & District Welfare Directory", path: "/welfare" },
          ]),
          webPageLd({
            name: "State & District Ex-Servicemen Welfare Directory | ESM Network",
            description:
              "Explore official Rajya Sainik Board contacts, Zila Sainik Welfare Offices, state welfare grants, education stipends, and horizontal civil job quotas across India.",
            path: "/welfare",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "State & District Welfare Directory", path: "/welfare" },
            ],
          }),
          faqLd(directoryFaqs),
        ]}
      />
    </>
  );
}
