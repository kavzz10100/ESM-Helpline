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
    "inline-flex py-1 text-sm leading-snug text-[#FAF8F5]/90 hover:text-[#C59B27] no-underline hover:no-underline transition-colors duration-200";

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
    <footer className="bg-[#1F351E] text-[#FAF8F5] border-t border-[#C59B27]/30 [&_a]:no-underline [&_a:hover]:no-underline">
      <div className="container-x grid gap-8 py-10 sm:grid-cols-2 lg:grid-cols-[1.05fr_0.9fr_1.25fr_0.9fr] lg:gap-10 lg:py-14">
        {/* Col 1: Organisation Introduction */}
        <div className="space-y-4 sm:col-span-2 lg:col-span-1">
          <Link href="/" className="inline-flex items-center gap-3 no-underline hover:no-underline">
            <Image
              src="/logo.png"
              alt="ESM Helpline Logo"
              width={80}
              height={80}
              className="h-14 w-auto max-w-[70px] object-contain sm:h-16"
            />
            <div>
              <p className="font-serif text-xl sm:text-2xl font-bold text-white leading-tight">
                {site.name}
              </p>
              <p className="text-xs font-semibold tracking-wide text-brass-300 mt-1">
                We Support Our Veterans
              </p>
              <p className="text-[11px] font-medium text-brass-200/90 mt-0.5">
                Your Welfare, Our Mission
              </p>
            </div>
          </Link>
          <p className="text-sm leading-relaxed text-paper/85">
            An independent, non-governmental assistance initiative for Indian
            Ex-Servicemen, Veer Naris, and their families, with information about
            SPARSH defence pensions, life certificates, ECHS healthcare, and
            record corrections.
          </p>
          {socials.length > 0 && (
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-brass-300 mb-2.5">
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
                      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white no-underline hover:no-underline transition-all hover:border-brass-300 hover:bg-brass-300 hover:text-brand-900"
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
          <p className="font-serif text-lg font-bold text-white border-b border-white/15 pb-2">
            Important Services
          </p>
          <ul className="mt-3 space-y-1.5">
            {services.map((s) => (
              <li key={s.slug}>
                <Link href={`/services/${s.slug}`} className={link}>
                  {s.title}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Col 3: Quick Navigation */}
        <div>
          <p className="font-serif text-lg font-bold text-[#FAF8F5] border-b border-[#C59B27]/30 pb-2">
            Quick Links
          </p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1.5">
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
          <p className="font-serif text-lg font-bold text-white border-b border-white/15 pb-2">
            Contact &amp; Support
          </p>
          <ul className="space-y-3 text-sm text-paper/90">
            {site.contact.email && (
              <li className="flex items-start gap-2.5">
                <Mail className="h-5 w-5 shrink-0 text-brass-300 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-paper/70 font-semibold">Email</span>
                  <a
                    href={`mailto:${site.contact.email}`}
                    className="text-paper hover:text-brass-300 no-underline hover:no-underline transition-colors"
                  >
                    {site.contact.email}
                  </a>
                </div>
              </li>
            )}
            {site.contact.address && (
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 shrink-0 text-brass-300 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-paper/70 font-semibold">Address</span>
                  <span>{site.contact.address}</span>
                </div>
              </li>
            )}
            {site.contact.phone && (
              <li className="flex items-start gap-2.5">
                <Phone className="h-5 w-5 shrink-0 text-brass-300 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-paper/70 font-semibold">Direct Helpline</span>
                  <a
                    href={`tel:${site.contact.phone}`}
                    className="text-paper hover:text-brass-300 no-underline hover:no-underline transition-colors"
                  >
                    {site.contact.phone}
                  </a>
                </div>
              </li>
            )}
            {site.contact.hours && (
              <li className="flex items-start gap-2.5">
                <ShieldCheck className="h-5 w-5 shrink-0 text-brass-300 mt-0.5" aria-hidden="true" />
                <div>
                  <span className="block text-xs text-paper/70 font-semibold">Contact hours</span>
                  <span>{site.contact.hours}</span>
                </div>
              </li>
            )}
          </ul>
          <div className="pt-2">
            <Link
              href="/request"
              className="btn-glossy inline-flex w-full min-h-[42px] px-4 py-2 text-xs font-bold text-center justify-center uppercase tracking-wider no-underline hover:no-underline"
            >
              Request Assistance
            </Link>
          </div>
        </div>
      </div>

      {/* Bottom Bar: Copyright, Legal & Disclaimer */}
      <div className="border-t border-white/15 bg-black/20">
        <div className="container-x flex flex-col gap-3 py-5 text-xs text-paper/80 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. All rights reserved. Independent volunteer initiative.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link href="/privacy" className="hover:text-brass-300 no-underline hover:no-underline transition-colors">
              Privacy Policy
            </Link>
            <span aria-hidden="true" className="text-white/40">•</span>
            <Link href="/terms" className="hover:text-brass-300 no-underline hover:no-underline transition-colors">
              Terms of Service
            </Link>
            <span aria-hidden="true" className="text-white/40">•</span>
            <Link href="/faqs" className="hover:text-brass-300 no-underline hover:no-underline transition-colors">
              FAQs
            </Link>
          
          </div>
        </div>
      </div>
    </footer>
  );
}