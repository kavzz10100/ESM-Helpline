import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import PageFAQs from "@/components/PageFAQs";
import { StateDetailView } from "@/components/welfare/StateDetailView";
import { getAllWelfareStates, getStateWelfare } from "@/lib/welfareStore";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";

type Props = {
  params: Promise<{ state: string }>;
  searchParams: Promise<{ district?: string }>;
};

export async function generateStaticParams() {
  const states = getAllWelfareStates();
  const slugs = states.map((s) => ({ state: s.slug }));
  // Add andaman-and-nicobar alias for route compatibility
  slugs.push({ state: "andaman-and-nicobar" });
  return slugs;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params;
  const state = getStateWelfare(slug);
  if (!state) {
    return { title: "State Welfare Directory | ESM Helpline" };
  }

  const title = `Ex-Servicemen Welfare Resources in ${state.name} | ESM Helpline`;
  const description = `Official state welfare portal, scheme references, and district office records for ${state.name}, with verification status and source links.`;

  return {
    title,
    description,
    alternates: { canonical: `/welfare/${state.slug}` },
    openGraph: {
      type: "article",
      url: `/welfare/${state.slug}`,
      title,
      description,
      images: [{ url: "/map.png", width: 1983, height: 793, alt: `Welfare Schemes in ${state.name}` }],
    },
  };
}

export default async function StateWelfarePage({ params, searchParams }: Props) {
  const { state: slug } = await params;
  const { district } = await searchParams;

  const state = getStateWelfare(slug);
  if (!state) {
    notFound();
  }

  const allStates = getAllWelfareStates().map((s) => ({
    slug: s.slug,
    name: s.name,
  }));

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "State Welfare Directory", href: "/welfare" },
    { name: state.name, href: `/welfare/${state.slug}` },
  ];

  const stateFaqs = [
    {
      q: `How do I confirm current welfare schemes in ${state.name}?`,
      a: `Scheme availability, eligibility, benefits, documents, and application steps can change. Check the linked official portal for ${state.name} and the current scheme notification before applying.`,
    },
    {
      q: `Are district office details verified for every district in ${state.name}?`,
      a: `No. Each record displays its own verification status and source. If an address or contact is marked as not verified, use the official state portal to confirm the current office details.`,
    },
    {
      q: `Are scheme amounts and eligibility criteria listed as guaranteed?`,
      a: `No. Any listed scheme information is guidance, not an eligibility decision. Verify the current official notification; details that have not been verified are identified on the page.`,
    },
    {
      q: `Where can I find official application links for ${state.name}?`,
      a: `Use the official state welfare portal and the source links shown with each scheme record. ESM Helpline is an independent guidance service and does not approve or process government benefits.`,
    },
  ];

  return (
    <>
      <PageBanner
        banner="state"
        title={`Welfare Schemes & Sainik Offices in ${state.name}`}
        lead={`Explore the official state welfare portal, scheme references, and district office records for ${state.name}. Each record shows its source and verification status; unconfirmed details are not presented as verified.`}
        crumbs={crumbs}
      />

      <main className="bg-[#FAF8F5] pb-20 pt-10 sm:pb-24 sm:pt-14">
        <div className="container-x">
          <StateDetailView
            state={state}
            allStates={allStates}
            initialDistrictQuery={district || ""}
          />
        </div>

        <div className="container-x mt-16">
          <PageFAQs
            title={`Frequently Asked Questions on Ex-Servicemen Welfare in ${state.name}`}
            items={stateFaqs}
          />
        </div>
      </main>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "State Welfare Directory", path: "/welfare" },
            { name: state.name, path: `/welfare/${state.slug}` },
          ]),
          webPageLd({
            name: `Ex-Servicemen Welfare Schemes in ${state.name} | ESM Helpline`,
            description: `Official guide to Rajya Sainik Board grants and ${state.districts.length} district ZSWO contacts in ${state.name}.`,
            path: `/welfare/${state.slug}`,
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "State Welfare Directory", path: "/welfare" },
              { name: state.name, path: `/welfare/${state.slug}` },
            ],
          }),
          faqLd(stateFaqs),
        ]}
      />
    </>
  );
}
