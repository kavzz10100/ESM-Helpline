import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  Briefcase,
  Building2,
  CalendarClock,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  HelpCircle,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { isJobExpired } from "@/lib/jobsData";
import { getAllVeteranJobs, getVeteranJobBySlug } from "@/lib/jobsStore";
import { formatCalendarDate } from "@/lib/dateUtils";
import { CtaBand, JsonLd } from "@/components/ui";
import PageHero from "@/components/PageHero";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import SocialShare from "@/components/SocialShare";
import ShareButton from "@/components/ShareButton";
import { site } from "@/lib/site";

export const revalidate = 60;

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const job = getVeteranJobBySlug(slug);
  if (!job) return {};

  const shortTitle =
    job.jobTitle.length > 56 ? `${job.jobTitle.slice(0, 53)}...` : job.jobTitle;
  const rawDesc = `${job.jobTitle} with ${job.organization} (${job.location}). ${job.eligibilityConditions}`;
  const description = rawDesc.length > 158 ? `${rawDesc.slice(0, 155)}...` : rawDesc.padEnd(140, " — Ex-servicemen opportunity & portal details.");

  return {
    title: shortTitle,
    description: description.slice(0, 159),
    alternates: { canonical: `/veteran-jobs/${job.slug}` },
    openGraph: {
      type: "article",
      title: `${shortTitle} | ${site.name}`,
      description: description.slice(0, 159),
      url: `/veteran-jobs/${job.slug}`,
      images: [
        {
          url: "/banners/veteran-jobs.webp",
          width: 1600,
          height: 900,
          alt: `${job.jobTitle} — ${job.organization}`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${shortTitle} | ${site.name}`,
      description: description.slice(0, 159),
      images: ["/banners/veteran-jobs.webp"],
    },
  };
}

export default async function VeteranJobDetailPage({ params }: Props) {
  const { slug } = await params;
  const job = getVeteranJobBySlug(slug);
  if (!job) notFound();

  const expired = isJobExpired(job);
  const allJobs = getAllVeteranJobs();
  const related = allJobs
    .filter((j) => j.slug !== job.slug && !isJobExpired(j))
    .slice(0, 3);

  const fullUrl = `${site.url}/veteran-jobs/${job.slug}`;

  return (
    <>
      <PageHero
        eyebrow={job.category}
        title={job.jobTitle}
        description={`${job.organization} · ${job.location} (${job.state})`}
        image="/banners/veteran-jobs.webp"
        imageAlt={`${job.jobTitle} — ${job.organization}`}
        imagePosition="62% 22%"
        overlayStrength="strong"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Veteran Jobs", href: "/veteran-jobs" },
          { label: job.category },
        ]}
      />
      <div className="border-b border-brand-100 bg-white">
        <div className="container-x pb-8 pt-6 sm:pb-10 sm:pt-8">
          {expired && (
            <div
              role="alert"
              className="mt-6 flex items-start gap-3 rounded-2xl border-2 border-alert-700 bg-alert-50 p-4 text-alert-700 sm:p-5"
            >
              <AlertTriangle className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
              <div>
                <p className="text-base font-bold">
                  Expired Opportunity — Application Window Closed
                </p>
                <p className="mt-1 text-sm text-ink">
                  {job.lastDateToApply
                    ? `The last date to apply was ${formatCalendarDate(job.lastDateToApply)}. `
                    : ""}
                  {job.deadlineNote ||
                    "This listing is retained solely for reference. Please check the official portal for newer batches or notifications."}
                </p>
              </div>
            </div>
          )}

          <div className="mt-6 max-w-4xl space-y-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="chip">{job.category}</span>
              <span className="inline-flex items-center gap-1 rounded-full bg-brass-50 px-3 py-1 text-xs font-semibold text-brass-700 border border-brass-100">
                <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                {job.jobType}
              </span>
              {expired ? (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-alert-700 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                  <AlertTriangle className="h-3.5 w-3.5" aria-hidden="true" />
                  Expired
                </span>
              ) : (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-800 border border-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Verified {formatCalendarDate(job.lastVerifiedDate)}
                </span>
              )}
            </div>

            <h2 className="font-heading text-2xl font-bold text-[#183D2B] sm:text-3xl">{job.jobTitle}</h2>

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <p className="flex items-center gap-2 text-base font-semibold text-brand-800">
                <Building2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>{job.organization}</span>
              </p>
              <ShareButton
                title={job.jobTitle}
                text={`${job.jobTitle} — ${job.organization}`}
                path={`/veteran-jobs/${job.slug}`}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="container-x section">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Main Details Column */}
          <div className="space-y-8 lg:col-span-8">
            {/* Required Job Specification Table */}
            <section
              aria-labelledby="job-specs-heading"
              className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8"
            >
              <h2 id="job-specs-heading" className="text-xl font-bold text-ink">
                Official Opportunity Specifications
              </h2>

              <dl className="mt-5 grid gap-5 sm:grid-cols-2">
                <div className="rounded-xl bg-paper p-4 border border-brand-100">
                  <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                    <Building2 className="h-4 w-4 text-brand-700" aria-hidden="true" />
                    Organization
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink">{job.organization}</dd>
                </div>

                <div className="rounded-xl bg-paper p-4 border border-brand-100">
                  <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                    <MapPin className="h-4 w-4 text-brand-700" aria-hidden="true" />
                    Location &amp; State Coverage
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink">
                    {job.location} ({job.state})
                  </dd>
                </div>

                <div className="rounded-xl bg-paper p-4 border border-brand-100">
                  <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                    <GraduationCap className="h-4 w-4 text-brand-700" aria-hidden="true" />
                    Qualification
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink">{job.qualification}</dd>
                </div>

                <div className="rounded-xl bg-paper p-4 border border-brand-100">
                  <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                    <Award className="h-4 w-4 text-brand-700" aria-hidden="true" />
                    Experience
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink">{job.experience}</dd>
                </div>

                <div className="rounded-xl bg-paper p-4 border border-brand-100">
                  <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                    <Briefcase className="h-4 w-4 text-brand-700" aria-hidden="true" />
                    Job Type
                  </dt>
                  <dd className="mt-1.5 text-sm font-semibold text-ink">{job.jobType}</dd>
                </div>

                <div className="rounded-xl bg-paper p-4 border border-brand-100">
                  <dt className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-muted">
                    <CalendarClock className="h-4 w-4 text-brand-700" aria-hidden="true" />
                    Last Date to Apply
                  </dt>
                  <dd
                    className={`mt-1.5 text-sm font-bold ${
                      expired ? "text-alert-700" : "text-ink"
                    }`}
                  >
                    {job.lastDateToApply
                      ? formatCalendarDate(job.lastDateToApply)
                      : job.deadlineNote || "Ongoing / Check Official Portal"}
                    {expired && " — Expired"}
                  </dd>
                </div>
              </dl>

              <div className="mt-6 rounded-2xl border border-brand-200 bg-brand-50/70 p-5">
                <h3 className="text-base font-bold text-brand-900">Eligibility Conditions</h3>
                <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-ink">
                  {job.eligibilityConditions}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4 border-t border-brand-100 pt-5">
                <a
                  href={job.officialApplicationLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-glossy text-sm"
                >
                  <span>
                    {expired
                      ? "Visit Official Portal (Check New Cycles)"
                      : "Apply via Official Application Link"}
                  </span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>

                <div className="text-xs text-muted">
                  <p>
                    <strong className="text-ink">Source:</strong>{" "}
                    <a
                      href={job.sourceUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="underline hover:text-brand-800"
                    >
                      {job.sourceName}
                    </a>
                  </p>
                  <p className="mt-0.5 text-emerald-800 font-semibold">
                    Source last reviewed: {formatCalendarDate(job.lastVerifiedDate)}
                  </p>
                </div>
              </div>
            </section>

            {/* Overview & Application Steps */}
            <section
              aria-labelledby="job-overview-heading"
              className="rounded-3xl border border-brand-100 bg-white p-6 shadow-card sm:p-8"
            >
              <h2 id="job-overview-heading" className="text-xl font-bold text-ink">
                Resettlement Overview &amp; Guidance
              </h2>
              <p className="mt-3 whitespace-pre-line text-base leading-relaxed text-ink">
                {job.overview}
              </p>

              {job.applicationSteps && job.applicationSteps.length > 0 && (
                <div className="mt-6 rounded-2xl border border-brand-100 bg-paper p-5">
                  <h3 className="text-base font-bold text-ink">
                    Verified Application &amp; Verification Steps
                  </h3>
                  <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-ink">
                    {job.applicationSteps.map((step, idx) => (
                      <li key={idx}>{step}</li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="mt-6 flex items-start gap-3 rounded-xl border border-brass-200 bg-brass-50/60 p-4 text-xs leading-relaxed text-ink">
                <ShieldCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-brass-700"
                  aria-hidden="true"
                />
                <p>
                  <strong>Important:</strong> ESM Network never charges placement fees and does
                  not guarantee selection. Always verify current vacancies, pay scales, and
                  closing dates directly on the official employer or government portal before
                  applying.
                </p>
              </div>
            </section>

            <div>
              <Link
                href="/veteran-jobs"
                className="inline-flex items-center gap-2 text-sm font-bold text-brand-800 hover:text-brass-700"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                <span>Back to Veteran Jobs &amp; Resettlement Portal</span>
              </Link>
            </div>
          </div>

          {/* Sidebar */}
          <aside className="space-y-6 lg:col-span-4">
            <SocialShare title={job.jobTitle} url={fullUrl} />

            <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-card">
              <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-800">
                <HelpCircle className="h-4 w-4" aria-hidden="true" />
                <span>Need Resettlement Guidance?</span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Need help registering with your Zila Sainik Board, verifying educational
                equivalence, or navigating DGR portals? Reach out to our veteran desk.
              </p>
              <Link href="/request" className="btn-glossy mt-4 w-full text-sm">
                Request Assistance
              </Link>
            </div>

            {related.length > 0 && (
              <div className="rounded-2xl border border-brand-100 bg-white p-6 shadow-card">
                <h2 className="text-lg font-bold text-ink">Active Veteran Opportunities</h2>
                <ul className="mt-4 space-y-4">
                  {related.map((rel) => (
                    <li
                      key={rel.id}
                      className="border-b border-brand-100 pb-3 last:border-b-0 last:pb-0"
                    >
                      <span className="text-xs font-semibold text-brass-700">
                        {rel.category}
                      </span>
                      <Link
                        href={`/veteran-jobs/${rel.slug}`}
                        className="mt-0.5 block text-sm font-bold text-ink no-underline hover:text-brand-800 hover:underline"
                      >
                        {rel.jobTitle}
                      </Link>
                      <span className="mt-1 block text-xs text-muted">
                        {rel.organization}
                      </span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/veteran-jobs"
                  className="mt-4 inline-flex items-center gap-1 text-xs font-bold text-brand-800 hover:text-brass-700"
                >
                  <span>Browse all opportunities</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
            )}
          </aside>
        </div>
      </div>

      <CtaBand
        title="Explore Official Welfare Circulars & State Benefits"
        text="Check the latest SPARSH, ECHS, KSB, and DGR notifications or locate your State Sainik Board."
      >
        <Link href="/updates" className="btn-glossy">
          Welfare Updates
        </Link>
        <Link
          href="/welfare"
          className="inline-flex min-h-[48px] items-center rounded-xl border border-white/30 bg-white/10 px-5 py-3 text-base font-semibold text-white no-underline hover:bg-white/20"
        >
          State Welfare Directory
        </Link>
      </CtaBand>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Veteran Jobs", path: "/veteran-jobs" },
            { name: job.jobTitle, path: `/veteran-jobs/${job.slug}` },
          ]),
          webPageLd({
            name: `${job.jobTitle} | ESM Network`,
            description: job.eligibilityConditions,
            path: `/veteran-jobs/${job.slug}`,
          }),
        ]}
      />
    </>
  );
}
