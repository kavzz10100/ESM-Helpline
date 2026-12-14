import Link from "next/link";
import Image from "next/image";
import { ExternalLink } from "lucide-react";
import {
  FacebookBrandIcon,
  InstagramBrandIcon,
  WhatsAppBrandIcon,
  YouTubeBrandIcon,
} from "@/components/SocialBrandIcons";
import { CONTACT, SITE_NAME, TAGLINE, site } from "@/lib/site";
import { services } from "@/lib/services";

const quickLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/services", label: "All Services" },
  { href: "/echs-locator", label: "ECHS Polyclinic Locator" },
  { href: "/document-checklist", label: "Document Checklist" },
  { href: "/welfare", label: "State Welfare Directory" },
  { href: "/updates", label: "Welfare Updates & Circulars" },
  { href: "/veteran-jobs", label: "Veteran Jobs & Resettlement" },
  { href: "/eligibility-checker", label: "Eligibility Checker" },
  { href: "/blog", label: "Blog & Guides" },
  { href: "/faqs", label: "FAQs" },
  { href: "/track", label: "Track Request" },
  { href: "/contact", label: "Contact Us" },
];

export default function Footer() {
  const socials = Object.entries(site.social).filter(([, v]) => v) as [
    string,
    string
  ][];

  const link =
    "nav-link-glass inline-flex min-h-[36px] items-center py-1 text-sm leading-snug text-[#F7F8F2]/90 hover:text-[#E6CB84] transition-colors duration-200";

  const SocialIcon = ({ name }: { name: string }) => {
    if (name === "Instagram")
      return <InstagramBrandIcon className="h-6 w-6" />;
    if (name === "Facebook")
      return <FacebookBrandIcon className="h-6 w-6" />;
    if (name === "YouTube")
      return <YouTubeBrandIcon className="h-6 w-6" />;
    if (name.startsWith("WhatsApp"))
      return <WhatsAppBrandIcon className="h-6 w-6" />;
    return <ExternalLink className="h-5 w-5 text-[#E6CB84]" aria-hidden="true" />;
  };

  return (
    <footer className="border-t border-[#294B38] bg-[#10291D] pb-16 text-[#F7F8F2] md:pb-0 [&_a]:no-underline [&_a:hover]:no-underline">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.05fr_0.9fr_1.2fr_0.95fr] lg:gap-10 lg:py-16">
        {/* Col 1: Organisation Introduction */}
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <Link href="/" className="nav-link-glass inline-flex items-center gap-3">
            <Image
              src="/logo.png"
              alt={`${SITE_NAME} emblem`}
              width={64}
              height={64}
              sizes="64px"
              className="h-14 w-auto max-w-[64px] object-contain sm:h-16"
            />
            <div>
              <p className="font-heading text-xl font-extrabold leading-tight text-white sm:text-2xl">
                {SITE_NAME}
              </p>
              <p className="mt-1 text-xs font-semibold tracking-wide text-[#E6CB84]">
                {TAGLINE}
              </p>
            </div>
          </Link>
          <p className="text-sm leading-relaxed text-[#F7F8F2]/90">
            An independent, non-government initiative supporting Indian Army, Navy,
            Air Force, and CAPF/CRPF ex-servicemen, Veer Naris, and families with
            SPARSH pension guidance, digital life certificates, ECHS cards, and
            state Sainik Board directories.
          </p>
          {socials.length > 0 && (
            <div>
              <p className="mb-2.5 text-xs font-bold uppercase tracking-wider text-[#E6CB84]">
                Connect With Us
              </p>
              <ul className="flex flex-wrap gap-2.5">
                {socials.map(([n, u]) => (
                  <li key={n}>
                    <a
                      aria-label={n === "WhatsApp Group" ? "Join ESM Network Connect" : n}
                      title={n === "WhatsApp Group" ? "Join ESM Network Connect" : n}
                      href={u}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 transition-all hover:scale-105 hover:border-[#E6CB84] hover:bg-white/20"
                    >
                      <SocialIcon name={n} />
                    </a>
                  </li>
                ))}
              </ul>
              {CONTACT.whatsappGroupUrl && (
                <a
                  href={CONTACT.whatsappGroupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#D5B66A]/45 bg-[#183D2B] px-3.5 py-2 text-xs font-bold text-white transition-colors hover:border-[#D5B66A] hover:bg-[#294B38]"
                >
                  <WhatsAppBrandIcon className="h-5 w-5 shrink-0" />
                  <span>Join ESM Network Connect</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#E6CB84]" aria-hidden="true" />
                </a>
              )}
            </div>
          )}
        </div>

        {/* Col 2: Important Service Links */}
        <div>
          <p className="border-b border-[#294B38] pb-2.5 font-heading text-base font-bold uppercase tracking-wider text-[#E6CB84]">
            Important Services
          </p>
          <ul className="mt-3.5 space-y-1.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={link}>
                  {s.shortTitle}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Quick Navigation */}
        <div>
          <p className="border-b border-[#294B38] pb-2.5 font-heading text-base font-bold uppercase tracking-wider text-[#E6CB84]">
            Quick Links
          </p>
          <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-1">
            {quickLinks.map((q) => (
              <li key={q.href}>
                <Link href={q.href} className={link}>
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Contact & Support */}
        <div className="space-y-3.5">
          <p className="border-b border-[#294B38] pb-2.5 font-heading text-base font-bold uppercase tracking-wider text-[#E6CB84]">
            Contact &amp; Support
          </p>
          <p className="font-heading text-base font-bold text-white">
            {SITE_NAME} Guidance Desk
          </p>
          <ul className="space-y-3 text-sm text-[#F7F8F2]/90">
            <li>
              <span className="block text-xs font-semibold text-[#E6CB84]">
                Local Guidance Desk
              </span>
              <span>{CONTACT.address}</span>
            </li>
            {CONTACT.email && (
              <li className="min-w-0">
                <span className="block text-xs font-semibold text-[#E6CB84]">
                  Email
                </span>
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="break-all text-[#F7F8F2] transition-colors hover:text-[#E6CB84]"
                >
                  {CONTACT.email}
                </a>
              </li>
            )}
            {CONTACT.phone && (
              <li>
                <span className="block text-xs font-semibold text-[#E6CB84]">
                  Phone / Call Desk
                </span>
                <a
                  href={`tel:${CONTACT.phone}`}
                  className="text-[#F7F8F2] transition-colors hover:text-[#E6CB84]"
                >
                  {CONTACT.phoneDisplay ?? CONTACT.phone}
                </a>
              </li>
            )}
            {CONTACT.whatsapp && (
              <li>
                <span className="block text-xs font-semibold text-[#E6CB84]">
                  WhatsApp Direct
                </span>
                <a
                  href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-0.5 inline-flex items-center gap-2 text-[#F7F8F2] transition-colors hover:text-[#E6CB84]"
                >
                  <WhatsAppBrandIcon className="h-4 w-4 shrink-0" />
                  <span>{CONTACT.whatsappDisplay}</span>
                </a>
              </li>
            )}
            <li>
              <span className="block text-xs font-semibold text-[#E6CB84]">
                Support Hours
              </span>
              <span>
                {CONTACT.hours ??
                  "Online enquiries accepted anytime via the request form."}
              </span>
            </li>
          </ul>
          <div className="pt-2">
            <Link
              href="/request"
              className="btn-brass inline-flex min-h-[46px] w-full items-center justify-center px-4 py-2.5 text-center text-xs font-bold uppercase tracking-wider"
            >
              Request Assistance
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#294B38] bg-[#0B1E15]">
        <div className="container-x flex flex-col gap-3 py-5 text-xs text-[#F7F8F2]/90 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. Independent, non-government initiative for Indian ex-servicemen and families.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="py-1 transition-colors hover:text-[#E6CB84]">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-[#F7F8F2]/60">&bull;</span>
            <Link href="/terms" className="py-1 transition-colors hover:text-[#E6CB84]">
              Terms of Service
            </Link>
            <span aria-hidden="true" className="text-[#F7F8F2]/60">&bull;</span>
            <Link href="/faqs" className="py-1 transition-colors hover:text-[#E6CB84]">
              FAQs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
