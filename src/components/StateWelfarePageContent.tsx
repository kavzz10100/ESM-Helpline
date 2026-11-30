import { notFound } from "next/navigation";
import PageBanner from "@/components/PageBanner";
import PageFAQs from "@/components/PageFAQs";
import StateWelfare from "@/components/StateWelfare";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd, faqLd, webPageLd } from "@/lib/jsonld";
import { getWelfareState } from "@/lib/statesData";

export default function StateWelfarePageContent({ slug }: { slug?: string }) {
  const state = getWelfareState(slug ?? "tamil-nadu");
  if (!state) notFound();

  const title = slug
    ? `Welfare Schemes and Support for Ex-Servicemen in ${state.name}`
    : "State-wise Ex-Servicemen Welfare Schemes in India";

  const lead = slug
    ? `Explore state welfare grants, educational concessions, and official Rajya Sainik Board resources in ${state.name}.`
    : "Explore state-specific welfare grants, reservations, educational allowances, and Rajya Sainik Board contacts across all 36 Indian states and union territories.";

  const crumbs = [
    { name: "Home", href: "/" },
    { name: "State-wise Welfare", href: "/state-wise-welfare" },
    ...(slug ? [{ name: state.name }] : []),
  ];

  const stateFaqs = [
    {
      q: "How do state welfare schemes differ from central government schemes?",
      a: "Central schemes (such as SPARSH pension, ECHS healthcare, and KSB Prime Minister's Scholarship Scheme) apply uniformly across India. State schemes are funded and administered individually by state governments and their Rajya Sainik Boards, offering local benefits like daughter marriage grants, WW-II pensions, land concessions, and state civil job reservations.",
    },
    {
      q: "Who is eligible to apply for state-level Ex-Servicemen grants?",
      a: "Eligibility typically requires permanent domicile in that state, an official Ex-Servicemen Identity Card issued by the jurisdictional Zila Sainik Board, and compliance with the specific scheme's rank, income, or category criteria published by the state government.",
    },
    {
      q: "Are non-pensioner Ex-Servicemen and widows eligible for state financial aid?",
      a: "Yes. Many states (such as Punjab, Rajasthan, Haryana, Tamil Nadu, and Himachal Pradesh) provide dedicated monthly financial aid or penury relief specifically to elderly non-pensioners, World War II veterans, and Veer Naris who do not receive military pensions.",
    },
    {
      q: "How do I find and contact my jurisdictional Zila Sainik Board (ZSB)?",
      a: "Each district has an assigned Zila Sainik Welfare Office headed by a Zila Sainik Welfare Officer (ZSWO). You can locate your office via your state's official Sainik Welfare portal or consult our directory for verified contact details and address listings.",
    },
  ];

  return (
    <>
      <PageBanner
        banner="state"
        title={title}
        lead={lead}
        crumbs={crumbs}
      />
      <StateWelfare initialSlug={state.slug} />
      <div className="container-x pb-16">
        <PageFAQs
          title={`FAQs about State-wise Ex-Servicemen Welfare Schemes${slug ? ` in ${state.name}` : ""}`}
          items={stateFaqs}
        />
      </div>
      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "State-wise Welfare", path: "/state-wise-welfare" },
            ...(slug ? [{ name: state.name, path: `/state-wise-welfare/${slug}` }] : []),
          ]),
          webPageLd({
            name: title,
            description: lead,
            path: slug ? `/state-wise-welfare/${slug}` : "/state-wise-welfare",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "State-wise Welfare", path: "/state-wise-welfare" },
              ...(slug ? [{ name: state.name, path: `/state-wise-welfare/${slug}` }] : []),
            ],
          }),
          faqLd(stateFaqs),
        ]}
      />
    </>
  );
}
