import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { ArrowRight, Briefcase, Calendar, MapPin, Newspaper } from "lucide-react";
import HeroSection from "@/components/HeroSection";
import WhoWeSupportSection from "@/components/home/WhoWeSupportSection";
import {
  FounderSection,
  HowItWorksTimeline,
  ServicesGridSection,
  WelfareSchemesSection,
  WhyChooseUsSection,
} from "@/components/home/HomeSections";
import StateDirectorySection, {
  type HomeStateSummary,
} from "@/components/home/StateDirectorySection";
import MediaShowcaseSection from "@/components/MediaShowcaseSection";
import ArticleCard, { fmtDate } from "@/components/ArticleCard";
import FaqAccordion from "@/components/FaqAccordion";
import {
  Reveal,
  StaggerGrid,
  StaggerItem,
} from "@/components/motion/MotionPrimitives";
import { CtaBand, independentNotice, JsonLd } from "@/components/ui";
import { getManagedArticles } from "@/lib/contentStore";
import { getAllWelfareUpdates } from "@/lib/updatesStore";
import { getAllVeteranJobs } from "@/lib/jobsStore";
import { isJobExpired } from "@/lib/jobsData";
import { getAllWelfareStates } from "@/lib/welfareStore";
import { mapStateToDistrictDirectory } from "@/data/stateDistrictWelfare";
import { getAllMediaVideos } from "@/lib/mediaStore";
import { getAllGalleryItems } from "@/lib/galleryStore";
import {
  FacebookBrandIcon,
  InstagramBrandIcon,
  WhatsAppBrandIcon,
  YouTubeBrandIcon,
} from "@/components/SocialBrandIcons";
import { faqs as allFaqs } from "@/lib/faqs";
import { faqLd, localBusinessLd, orgLd, webPageLd, websiteLd } from "@/lib/jsonld";
import { verifiedStats, testimonials } from "@/lib/content";
import { DESCRIPTION, SITE_NAME, site } from "@/lib/site";

export const metadata: Metadata = {
  title: `${SITE_NAME} – Ex-Servicemen Pension, ECHS & SPARSH Help`,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    title: `${SITE_NAME} – Ex-Servicemen Pension, ECHS & SPARSH Help`,
    description: DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${SITE_NAME} – Ex-Servicemen Pension, ECHS & SPARSH Help`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} – Ex-Servicemen Pension, ECHS & SPARSH Help`,
    description: DESCRIPTION,
    images: ["/og-image.png"],
  },
};

export const revalidate = 60;

export default function HomePage() {
  const articles = getManagedArticles();
  const gallery = getAllGalleryItems();
  const faqs = allFaqs.slice(0, 4);
  const socials = Object.entries(site.social).filter(([, v]) => v) as [string, string][];
  const updates = getAllWelfareUpdates().slice(0, 3);
  const jobs = getAllVeteranJobs()
    .filter((job) => !isJobExpired(job) && job.category !== "Ex-servicemen reservation information")
    .slice(0, 3);
  const mediaVideos = getAllMediaVideos();

  const stateSummaries: HomeStateSummary[] = getAllWelfareStates().map(mapStateToDistrictDirectory);

  return (
    <>
      <JsonLd
        data={[
          orgLd,
          localBusinessLd,
          websiteLd,
          webPageLd({
            name: `${SITE_NAME} – Ex-Servicemen Pension, ECHS & SPARSH Help`,
            description: DESCRIPTION,
            path: "/",
          }),
          faqLd(faqs),
        ]}
      />

      {/* 1. CINEMATIC FULL-WIDTH HERO */}
      <HeroSection />

      {/* 2. CORE ASSISTANCE SERVICES GRID */}
      <ServicesGridSection />

      {/* 3. WHO WE SUPPORT (4 BRANCHES + EMBLEMS + ELIGIBILITY DISTINCTION) */}
      <WhoWeSupportSection />

      {/* 4. WELFARE SCHEMES & SELF-SERVICE TOOLS */}
      <WelfareSchemesSection />

      {/* 4. FOUR-STEP TIMELINE */}
      <HowItWorksTimeline />

      {/* 5. STEP-BY-STEP GUIDES */}
      <section
        aria-labelledby="step-guides-heading"
        className="border-b border-[#DDE3DB] bg-[#FFFFFF] py-12 sm:py-16"
      >
        <div className="container-x">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <Reveal className="max-w-2xl">
              <span className="inline-flex items-center rounded-full border border-[#D8BC72]/70 bg-[#F5F4EC] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183D2B]">
                Step-by-Step Guides
              </span>
              <h2
                id="step-guides-heading"
                className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#183D2B] sm:text-4xl"
              >
                Practical Reading for Pensioners &amp; Next of Kin
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#303A34]">
                Clear, plain-language handbooks on SPARSH logins, Digital Life Certificates, family
                pension documentation, and ECHS procedures.
              </p>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                href="/blog"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] px-4 py-2.5 text-sm font-semibold text-[#183D2B] transition-colors hover:border-[#183D2B] hover:bg-[#183D2B] hover:text-[#FFFFFF]"
              >
                All {articles.length} guides
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <StaggerGrid className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {articles.slice(0, 3).map((a) => (
              <StaggerItem key={a.slug}>
                <ArticleCard a={a} as="div" />
              </StaggerItem>
            ))}
          </StaggerGrid>
        </div>
      </section>

      {/* 6. INTERACTIVE STATE-WISE WELFARE DIRECTORY */}
      <StateDirectorySection states={stateSummaries} />

      {/* 7. WHY CHOOSE US (DEEP MILITARY GREEN SECTION) */}
      <WhyChooseUsSection />

      {/* Optional verified stats & consented testimonials (only shown if populated in lib/content.ts) */}
      {(verifiedStats.length > 0 || testimonials.length > 0) && (
        <section className="border-b border-[#E5E9E1] bg-[#FFFFFF] py-14 sm:py-16">
          <div className="container-x space-y-12">
            {verifiedStats.length > 0 && (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {verifiedStats.map((s) => (
                  <div
                    key={s.label}
                    className="rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] p-5 text-center"
                  >
                    <p className="font-heading text-3xl font-extrabold text-[#183D2B]">{s.value}</p>
                    <p className="mt-1 text-sm font-semibold text-[#202A24]">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
            {testimonials.length > 0 && (
              <div className="grid gap-6 md:grid-cols-2">
                {testimonials.map((t) => (
                  <blockquote
                    key={t.name}
                    className="rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] p-6"
                  >
                    <p className="text-sm leading-relaxed text-[#202A24]">&ldquo;{t.quote}&rdquo;</p>
                    <footer className="mt-3 text-xs font-semibold text-[#4B574E]">
                      {t.name} &mdash; {t.context}
                    </footer>
                  </blockquote>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      {/* 8. FOUNDER / VETERAN PROFILE SECTION */}
      <FounderSection />

      {/* 9. LATEST WELFARE UPDATES & VETERAN JOBS */}
      <section
        aria-labelledby="updates-jobs-heading"
        className="border-b border-[#DDE3DB] bg-[#F5F4EC] py-12 sm:py-16"
      >
        <div className="container-x">
          <Reveal className="max-w-2xl">
            <span className="inline-flex items-center rounded-full border border-[#D8BC72]/70 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183D2B]">
              Briefings &amp; Resettlement
            </span>
            <h2
              id="updates-jobs-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#183D2B] sm:text-4xl"
            >
              Latest Welfare Updates &amp; Veteran Opportunities
            </h2>
          </Reveal>

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            {/* Updates column */}
            <Reveal className="min-w-0 flex flex-col rounded-[14px] border border-[#DDE3DB] bg-[#FFFFFF] p-5 shadow-card sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE3DB] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#F5F4EC] text-[#183D2B]">
                    <Newspaper className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#183D2B]">
                    Defence Welfare Circulars
                  </h3>
                </div>
                <Link
                  href="/updates"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#183D2B] hover:underline"
                >
                  All updates
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-4 divide-y divide-[#DDE3DB]">
                {updates.map((upd) => (
                  <Link
                    key={upd.id}
                    href={`/updates/${upd.slug}`}
                    className="group block py-4 transition-colors first:pt-2 last:pb-0"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#4B574E]">
                      <span className="rounded-full bg-[#F5F4EC] px-2.5 py-0.5 text-[#183D2B]">
                        {upd.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="h-3 w-3" aria-hidden="true" />
                        {fmtDate(upd.publishedDate)}
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-heading text-base font-bold text-[#183D2B] transition-colors group-hover:text-[#7A5D1E]">
                      {upd.title}
                    </h4>
                    <p className="mt-1 line-clamp-2 text-sm text-[#303A34]">
                      {upd.shortDescription}
                    </p>
                  </Link>
                ))}
              </div>
            </Reveal>

            {/* Jobs column */}
            <Reveal
              delay={0.08}
              className="min-w-0 flex flex-col rounded-[14px] border border-[#DDE3DB] bg-[#FFFFFF] p-5 shadow-card sm:p-7"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#DDE3DB] pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-[10px] bg-[#F5F4EC] text-[#183D2B]">
                    <Briefcase className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <h3 className="font-heading text-lg font-bold text-[#183D2B]">
                    Veteran Career Openings
                  </h3>
                </div>
                <Link
                  href="/veteran-jobs"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#183D2B] hover:underline"
                >
                  All openings
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </div>
              <div className="mt-4 divide-y divide-[#DDE3DB]">
                {jobs.map((job) => (
                  <Link
                    key={job.id}
                    href={`/veteran-jobs/${job.slug}`}
                    className="group block py-4 transition-colors first:pt-2 last:pb-0"
                  >
                    <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-[#4B574E]">
                      <span className="rounded-full bg-[#F5F4EC] px-2.5 py-0.5 text-[#183D2B]">
                        {job.category}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="h-3 w-3" aria-hidden="true" />
                        {job.location}
                      </span>
                    </div>
                    <h4 className="mt-1.5 font-heading text-base font-bold text-[#183D2B] transition-colors group-hover:text-[#7A5D1E]">
                      {job.jobTitle}
                    </h4>
                    <p className="mt-1 text-sm text-[#303A34]">
                      {job.organization} &bull; Verified {fmtDate(job.lastVerifiedDate)}
                    </p>
                  </Link>
                ))}
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 10. MEDIA CONTENT: WALKTHROUGHS, VETERAN REVIEWS & PROMOS */}
      <MediaShowcaseSection videos={mediaVideos} />

      {/* 11. COMMUNITY OUTREACH GALLERY */}
      {gallery.length > 0 && (
        <section
          aria-labelledby="community-gallery-heading"
          className="border-b border-[#E5E9E1] bg-[#FFFFFF] py-16 sm:py-20"
        >
          <div className="container-x">
            <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="inline-flex items-center rounded-full border border-[#D5B66A]/60 bg-[#F7F8F2] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183D2B]">
                  Community &amp; Outreach
                </span>
                <h2
                  id="community-gallery-heading"
                  className="mt-3 font-heading text-2xl font-bold tracking-tight text-[#202A24] sm:text-3xl"
                >
                  Honouring All Three Wings of Service
                </h2>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183D2B] hover:underline"
              >
                Learn about our work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>

            <StaggerGrid className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {gallery.map((g) => (
                <StaggerItem key={g.src}>
                  <figure className="group overflow-hidden rounded-xl border border-[#E5E9E1] bg-[#F7F8F2] shadow-sm">
                    <div className="relative aspect-[16/10] overflow-hidden bg-[#10291D]">
                      <Image
                        src={g.src}
                        alt={g.alt}
                        fill
                        sizes="(min-width: 1024px) 32vw, (min-width: 640px) 48vw, 100vw"
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <figcaption className="px-4 py-3 text-xs font-medium text-[#4B574E]">
                      {g.caption ?? g.alt}
                    </figcaption>
                  </figure>
                </StaggerItem>
              ))}
            </StaggerGrid>
          </div>
        </section>
      )}

      {/* 11. FREQUENTLY ASKED QUESTIONS */}
      <section
        aria-labelledby="home-faq-heading"
        className="border-b border-[#DDE3DB] bg-[#F5F4EC] py-12 sm:py-16"
      >
        <div className="container-x max-w-4xl">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <Reveal>
              <span className="inline-flex items-center rounded-full border border-[#D8BC72]/70 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#183D2B]">
                Common Questions
              </span>
              <h2
                id="home-faq-heading"
                className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#183D2B]"
              >
                Frequently Asked Questions
              </h2>
            </Reveal>
            <Reveal delay={0.08}>
              <Link
                href="/faqs"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#183D2B] hover:underline"
              >
                View all {allFaqs.length} FAQs
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-8">
            <FaqAccordion items={faqs} numbered />
          </div>

          {socials.length > 0 && (
            <div className="mt-8 flex flex-wrap items-center gap-3 rounded-[14px] border border-[#DDE3DB] bg-[#FFFFFF] px-5 py-4 text-xs text-[#303A34]">
              <span className="font-semibold uppercase tracking-wider text-[#183D2B]">
                Connect with {SITE_NAME}:
              </span>
              {socials.map(([label, url]) => (
                <a
                  key={label}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DDE3DB] bg-[#F5F4EC] px-3 py-1.5 font-semibold text-[#183D2B] transition-colors hover:border-[#D8BC72] hover:bg-white"
                >
                  {label === "Facebook" ? (
                    <FacebookBrandIcon className="h-4 w-4 shrink-0" />
                  ) : label === "Instagram" ? (
                    <InstagramBrandIcon className="h-4 w-4 shrink-0" />
                  ) : label === "YouTube" ? (
                    <YouTubeBrandIcon className="h-4 w-4 shrink-0" />
                  ) : (
                    <WhatsAppBrandIcon className="h-4 w-4 shrink-0" />
                  )}
                  <span>{label === "WhatsApp Group" ? "Join ESM Network Connect" : label}</span>
                </a>
              ))}
            </div>
          )}

          <div className="mt-8">{independentNotice}</div>
        </div>
      </section>

      {/* 12. CALL TO ACTION BAND */}
      <CtaBand
        title="Need Clarity on Your Pension, Records, or Welfare Eligibility?"
        text="Submit a guided assistance request or use our self-service checklists and directory to prepare verified paperwork before visiting official offices."
      >
        <Link href="/request" className="btn btn-brass px-6 py-3">
          Request Assistance
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link
          href="/track"
          className="btn border border-white/30 bg-[#183D2B] px-6 py-3 text-[#FFFFFF] hover:border-[#D5B66A]"
        >
          Track Request Status
        </Link>
      </CtaBand>
    </>
  );
}
