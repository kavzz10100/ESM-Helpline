import type { Metadata } from "next";
import Link from "next/link";
import PageBanner from "@/components/PageBanner";
import VeteranJobsPortal from "@/components/jobs/VeteranJobsPortal";
import { CtaBand, JsonLd } from "@/components/ui";
import { getAllVeteranJobs } from "@/lib/jobsStore";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Veteran Employment & Resettlement Portal | ESM Helpline",
  description:
    "Verified government job portals, Ex-Servicemen horizontal reservation norms, DGR employment, private-sector placements, security/admin roles, and skill development schemes.",
  alternates: { canonical: "/veteran-jobs" },
  openGraph: {
    type: "website",
    url: "/veteran-jobs",
    title: "Veteran Employment & Resettlement Portal | ESM Helpline",
    description:
      "Explore verified post-retirement employment, DGR sponsorship, ESM reservation quotas, and resettlement training programmes.",
    images: [
      {
        url: "/banners/veteran-jobs.jpg",
        width: 1280,
        height: 720,
        alt: "Veteran Employment & Resettlement Portal",
      },
    ],
  },
};

export default function VeteranJobsPage() {
  const jobs = getAllVeteranJobs();
  const crumbs = [
    { name: "Home", href: "/" },
    { name: "Veteran Jobs & Resettlement" },
  ];

  return (
    <>
      <PageBanner
        banner="veteranJobs"
        layout="split"
        eyebrow="Employment & Resettlement"
        title="Veteran Employment & Resettlement Portal"
        lead="Verified government job channels, statutory Ex-Servicemen reservation rules, DGR & AWPO employment avenues, security placements, and resettlement skill programmes."
        crumbs={crumbs}
      />

      <div className="container-x section">
        <VeteranJobsPortal initialJobs={jobs} />
      </div>

      <CtaBand
        title="Need Help With DGR Registration or Equivalence Certificates?"
        text="Our veteran volunteer coordinators can guide you on ZSB registration, educational equivalence certificates, and official resettlement portals."
      >
        <Link href="/request" className="btn-glossy">
          Request Assistance
        </Link>
        <Link
          href="/updates"
          className="inline-flex min-h-[48px] items-center rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-base font-semibold text-white no-underline hover:bg-white/20"
        >
          Welfare Updates &amp; Circulars
        </Link>
      </CtaBand>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Veteran Jobs & Resettlement", path: "/veteran-jobs" },
          ]),
          webPageLd({
            name: "Veteran Employment & Resettlement Portal | ESM Helpline",
            description:
              "Verified employment, reservation, DGR, security, skill development, and self-employment portal for Indian Ex-Servicemen.",
            path: "/veteran-jobs",
          }),
        ]}
      />
    </>
  );
}
