import type { Metadata } from "next";
import Link from "next/link";
import {
  HelpCircle,
  ShieldCheck,
  Phone,
  MessageCircle,
  FileText,
  Clock,
  ArrowRight,
  Info,
} from "lucide-react";
import TrackForm from "@/components/TrackForm";
import PageHero from "@/components/PageHero";
import { ORDERED_STAGES, getStageDetails } from "@/lib/requestStages";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Track Your Request | Live Assistance Timeline",
  description:
    "Check the real-time progress and live stage of your veteran assistance request securely using your Request ID and mobile verification.",
  robots: { index: false, follow: false },
};

export default function Track() {
  const stageList = ORDERED_STAGES.map((key) => getStageDetails(key));

  return (
    <>
      <PageHero
        eyebrow="Live Case Status"
        title="Track Your Request"
        description="Check the live status and 7-stage progress roadmap of your assistance request."
        image="/banners/track-status.jpg"
        imageAlt="Open defence service pension register, brass fountain pen, and olive folder on a desk mat"
        imagePosition="68% 50%"
        overlayStrength="light"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Track Request" }]}
      />

      <div className="container-x pb-14 pt-10 sm:pb-16 sm:pt-14 lg:pb-24">
        <div className="grid items-start gap-8 lg:grid-cols-12">
          {/* Main Track Form & Result Section (7 columns) */}
          <div className="lg:col-span-7 space-y-6">
            <TrackForm />

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 rounded-2xl border border-brand-100 bg-white p-5 text-sm sm:text-base text-muted shadow-card">
              <div className="flex items-center gap-3">
                <HelpCircle className="h-5 w-5 text-brand-700 shrink-0" />
                <span>Cannot find your Request ID? Check the SMS or WhatsApp acknowledgement sent upon submission.</span>
              </div>
              <Link href="/contact" className="btn btn-outline btn-sm shrink-0 no-underline font-semibold">
                Contact Desk
              </Link>
            </div>
          </div>

          {/* Right Column: 7 Official Request Stages Guide & Support (5 columns) */}
          <aside aria-labelledby="help" className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-brand-100 bg-white p-6 sm:p-8 shadow-card">
              <div className="flex items-center gap-3 mb-5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brass-50 text-brass-700">
                  <HelpCircle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-brass-700">Transparency</span>
                  <h2 id="help" className="font-serif text-xl sm:text-2xl font-bold text-ink">
                    The 7 Request Stages Explained
                  </h2>
                </div>
              </div>
              <p className="text-xs sm:text-sm text-muted mb-4 leading-relaxed">
                Every request submitted to ESM Helpline Polur passes through a structured workflow to ensure thoroughness and confidentiality.
              </p>

              <dl className="divide-y divide-brand-100 text-sm">
                {stageList.map((st) => (
                  <div key={st.key} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="flex items-center gap-2 font-bold text-ink">
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-800 text-[11px] font-bold text-white font-mono">
                        {st.step}
                      </span>
                      <span>{st.label}</span>
                    </dt>
                    <dd className="mt-1 pl-7 text-xs sm:text-sm text-muted leading-relaxed">
                      {st.description}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Privacy & Authorization Notice */}
            <div className="rounded-2xl border border-brand-200 bg-brand-50/70 p-5 text-xs sm:text-sm text-brand-900 space-y-2">
              <div className="flex items-center gap-2 font-bold">
                <ShieldCheck className="h-4 w-4 text-brand-700 shrink-0" />
                <span>Strict Applicant Privacy Policy</span>
              </div>
              <p className="text-muted leading-relaxed">
                • Request lookup requires exact match of both the Request ID and registered Mobile Number.<br />
                • Internal volunteer notes, case audit logs, and other applicants&apos; requests are strictly protected and never displayed publicly.<br />
                • Registered users can also sign in to their personal <Link href="/dashboard" className="font-bold underline text-brand-900">Veteran Dashboard</Link> to view all historical requests simultaneously.
              </p>
            </div>

            {/* Helpline Emergency Contact Box */}
            <div className="rounded-2xl border border-brand-100 bg-paper p-5 sm:p-6 shadow-sm">
              <h3 className="font-bold text-ink text-base mb-2">Need Immediate Welfare Assistance?</h3>
              <p className="text-xs sm:text-sm text-muted mb-4 leading-relaxed">
                Our retired military volunteer coordinators are available to answer queries regarding pension, life certificates, and ECHS.
              </p>
              <div className="flex flex-col gap-2.5">
                {site.contact.phone && (
                  <a
                    href={`tel:${site.contact.phone.replace(/\D/g, "")}`}
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-brand-800 px-4 py-2 text-sm font-bold text-white hover:bg-brand-900 transition-colors no-underline"
                  >
                    <Phone className="h-4 w-4" />
                    <span>Call {site.contact.phone}</span>
                  </a>
                )}
                {site.contact.whatsapp && (
                  <a
                    href={`https://wa.me/${site.contact.whatsapp.replace(/\D/g, "")}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-brand-300 bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-50 transition-colors no-underline"
                  >
                    <MessageCircle className="h-4 w-4 text-emerald-600" />
                    <span>WhatsApp Helpdesk</span>
                  </a>
                )}
                <Link
                  href="/contact"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-brand-300 bg-white px-4 py-2 text-sm font-semibold text-ink hover:bg-brand-50 transition-colors no-underline"
                >
                  <ArrowRight className="h-4 w-4 text-brand-700" />
                  <span>Send Welfare Enquiry</span>
                </Link>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
