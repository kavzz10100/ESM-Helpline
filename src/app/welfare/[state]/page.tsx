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

  const title = `Ex-Servicemen Welfare Schemes in ${state.name} | RSB & District ZSWO Directory | ESM Helpline`;
  const description = `Comprehensive guide to Ex-Servicemen welfare schemes, Rajya Sainik Board grants, marriage assistance, education stipends, and ${state.districts.length} District Sainik Welfare Offices in ${state.name}.`;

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
      q: `How do I apply for state welfare grants in ${state.name}?`,
      a: `Ex-Servicemen and widows domiciled in ${state.name} can apply for state welfare grants by submitting the prescribed application along with military discharge book and resident certificate to their jurisdictional Zila Sainik Welfare Office (ZSWO). Our directory lists office locations across all ${state.districts.length} districts of ${state.name}.`,
    },
    {
      q: `What educational benefits are available for children of veterans in ${state.name}?`,
      a: `In addition to the central Prime Minister's Scholarship Scheme (PMSS) of ₹3,000 to ₹3,600 monthly, ${state.name} provides state educational concessions, book grants, and fee remissions for school, college, and technical courses through the Rajya Sainik Board.`,
    },
    {
      q: `Are non-pensioner Ex-Servicemen and widows eligible for financial aid in ${state.name}?`,
      a: `Yes. Non-pensioners, World War II veterans, and indigent Veer Naris who do not draw regular defence service pensions may qualify for monthly penury assistance and daughter marriage grants, subject to the income ceiling published by the ${state.rsb.boardName}.`,
    },
    {
      q: `Where is the headquarters of the Rajya Sainik Board in ${state.name}?`,
      a: `The Directorate of Sainik Welfare for ${state.name} is situated at: ${state.rsb.address}. You can reach their office during government working hours or contact your local district ZSWO.`,
    },
  ];

  return (
    <>
      <PageBanner
        banner="state"
        title={`Welfare Schemes & Sainik Offices in ${state.name}`}
        lead={`Comprehensive official directory of Rajya Sainik Board resources, ${state.districts.length} district ZSWO offices, state grants, and defence resettlement support in ${state.name}.`}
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
