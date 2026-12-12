import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, FileQuestion, Home, Phone, Shield } from "lucide-react";

export const metadata: Metadata = {
  title: "Page Not Found (404) | ESM Helpline Polur",
  description: "The page you are looking for could not be found. Explore our ex-servicemen welfare services, state schemes directory, or contact our helpline.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <div className="container-x section min-h-[60vh] flex flex-col items-center justify-center text-center">
      <div className="max-w-2xl mx-auto rounded-3xl border border-brand-100 bg-white p-8 sm:p-12 shadow-card">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-brand-50 text-brand-800 mb-6">
          <FileQuestion className="h-8 w-8" aria-hidden="true" />
        </span>
        <span className="block text-sm font-bold uppercase tracking-wider text-brass-700">Error 404</span>
        <h1 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-ink">
          Page Not Found
        </h1>
        <p className="mt-4 text-base sm:text-lg leading-relaxed text-muted">
          The page or resource you requested is not available. It may have been moved, renamed, or updated under our new service directory.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className="btn btn-glossy">
            <Home className="h-4 w-4" aria-hidden="true" />
            Return Home
          </Link>
          <Link href="/services" className="btn btn-outline text-brand-900 border-brand-300 hover:bg-brand-50">
            <Shield className="h-4 w-4" aria-hidden="true" />
            Explore Services
          </Link>
          <Link href="/contact" className="btn btn-ghost text-brand-900 hover:bg-brand-50">
            <Phone className="h-4 w-4" aria-hidden="true" />
            Contact Help Desk
          </Link>
        </div>

        <div className="mt-10 border-t border-brand-100 pt-6 text-left">
          <p className="text-xs font-bold uppercase tracking-wider text-muted mb-3">Popular Welfare Services:</p>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm">
            <li>
              <Link href="/services/life-certificate" className="font-semibold text-brand-800 hover:underline">
                • SPARSH Life Certificate Guide
              </Link>
            </li>
            <li>
              <Link href="/services/initiate-family-pension" className="font-semibold text-brand-800 hover:underline">
                • Defence Family Pension Initiation
              </Link>
            </li>
            <li>
              <Link href="/services/echs-card" className="font-semibold text-brand-800 hover:underline">
                • 64KB ECHS Smart Card Guide
              </Link>
            </li>
            <li>
              <Link href="/services/death-report" className="font-semibold text-brand-800 hover:underline">
                • Report Pensioner Demise on SPARSH
              </Link>
            </li>
            <li>
              <Link href="/services/name-dob-correction-nok" className="font-semibold text-brand-800 hover:underline">
                • Next of Kin Name &amp; DOB Correction
              </Link>
            </li>
            <li>
              <Link href="/state-wise-welfare" className="font-semibold text-brand-800 hover:underline">
                • State-Wise Welfare Directory (36 States)
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
