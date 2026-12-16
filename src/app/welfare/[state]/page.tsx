import { notFound } from "next/navigation";
import type { Metadata } from "next";
import PageHero from "@/components/PageHero";
import { StateDetailView } from "@/components/welfare/StateDetailView";
import { getAllWelfareStates, getStateWelfare } from "@/lib/welfareStore";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import { SITE_NAME } from "@/lib/site";

type Props = { params: Promise<{ state: string }> };

export const revalidate = 60;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params;
  const st = getStateWelfare(state);
  if (!st) return {};

  const title = `${st.name} Sainik Welfare & ZSB Directory`;
  const description = `Official Rajya Sainik Board, Zila Sainik Welfare Offices, and state welfare schemes for ex-servicemen and families in ${st.name}.`;

  return {
    title: title.slice(0, 58),
    description: description.slice(0, 159),
    alternates: { canonical: `/welfare/${st.slug}` },
    openGraph: {
      type: "website",
      url: `/welfare/${st.slug}`,
      title: `${title.slice(0, 58)} | ${SITE_NAME}`,
      description: description.slice(0, 159),
      images: [
        {
          url: "/state.webp",
          width: 1600,
          height: 900,
          alt: `${st.name} Ex-Servicemen Welfare Directory`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title.slice(0, 58)} | ${SITE_NAME}`,
      description: description.slice(0, 159),
      images: ["/state.webp"],
    },
  };
}

export default async function StateWelfareDetailPage({ params }: Props) {
  const { state } = await params;
  const st = getStateWelfare(state);
  if (!st) notFound();

  const allStates = getAllWelfareStates().map((s) => ({
    slug: s.slug,
    name: s.name,
  }));

  return (
    <>
      <PageHero
        height="compact"
        eyebrow={`${st.category} · ${st.districts.length} ZSB / District Records`}
        title={`${st.name} Ex-Servicemen Welfare`}
        description={`Official Rajya Sainik Board contacts, Zila Sainik Welfare Offices, and state schemes for ${st.name}.`}
        image="/state.webp"
        imageAlt={`Map of India and official ${st.name} Sainik Welfare directory records`}
        imagePosition="64% 55%"
        overlayStrength="medium"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Welfare Directory", href: "/welfare" },
          { label: st.name },
        ]}
      />

      <div className="bg-[#F5F4EC] pb-20 pt-10 sm:pb-24 sm:pt-14">
        <div className="container-x">
          <StateDetailView state={st} allStates={allStates} />
        </div>
      </div>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "State Welfare Directory", path: "/welfare" },
            { name: st.name, path: `/welfare/${st.slug}` },
          ]),
          webPageLd({
            name: `${st.name} Sainik Welfare Directory`,
            description: `Official Rajya Sainik Board and district Zila Sainik Welfare Offices in ${st.name}.`,
            path: `/welfare/${st.slug}`,
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "State Welfare Directory", path: "/welfare" },
              { name: st.name, path: `/welfare/${st.slug}` },
            ],
          }),
        ]}
      />
    </>
  );
}
