import type { Metadata } from "next";
import Link from "next/link";
import { HelpCircle } from "lucide-react";
import TrackForm from "@/components/TrackForm";
import PageBanner from "@/components/PageBanner";

export const metadata: Metadata = { title: "Track Your Request", description: "Check the status of your assistance request.", robots: { index: false, follow: false } };

const statuses = [
  ["Received", "We have your request."],
  ["Being reviewed", "A volunteer is reading your request."],
  ["Waiting for your documents", "We need something from you to continue."],
  ["In progress", "We are guiding you through the formalities."],
  ["Completed", "The help you asked for is done."],
  ["Closed", "This request has been closed."],
];

export default function Track() {
  return (
    <>
      <PageBanner banner="track" overlap title="Track your request"
        lead="Enter the request ID you received and the mobile number you used."
        crumbs={[{ name: "Home", href: "/" }, { name: "Track Request" }]} />

      <div className="container-x relative z-10 -mt-12 pb-12 sm:-mt-14 sm:pb-16 lg:-mt-16 lg:pb-20">
        <div className="grid items-start gap-6 lg:grid-cols-[1.1fr_1fr] lg:gap-8">
          <div className="space-y-6">
            <TrackForm />
            <p className="rounded-2xl border border-brand-100 bg-white p-5 text-base leading-relaxed text-muted shadow-card sm:p-6">
              Can’t find your request ID? <Link href="/contact" className="font-semibold text-ink underline">Contact us</Link> and we will help you.
            </p>
          </div>

          <aside aria-labelledby="help" className="rounded-2xl border border-brand-100 bg-white p-6 shadow-lift sm:p-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-brass-50 text-brass-700"><HelpCircle className="h-5 w-5" aria-hidden="true" /></span>
              <h2 id="help" className="text-2xl">What the statuses mean</h2>
            </div>
            <dl className="mt-6 divide-y divide-brand-100">
              {statuses.map(([t, d]) => (
                <div key={t} className="py-3 first:pt-0 last:pb-0">
                  <dt className="font-semibold text-ink">{t}</dt>
                  <dd className="text-base text-muted">{d}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </>
  );
}
