import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import UpdatesPortal from "@/components/updates/UpdatesPortal";
import { CtaBand, JsonLd } from "@/components/ui";
import { getAllWelfareUpdates } from "@/lib/updatesStore";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Welfare Updates & Official Circulars | ESM Helpline",
  description:
    "Verified defence welfare circulars, SPARSH pension updates, ECHS notifications, KSB scholarships, financial grants, DGR employment updates, and state RSB announcements.",
  alternates: { canonical: "/updates" },
  openGraph: {
    type: "website",
    url: "/updates",
    title: "Welfare Updates & Official Circulars | ESM Helpline",
    description:
      "Search verified SPARSH, ECHS, KSB, DGR, and State Sainik Board circulars with direct official source URLs and plain-language summaries.",
    images: [{ url: "/navy.png", width: 1661, height: 947, alt: "Welfare Updates & Official Circulars" }],
  },
};

export default function WelfareUpdatesPage() {
  const updates = getAllWelfareUpdates();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Welfare Updates & Circulars" },
  ];

  return (
    <>
      <PageBanner
        banner="blog"
        title="Welfare Updates & Official Circulars"
        lead="Verified notifications from SPARSH, PCDA (Pensions), ECHS, Kendriya Sainik Board, DGR, and State Sainik Welfare Boards — paired with clear, plain-language ESM Helpline guidance."
        crumbs={crumbs}
      />

      <div className="container-x section">
        <UpdatesPortal initialUpdates={updates} />
      </div>

      <CtaBand
        title="Need Help Understanding a Circular?"
        text="Our veteran volunteer team can walk you through SPARSH, ECHS, or KSB documentation requirements step-by-step."
      >
        <Link href="/request" className="btn-glossy">
          Request Assistance
        </Link>
        <Link
          href="/document-checklist"
          className="inline-flex min-h-[48px] items-center rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-base font-semibold text-white no-underline hover:bg-white/20"
        >
          Document Checklists
        </Link>
      </CtaBand>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Welfare Updates & Circulars", path: "/updates" },
          ]),
          webPageLd({
            name: "Welfare Updates & Official Circulars | ESM Helpline",
            description:
              "Verified defence pension, ECHS, KSB, DGR, and state welfare circulars with official source attribution.",
            path: "/updates",
          }),
        ]}
      />
    </>
  );
}
