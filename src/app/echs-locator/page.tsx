import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import PageFAQs from "@/components/PageFAQs";
import { EchsLocator } from "@/components/echs/EchsLocator";
import { getAllEchsFacilities } from "@/lib/echsStore";
import { getAllWelfareStates } from "@/lib/welfareStore";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "ECHS Polyclinic & Hospital Locator",
  description:
    "Search published ECHS Polyclinics, Station Headquarters, Regional Centres, and empanelled hospitals by State, District, City, and Facility Type.",
  alternates: { canonical: "/echs-locator" },
  openGraph: {
    type: "website",
    url: "/echs-locator",
    title: "ECHS Polyclinic & Hospital Locator",
    description:
      "Search published ECHS Polyclinics, Station Headquarters, Regional Centres, and empanelled hospitals by State, District, City, and Facility Type.",
    images: [{ url: "/banners/echs-locator.webp", width: 1600, height: 900, alt: "ECHS Polyclinic and Hospital Locator" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "ECHS Polyclinic & Hospital Locator",
    description:
      "Search published ECHS Polyclinics, Station Headquarters, Regional Centres, and empanelled hospitals by State, District, City, and Facility Type.",
    images: ["/banners/echs-locator.webp"],
  },
};

const echsLocatorFaqs = [
  {
    q: "What is the difference between an ECHS Polyclinic and an Empanelled Hospital?",
    a: "An ECHS Polyclinic is a facility in the scheme's care network. An empanelled hospital is listed separately under ECHS empanelment. Check the current official ECHS directory and confirm the facility's status and applicable referral requirements with your Parent Polyclinic.",
  },
  {
    q: "Does every empanelled hospital cover every medical treatment under ECHS?",
    a: "Coverage, empanelment status, and applicable referral or pre-authorisation requirements may vary. Confirm current details with your Parent Polyclinic or the official ECHS directory before planned treatment.",
  },
  {
    q: "What should I do in a life-threatening medical emergency?",
    a: "Emergency care follows separate ECHS rules. Contact the nearest ECHS Polyclinic and consult current official ECHS guidance for applicable notification, referral, and authorization requirements.",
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
      <PageHero
        eyebrow="ECHS Healthcare Network"
        title="ECHS Polyclinic & Empanelled Hospital Locator"
        description="Search officially published ECHS Polyclinics, Station Headquarters, Regional Centres, and empanelled hospital records by State, District, City, and Facility Type."
        image="/banners/echs-locator.webp"
        imageAlt="Doctor consulting respectfully with a senior Indian veteran couple at a modern healthcare clinic"
        imagePosition="65% 24%"
        overlayStrength="medium"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: "ECHS Locator" },
        ]}
      />

      <main className="bg-[#F7F8F2] pb-20 pt-10 sm:pb-24 sm:pt-14">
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
            name: "ECHS Polyclinic & Empanelled Hospital Locator | ESM Network",
            description:
                    "Search published ECHS Polyclinic, Regional Centre, and empanelled hospital records by location.",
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
