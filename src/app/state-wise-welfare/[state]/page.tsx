import type { Metadata } from "next";
import { notFound } from "next/navigation";
import StateWelfarePageContent from "@/components/StateWelfarePageContent";
import { getWelfareState, indianStatesAndUTs } from "@/lib/statesData";

type Props = { params: Promise<{ state: string }> };

export async function generateStaticParams() {
  return indianStatesAndUTs.map((name) => ({
    state: name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state: slug } = await params;
  const state = getWelfareState(slug);
  if (!state) return { title: "State Welfare Schemes | ESM Helpline" };

  return {
    title: `Ex-Servicemen Welfare Schemes in ${state.name} | RSB & ZSB Directory`,
    description: `Comprehensive guide to ex-servicemen welfare schemes, grants, educational allowances, and Rajya/Zila Sainik Welfare Board contacts in ${state.name}.`,
    alternates: { canonical: `/state-wise-welfare/${slug}` },
    openGraph: {
      type: "article",
      url: `/state-wise-welfare/${slug}`,
      title: `Ex-Servicemen Welfare Schemes in ${state.name} | RSB & ZSB Directory`,
      description: `Comprehensive guide to ex-servicemen welfare schemes, grants, educational allowances, and Rajya/Zila Sainik Welfare Board contacts in ${state.name}.`,
      images: [{ url: "/map.png", width: 1983, height: 793, alt: `Welfare Schemes in ${state.name}` }],
    },
  };
}

export default async function StateWelfareDetailPage({ params }: Props) {
  const { state: slug } = await params;
  if (!getWelfareState(slug)) notFound();
  return <StateWelfarePageContent slug={slug} />;
}
