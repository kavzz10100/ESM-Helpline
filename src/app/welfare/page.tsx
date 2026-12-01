import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import PageFAQs from "@/components/PageFAQs";
import { WelfareDirectory } from "@/components/welfare/WelfareDirectory";
import { getAllWelfareStates } from "@/lib/welfareStore";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";

export const metadata: Metadata = {
  title: "State & District Ex-Servicemen Welfare Directory | All 36 States & UTs | ESM Helpline",
  description:
    "Comprehensive directory covering all 28 Indian States and 8 Union Territories. Explore Rajya Sainik Board addresses, verified Zila Sainik Welfare Offices (ZSWOs), state grants, marriage assistance, and public job quotas.",
  alternates: { canonical: "/welfare" },
  openGraph: {
    type: "website",
    url: "/welfare",
    title: "State & District Ex-Servicemen Welfare Directory | All 36 States & UTs",
    description:
      "Explore official Rajya Sainik Board contacts, Zila Sainik Welfare Offices, state welfare grants, education stipends, and horizontal civil job quotas across India.",
    images: [{ url: "/map.png", width: 1983, height: 793, alt: "State-wise Ex-Servicemen Welfare Directory Map" }],
  },
};

const directoryFaqs = [
  {
    q: "How do state welfare schemes differ from central defence schemes?",
    a: "Central schemes (such as SPARSH pension disbursal, ECHS cashless healthcare, and KSB Prime Minister's Scholarship Scheme) apply uniformly nationwide under the Ministry of Defence. In contrast, state schemes are funded and administered individually by state governments and their Rajya Sainik Boards, offering local benefits like daughter marriage grants, WW-II pensions, land concessions, and state civil job reservations.",
  },
  {
    q: "Who is eligible to apply for state-level Ex-Servicemen grants?",
    a: "Eligibility typically requires permanent domicile in that state or union territory, an official Ex-Servicemen Identity Card issued by the jurisdictional Zila Sainik Board, and compliance with the specific scheme's rank, income, or category criteria published in the official state gazette.",
  },
  {
    q: "Are non-pensioner Ex-Servicemen and widows eligible for state financial aid?",
    a: "Yes. Many states (such as Punjab, Haryana, Rajasthan, Tamil Nadu, Himachal Pradesh, and Kerala) provide dedicated monthly financial aid or penury relief specifically to elderly non-pensioners, World War II veterans, and Veer Naris who do not receive military service pensions.",
  },
  {
    q: "How do I find and contact my jurisdictional Zila Sainik Board (ZSB)?",
    a: "Each district has an assigned Zila Sainik Welfare Office headed by a Zila Sainik Welfare Officer (ZSWO). You can locate your office via our directory for verified contact details, addresses, and official administrative links.",
  },
  {
    q: "Does ESM Helpline charge any fees for welfare guidance?",
    a: "No. ESM Helpline is a dedicated veteran welfare support initiative. All guidance regarding state schemes, checklist preparation, and ZSB liaising is provided completely free of charge.",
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
      <PageBanner
        banner="state"
        title="State & District Ex-Servicemen Welfare Directory"
        lead="Explore verified Rajya Sainik Board contacts, jurisdictional Zila Sainik Welfare Offices (ZSWOs), state grants, and defence resettlement support across all 28 Indian States and 8 Union Territories."
        crumbs={crumbs}
      />

      <main className="bg-[#FAF8F5] pb-20 pt-10 sm:pb-24 sm:pt-14">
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
            name: "State & District Ex-Servicemen Welfare Directory | ESM Helpline",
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
