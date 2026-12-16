import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
} from "lucide-react";
import {
  FacebookBrandIcon,
  InstagramBrandIcon,
  WhatsAppBrandIcon,
} from "@/components/SocialBrandIcons";
import PageHero from "@/components/PageHero";
import { independentNotice, JsonLd } from "@/components/ui";
import { CONTACT, SITE_NAME, site } from "@/lib/site";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import PageFAQs from "@/components/PageFAQs";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us | Veteran Support & Enquiry Desk",
  description: `Contact ${SITE_NAME} in Polur, Tiruvannamalai, Tamil Nadu or online for ex-servicemen pension help, SPARSH DLC guidance, and ECHS documentation support.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    title: `Contact Us | Veteran Support & Enquiry Desk | ${SITE_NAME}`,
    description: `Contact ${SITE_NAME} in Polur, Tiruvannamalai, Tamil Nadu or online for ex-servicemen pension help, SPARSH DLC guidance, and ECHS documentation support.`,
    images: [
      {
        url: "/banners/contact-desk.webp",
        width: 1600,
        height: 900,
        alt: `Contact ${SITE_NAME} Support Desk`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact Us | Veteran Support & Enquiry Desk | ${SITE_NAME}`,
    description: `Contact ${SITE_NAME} in Polur, Tiruvannamalai, Tamil Nadu or online for ex-servicemen pension help, SPARSH DLC guidance, and ECHS documentation support.`,
    images: ["/banners/contact-desk.webp"],
  },
};

export default function Contact() {
  const c = site.contact;

  return (
    <>
      <PageHero
        eyebrow="Helpdesk & Support Channels"
        title="Contact & Support Directory"
        description="Direct touchpoints for ex-servicemen, Veer Naris, and dependents seeking pension clarity and welfare guidance."
        image="/banners/contact-desk.webp"
        imageAlt="Indian veteran welfare helpdesk advisor assisting a senior veteran with pension documents"
        imagePosition="70% 25%"
        overlayStrength="strong"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        primaryCta={{ label: "Request Assistance", href: "/request" }}
        secondaryCta={{ label: "Track Request", href: "/track" }}
      />

      <div className="bg-[#F5F4EC] pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="container-x space-y-10">
          {/* 1. Priority 3-Column Concierge Touchpoints */}
          <section aria-labelledby="priority-channels-heading">
            <div className="mb-5">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7A5D1E]">
                Direct Channels
              </span>
              <h2
                id="priority-channels-heading"
                className="mt-1 font-heading text-2xl font-bold text-[#183D2B] sm:text-3xl"
              >
                Choose Your Preferred Way to Reach Us
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {c.phone && (
                <div className="flex flex-col justify-between rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#183D2B] text-[#D8BC72]">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[#DDE3DB] bg-[#F5F4EC] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#7A5D1E]">
                        Voice Call
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#183D2B]">
                      Helpline Phone Desk
                    </h3>
                    <p className="mt-1 font-mono text-lg font-bold text-[#303A34]">
                      {c.phoneDisplay ?? c.phone}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B574E]">
                      Direct telephone guidance enquiries for veterans and families.
                    </p>
                  </div>
                  <a
                    href={`tel:${c.phone}`}
                    className="btn btn-outline btn-sm mt-5 w-full font-bold"
                  >
                    Call Support Desk
                  </a>
                </div>
              )}

              {c.whatsapp && (
                <div className="flex flex-col justify-between rounded-[14px] border border-[#294C38] bg-[#183D2B] p-6 text-white shadow-card">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#10291D]">
                        <WhatsAppBrandIcon className="h-6 w-6" />
                      </span>
                      <span className="rounded-full border border-[#D8BC72]/50 bg-[#10291D] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#D8BC72]">
                        Quick Messaging
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-white">
                      WhatsApp Direct &amp; Connect
                    </h3>
                    <p className="mt-1 font-mono text-lg font-bold text-[#D8BC72]">
                      {c.whatsappDisplay}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#F5F4EC]/85">
                      Message our guidance desk or join the ESM Network Connect community channel.
                    </p>
                  </div>
                  <div className="mt-5 flex flex-col gap-2">
                    <a
                      href={`https://wa.me/${c.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-brass btn-sm w-full font-bold"
                    >
                      Chat on WhatsApp
                    </a>
                    {site.social?.["WhatsApp Group"] && (
                      <a
                        href={site.social["WhatsApp Group"]}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center justify-center gap-1.5 rounded-[10px] border border-white/25 bg-[#10291D] px-3 py-1.5 text-xs font-semibold text-white hover:border-[#D8BC72]"
                      >
                        <span>Join ESM Network Connect</span>
                        <ExternalLink className="h-3 w-3" aria-hidden="true" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              {c.email && (
                <div className="flex flex-col justify-between rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card">
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="flex h-11 w-11 items-center justify-center rounded-[10px] bg-[#F5F4EC] text-[#183D2B]">
                        <Mail className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full border border-[#DDE3DB] bg-[#F5F4EC] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#7A5D1E]">
                        Written Email
                      </span>
                    </div>
                    <h3 className="mt-4 font-heading text-lg font-bold text-[#183D2B]">
                      Official Email Desk
                    </h3>
                    <p className="mt-1 break-all text-sm font-bold text-[#303A34]">
                      {c.email}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#4B574E]">
                      Send written questions, feedback, or non-sensitive documentation queries.
                    </p>
                  </div>
                  <a
                    href={`mailto:${c.email}`}
                    className="btn btn-outline btn-sm mt-5 w-full font-bold"
                  >
                    Send Email
                  </a>
                </div>
              )}
            </div>
          </section>

          {/* 2. Interactive Split Desk: Form (7 cols) + Concierge Info & Desk Details (5 cols) */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <section
              aria-labelledby="written-enquiry-heading"
              className="rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card sm:p-8 lg:col-span-7"
            >
              <div className="mb-6 border-b border-[#DDE3DB] pb-4">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7A5D1E]">
                  Online Support Desk
                </span>
                <h2
                  id="written-enquiry-heading"
                  className="mt-1 font-heading text-2xl font-bold text-[#183D2B]"
                >
                  Send a Written Enquiry
                </h2>
                <p className="mt-1 text-sm text-[#4B574E]">
                  Pick a quick topic below or describe your question. Receive an instant enquiry reference ID (<span className="font-mono font-semibold">ENQ-XXXXXX</span>).
                </p>
              </div>
              <ContactEnquiryForm />
            </section>

            <aside className="space-y-6 lg:col-span-5">
              {/* Guided Request & Tracking Box */}
              <div className="rounded-[14px] border border-[#294C38] bg-[#10291D] p-6 text-white shadow-card sm:p-7">
                <span className="inline-block rounded-full bg-[#D8BC72] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#10291D]">
                  Structured Case Help
                </span>
                <h2 className="mt-4 font-heading text-2xl font-bold text-white">
                  Need Step-by-Step Service Guidance?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#F5F4EC]/85">
                  For SPARSH, Digital Life Certificates, Family Pension, NOK Corrections, or ECHS Cards, use our 5-step guided request form to receive a trackable <span className="font-mono font-semibold">HLP-XXXXXXXX</span> reference.
                </p>
                <div className="mt-5 flex flex-col gap-2.5">
                  <Link href="/request" className="btn btn-brass w-full font-bold">
                    <span>Start Guided Request</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link
                    href="/track"
                    className="btn border border-white/25 bg-[#183D2B] w-full text-white hover:border-[#D8BC72]"
                  >
                    Track Existing Request
                  </Link>
                </div>
              </div>

              {/* Regional Desk & Community */}
              <div className="rounded-[14px] border border-[#DDE3DB] bg-white p-6 shadow-card space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#183D2B]" aria-hidden="true" />
                  <div>
                    <span className="text-xs font-bold uppercase tracking-wider text-[#7A5D1E]">
                      Local Guidance Desk
                    </span>
                    <h3 className="mt-0.5 font-heading text-lg font-bold text-[#183D2B]">
                      Polur &amp; Tiruvannamalai Desk
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#303A34]">
                      Originating in {CONTACT.address}, {SITE_NAME} assists ex-servicemen and Veer Naris across Tamil Nadu and pan-India with Zila Sainik Welfare Office, SPARSH, and ECHS queries.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 border-t border-[#DDE3DB] pt-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#183D2B]" aria-hidden="true" />
                  <p className="text-xs text-[#4B574E]">
                    <strong className="text-[#183D2B]">Support Hours:</strong>{" "}
                    {c.hours ?? "Online enquiries accepted anytime via the request and contact forms."}
                  </p>
                </div>

                {(site.social?.Facebook || site.social?.Instagram) && (
                  <div className="flex flex-wrap gap-2.5 border-t border-[#DDE3DB] pt-4">
                    {site.social.Facebook && (
                      <a
                        href={site.social.Facebook}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] px-3 py-2 text-xs font-bold text-[#183D2B] hover:border-[#D8BC72]"
                      >
                        <FacebookBrandIcon className="h-4 w-4" />
                        <span>Facebook</span>
                      </a>
                    )}
                    {site.social.Instagram && (
                      <a
                        href={site.social.Instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-[10px] border border-[#DDE3DB] bg-[#F5F4EC] px-3 py-2 text-xs font-bold text-[#183D2B] hover:border-[#D8BC72]"
                      >
                        <InstagramBrandIcon className="h-4 w-4" />
                        <span>Instagram</span>
                      </a>
                    )}
                  </div>
                )}
              </div>

              {/* Credential Safety Notice */}
              <div className="rounded-[14px] border border-[#D8BC72]/60 bg-[#FAF6EB] p-5 text-xs leading-relaxed text-[#303A34]">
                <p className="flex items-center gap-2 font-bold text-[#183D2B]">
                  <ShieldCheck className="h-4 w-4 text-[#7A5D1E]" aria-hidden="true" />
                  <span>Credential Safety &amp; Independence</span>
                </p>
                <p className="mt-1.5">
                  Never share banking PINs, passwords, or Aadhaar OTPs. ESM Network is an independent initiative and not an official Government of India office.
                </p>
              </div>
            </aside>
          </div>

          <PageFAQs
            title="FAQs about contacting ESM Network"
            items={[
              {
                q: "How can I contact ESM Network?",
                a: "Use a direct phone, WhatsApp, or email option above, or send a written enquiry through the online support desk form.",
              },
              {
                q: "Can I request help with an ex-servicemen welfare service?",
                a: "Yes. Select the relevant service on the Request Assistance page and follow the 5-step guided form so our team can respond.",
              },
              {
                q: "Does ESM Network provide emergency response?",
                a: "No. For emergencies, contact 112 or local emergency services. This helpline provides procedural guidance on the welfare services listed on this website.",
              },
            ]}
          />
          <div>{independentNotice}</div>
        </div>
      </div>

      <JsonLd
        data={[
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Contact", path: "/contact" },
          ]),
          webPageLd({
            name: "Contact ESM Network",
            description:
              "Direct touchpoints for ex-servicemen, widows, and dependents seeking pension clarity and welfare assistance.",
            path: "/contact",
            breadcrumbs: [
              { name: "Home", path: "/" },
              { name: "Contact", path: "/contact" },
            ],
          }),
        ]}
      />
    </>
  );
}
