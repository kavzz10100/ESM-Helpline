import Link from "next/link";
import Image from "next/image";
import {
  ExternalLink,
  Facebook,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  ShieldCheck,
  Youtube,
} from "lucide-react";
import { site } from "@/lib/site";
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
    "inline-flex py-1 text-sm leading-snug text-[#F7F8F2]/85 hover:text-[#D5B66A] no-underline hover:no-underline transition-colors duration-200";

  const SocialIcon = ({ name }: { name: string }) => {
    if (name === "Instagram")
      return <Instagram className="h-5 w-5" aria-hidden="true" />;
    if (name === "Facebook")
      return <Facebook className="h-5 w-5" aria-hidden="true" />;
    if (name === "YouTube")
      return <Youtube className="h-5 w-5" aria-hidden="true" />;
    if (name.startsWith("WhatsApp"))
      return <MessageCircle className="h-5 w-5" aria-hidden="true" />;
    return <ExternalLink className="h-5 w-5" aria-hidden="true" />;
  };

  return (
    <footer className="bg-[#10291D] text-[#F7F8F2] border-t border-[#294B38] [&_a]:no-underline [&_a:hover]:no-underline">
      <div className="container-x grid gap-8 py-12 sm:grid-cols-2 lg:grid-cols-[1.05fr_0.9fr_1.25fr_0.9fr] lg:gap-10 lg:py-16">
        {/* Col 1: Organisation Introduction */}
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3 no-underline hover:no-underline">
            <Image
              src="/logo.png"
              alt="ESM Helpline Polur Logo"
              width={80}
              height={80}
              className="h-14 w-auto max-w-[70px] object-contain sm:h-16"
            />
            <div>
              <p className="font-heading text-xl sm:text-2xl font-extrabold text-white leading-tight">
                {site.name}
              </p>
              <p className="text-xs font-semibold tracking-wide text-[#D5B66A] mt-1">
                We Support Our Veterans
              </p>
              <p className="text-[11px] font-medium text-[#F7F8F2]/75 mt-0.5">
                Your Welfare, Our Mission
              </p>
            </div>
          </Link>
          <p className="text-sm leading-relaxed text-[#F7F8F2]/80">
            An independent, non-governmental assistance initiative for Indian Army, Navy, Air Force,
            and CAPF/CRPF Ex-Servicemen, Veer Naris, and their families, with guidance on
            SPARSH defence pensions, life certificates, ECHS healthcare, and
            record corrections.
          </p>
          {socials.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#D5B66A] mb-2.5">
                Connect With Us
              </p>
              <ul className="flex flex-wrap gap-2.5">
                {socials.map(([n, u]) => (
                  <li key={n}>
                    <a
                      aria-label={n}
                      title={n}
                      href={u}
                      rel="noopener noreferrer"
                      target="_blank"
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#294B38] bg-[#183D2B] text-white no-underline hover:no-underline transition-all hover:border-[#D5B66A] hover:bg-[#D5B66A] hover:text-[#10291D]"
                    >
                      <SocialIcon name={n} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Col 2: Important Service Links */}
        <div>
          <p className="font-heading text-base font-bold uppercase tracking-wider text-[#D5B66A] border-b border-[#294B38] pb-2.5">
            Important Services
          </p>
          <ul className="mt-3.5 space-y-1.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Quick Navigation (2-column parallel grid) */}
        <div>
          <p className="font-heading text-base font-bold uppercase tracking-wider text-[#D5B66A] border-b border-[#294B38] pb-2.5">
            Quick Links
          </p>
          <ul className="mt-3.5 grid grid-cols-2 gap-x-4 gap-y-1.5">
            {quickLinks.map((q) => (
              <li key={q.href}>
                <Link href={q.href} className={link}>
                  {q.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 4: Contact Information */}
        <div className="space-y-3.5">
          <p className="font-heading text-base font-bold uppercase tracking-wider text-[#D5B66A] border-b border-[#294B38] pb-2.5">
            Contact &amp; Support
          </p>
          <ul className="space-y-3 text-sm text-[#F7F8F2]/85">
            {site.contact.email && (
              <li className="flex items-start gap-2.5">
                <Mail className="h-5 w-5 shrink-0 text-[#D5B66A] mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#F7F8F2]/85 font-semibold">Email</span>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-[#F7F8F2] hover:text-[#D5B66A] no-underline hover:no-underline transition-colors"
                  >
                    {site.contact.email}
                  </a>
                </div>
              </li>
            )}
            {site.contact.address && (
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 shrink-0 text-[#D5B66A] mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#F7F8F2]/85 font-semibold">Address</span>
                  <span>{site.contact.address}</span>
                </div>
              </li>
            )}
            {site.contact.phone && (
              <li className="flex items-start gap-2.5">
                <Phone className="h-5 w-5 shrink-0 text-[#D5B66A] mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#F7F8F2]/85 font-semibold">Direct Helpline</span>
                  <a
                    href={`tel:${site.contact.phone}`}
                    className="text-[#F7F8F2] hover:text-[#D5B66A] no-underline hover:no-underline transition-colors"
                  >
                    {site.contact.phone}
                  </a>
                </div>
              </li>
            )}
            {site.contact.hours && (
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="h-5 w-5 shrink-0 text-[#D5B66A] mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-[#F7F8F2]/85 font-semibold">Contact hours</span>
                  <span>{site.contact.hours}</span>
                </div>
              </li>
            )}
          </ul>
          <div className="pt-2">
            <Link
              href="/request"
              className="btn-brass inline-flex w-full min-h-[44px] px-4 py-2.5 text-xs font-bold text-center justify-center uppercase tracking-wider no-underline hover:no-underline"
            >
              Request Assistance
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-[#294B38] bg-[#0B1E15]">
        <div className="container-x flex flex-col gap-3 py-5 text-xs text-[#F7F8F2]/85 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved. Independent volunteer initiative.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-[#D5B66A] no-underline hover:no-underline transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-[#F7F8F2]/60">•</span>
            <Link href="/terms" className="hover:text-[#D5B66A] no-underline hover:no-underline transition-colors">
              Terms of Service
            </Link>
            <span aria-hidden="true" className="text-[#F7F8F2]/60">•</span>
            <Link href="/faqs" className="hover:text-[#D5B66A] no-underline hover:no-underline transition-colors">
              FAQs
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
