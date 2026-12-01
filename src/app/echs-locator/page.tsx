import type { Metadata } from "next";
import PageBanner from "@/components/PageBanner";
import PageFAQs from "@/components/PageFAQs";
import { EchsLocator } from "@/components/echs/EchsLocator";
import { getAllEchsFacilities } from "@/lib/echsStore";
import { getAllWelfareStates } from "@/lib/welfareStore";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "ECHS Polyclinic & Empanelled Hospital Locator | ESM Helpline",
  description:
    "Locate verified ECHS Polyclinics, Station Headquarters, Regional Centres, and published Empanelled Hospitals by State, District, City, and Facility Type.",
  alternates: { canonical: "/echs-locator" },
  openGraph: {
    type: "website",
    url: "/echs-locator",
    title: "ECHS Polyclinic & Empanelled Hospital Locator | ESM Helpline",
    description:
      "Search verified ECHS Polyclinics and published empanelled hospitals with addresses, contact numbers, published specialty scope, directions, and official sources.",
    images: [{ url: "/ECHS.png", width: 1200, height: 630, alt: "ECHS Polyclinic and Hospital Locator" }],
  },
};

const echsLocatorFaqs = [
  {
    q: "What is the difference between an ECHS Polyclinic and an Empanelled Hospital?",
    a: "An ECHS Polyclinic is a dedicated primary healthcare clinic operated under the Ex-Servicemen Contributory Health Scheme for outpatient consultations (OPD), routine medicines, and issuing referrals. An Empanelled Hospital is a private or trust hospital contracted under a formal MoA to provide secondary or tertiary specialty care—usually requiring a prior Polyclinic referral except in medical emergencies.",
  },
  {
    q: "Does every empanelled hospital cover every medical treatment under ECHS?",
    a: "No. Hospitals are empanelled only for specific approved clinical specialties and package rates governed by their active Memorandum of Agreement (MoA). Always confirm covered specialties and pre-authorisation rules with your Parent Polyclinic or on echs.gov.in before scheduled admission.",
  },
  {
    q: "What should I do in a life-threatening medical emergency?",
    a: "In a genuine emergency, an ECHS beneficiary with a valid 64-KB Smart Card or Temporary Slip can visit an empanelled hospital directly without a prior referral. However, the nearest ECHS Polyclinic must be informed within 48 hours of emergency admission as per ECHS guidelines.",
  },
  {
    q: "Where can I verify facilities for states not yet fully compiled here?",
    a: "Use the official Central Organisation ECHS portal (https://www.echs.gov.in/) under 'Directory of Regional Centres' or 'Empanelled Hospitals', or call the Central ECHS Toll-Free Helpline at 1800-114-115.",
  },
];

export default function EchsLocatorPage() {
  const facilities = getAllEchsFacilities();
  const allStates = getAllWelfareStates().map((s) => ({
    slug: s.slug,
    name: s.name,
  }));

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Services", href: "/services" },
    { name: "ECHS Locator", href: "/echs-locator" },
  ];

  return (
    <>
      <PageBanner
        banner="services"
        title="ECHS Polyclinic & Empanelled Hospital Locator"
        lead="Search officially published ECHS Polyclinics, Station Headquarters, Regional Centres, and empanelled hospital records by State, District, City, and Facility Type."
        crumbs={crumbs}
      />

      <main className="bg-[#FAF8F5] pb-20 pt-10 sm:pb-24 sm:pt-14">
        <div className="container-x">
          <EchsLocator facilities={facilities} allStates={allStates} />
        </div>

        <div className="container-x mt-16">
          <PageFAQs
            title="Frequently Asked Questions About ECHS Polyclinics & Hospitals"
            items={echsLocatorFaqs}
          />
        </div>
      </main>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Services", path: "/services" },
            { name: "ECHS Locator", path: "/echs-locator" },
          ]),
          webPageLd({
            name: "ECHS Polyclinic & Empanelled Hospital Locator | ESM Helpline",
            description:
              "Search verified ECHS Polyclinics, Regional Centres, and published empanelled hospitals across India.",
            path: "/echs-locator",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "Services", path: "/services" },
              { name: "ECHS Locator", path: "/echs-locator" },
            ],
          }),
          faqLd(echsLocatorFaqs),
        ]}
      />
    </>
  );
}
