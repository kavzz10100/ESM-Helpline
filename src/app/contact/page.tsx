import type { Metadata } from "next";
import Link from "next/link";
import { Mail, Phone } from "lucide-react";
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
  description:
    `Contact ${SITE_NAME} in Polur, Tiruvannamalai, Tamil Nadu or online for ex-servicemen pension help, SPARSH DLC guidance, and ECHS documentation support.`,
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    title: `Contact Us | Veteran Support & Enquiry Desk | ${SITE_NAME}`,
    description:
      `Contact ${SITE_NAME} in Polur, Tiruvannamalai, Tamil Nadu or online for ex-servicemen pension help, SPARSH DLC guidance, and ECHS documentation support.`,
    images: [{ url: "/banners/contact-desk.webp", width: 1600, height: 900, alt: `Contact ${SITE_NAME} Support Desk` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `Contact Us | Veteran Support & Enquiry Desk | ${SITE_NAME}`,
    description:
      `Contact ${SITE_NAME} in Polur, Tiruvannamalai, Tamil Nadu or online for ex-servicemen pension help, SPARSH DLC guidance, and ECHS documentation support.`,
    images: ["/banners/contact-desk.webp"],
  },
};

export default function Contact() {
  const c = site.contact;

  const contactMethods = [
    c.phone && {
      tag: "Direct Call",
      label: "Helpline Line",
      value: c.phoneDisplay ?? c.phone,
      sub: "Telephone guidance enquiries",
      href: `tel:${c.phone}`,
      actionLabel: "Call Desk",
    },
    c.whatsapp && {
      tag: "Quick Support",
      label: "WhatsApp Direct",
      value: c.whatsappDisplay,
      sub: "Text assistance & document guidance",
      href: `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`,
      actionLabel: "Chat on WhatsApp",
    },
    c.email && {
      tag: "Inquiries",
      label: "Email",
      value: c.email,
      sub: "For written enquiries",
      href: `mailto:${c.email}`,
      actionLabel: "Send Email",
    },
    site.social?.["WhatsApp Group"] && {
      tag: "Veteran Network",
      label: "Join ESM Network Connect",
      value: "Official WhatsApp Group",
      sub: "Daily pension, SPARSH & welfare announcements",
      href: site.social["WhatsApp Group"],
      actionLabel: "Join ESM Network Connect",
    },
    site.social?.Facebook && {
      tag: "Community",
      label: "Facebook Page",
      value: `${SITE_NAME} on Facebook`,
      sub: "Community updates & veteran outreach",
      href: site.social.Facebook,
      actionLabel: "Visit Facebook",
    },
    site.social?.Instagram && {
      tag: "Community",
      label: "Instagram Updates",
      value: `${SITE_NAME} on Instagram`,
      sub: "Public circulars & awareness posts",
      href: site.social.Instagram,
      actionLabel: "Follow on Instagram",
    },
  ].filter(Boolean) as {
    tag: string;
    label: string;
    value: string;
    sub: string;
    href: string;
    actionLabel: string;
  }[];

  return (
    <>
      <PageHero
        eyebrow="Helpdesk & Support Channels"
        title="Contact & Support Directory"
        description="Direct touchpoints for ex-servicemen, widows, and dependents seeking pension clarity and welfare assistance."
        image="/banners/contact-desk.webp"
        imageAlt="Indian veteran welfare helpdesk advisor assisting a senior veteran with pension documents"
        imagePosition="70% 25%"
        overlayStrength="strong"
        breadcrumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
      />

      <div className="container-x pb-16 pt-10 sm:pb-20 sm:pt-14">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
          
          {/* Main Channels Column */}
          <section aria-labelledby="channels-heading" className="min-w-0 space-y-6">
            <div className="rounded-3xl border border-[#E5DEC7] bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-1 border-b border-[#EFEBE0] pb-5">
                <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#8C6215]">
                  Communication Lines
                </span>
                <h2 id="channels-heading" className="font-heading text-2xl font-bold text-[#202A24] sm:text-3xl">
                  Direct Helpline Touchpoints
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Select a contact method when available, or send an enquiry through the form. Response times are not guaranteed.
                </p>
              </div>

              {contactMethods.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {contactMethods.map((m) => (
                    <div
                      key={m.label}
                      className="group flex min-w-0 flex-col justify-between rounded-2xl border border-[#E5E9E1] bg-[#F7F8F2] p-5 transition-all duration-200 hover:border-[#D5B66A] hover:bg-white hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          {m.label.includes("Instagram") ? (
                            <InstagramBrandIcon className="h-11 w-11 shrink-0" />
                          ) : m.label.includes("Facebook") ? (
                            <FacebookBrandIcon className="h-11 w-11 shrink-0" />
                          ) : m.label.includes("WhatsApp") || m.label.includes("Connect") ? (
                            <WhatsAppBrandIcon className="h-11 w-11 shrink-0" />
                          ) : (
                            <span
                              className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${
                                m.label.includes("Email") ? "bg-[#3976C5]" : "bg-[#183D2B]"
                              }`}
                            >
                              {m.label.includes("Email") ? (
                                <Mail className="h-5 w-5" aria-hidden="true" />
                              ) : (
                                <Phone className="h-5 w-5" aria-hidden="true" />
                              )}
                            </span>
                          )}
                          <span className="rounded-full bg-white px-2.5 py-1 text-sm font-bold tracking-wide uppercase text-[#8C6215] border border-[#E4DEC9]">
                            {m.tag}
                          </span>
                        </div>
                        <p className="mt-3 text-xs font-semibold text-muted uppercase tracking-wider">
                          {m.label}
                        </p>
                        <p className="mt-1 break-words font-heading text-lg font-bold text-[#202A24]">
                          {m.value}
                        </p>
                        <p className="mt-1 text-xs text-muted leading-relaxed">
                          {m.sub}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#EFEBE0]">
                        <a
                          href={m.href}
                          target={m.href.startsWith("http") ? "_blank" : undefined}
                          rel={m.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="inline-flex min-h-11 items-center text-sm font-bold text-[#183D2B] group-hover:text-[#10291D] underline underline-offset-4"
                        >
                          {m.actionLabel} &rarr;
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-[#E5E9E1] bg-[#F7F8F2] p-8 text-center">
                  <p className="text-base text-muted">
                    No confirmed phone, messaging, or email contact is currently listed. You can submit an online assistance request; response times are not guaranteed.
                  </p>
                </div>
              )}

              {/* Online Written Enquiry Form */}
              <div className="mt-8 pt-8 border-t border-[#EFEBE0]">
                <div className="mb-5">
                  <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#8C6215]">
                    Direct Written Query
                  </span>
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-[#202A24] mt-0.5">
                    Send an Enquiry to Our Welfare Desk
                  </h3>
                  <p className="text-xs text-muted mt-1">
                    Have a specific question regarding pension migration, OROP, or state schemes? Drop us a message below.
                  </p>
                </div>
                <ContactEnquiryForm />
              </div>

              {/* Local Desk Information */}
              <div className="mt-6 rounded-2xl border border-[#E5E9E1] bg-[#F7F8F2] p-5 sm:p-6">
                <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#8C6215]">
                  Local Guidance Desk
                </span>
                <h3 className="mt-1 text-lg font-bold text-[#202A24]">
                  Polur &amp; Tiruvannamalai Veteran Assistance
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2B3B2B]">
                  Originating in {CONTACT.address}, {SITE_NAME} assists ex-servicemen and
                  Veer Naris across Tiruvannamalai district, neighbouring Tamil Nadu districts,
                  and across India with Zila Sainik Welfare Office, SPARSH, and ECHS queries.
                </p>
                {c.hours && (
                  <p className="mt-2 text-xs font-semibold text-muted">
                    Hours: <span className="text-[#202A24]">{c.hours}</span>
                  </p>
                )}
              </div>
            </div>
          </section>

          {/* Quick Request & Status Sidebar */}
          <aside aria-labelledby="callback-heading" className="min-w-0 space-y-6">
            <div className="rounded-3xl bg-[#10291D] p-7 text-white shadow-xl sm:p-8">
              <span className="inline-block rounded-full bg-[#D5B66A] px-3 py-1 text-sm font-bold uppercase tracking-wide text-[#10291D]">
              Assistance
              </span>

              <h2 id="callback-heading" className="mt-4 font-serif text-2xl font-bold text-white sm:text-3xl">
                Need Fast Guidance?
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#E1EAD8]">
              Submit a request for guidance on a pension, life certificate, ECHS card, or other welfare procedure. Response times and outcomes are not guaranteed.
              </p>

              <div className="my-6 border-t border-white/15" />

              <div className="space-y-3">
                <Link
                  href="/request"
                  className="btn-glossy min-h-11 w-full px-6 py-3.5 text-center text-sm font-bold uppercase tracking-wider"
                >
                  Request Assistance
                </Link>

                <Link
                  href="/track"
                  className="flex w-full items-center justify-center rounded-xl border border-white/30 px-6 py-3 text-center text-sm font-semibold text-white transition-all hover:bg-white/10"
                >
                  Track Existing Request
                </Link>
              </div>

            </div>

            <div className="rounded-3xl border border-[#E5E9E1] bg-[#F7F8F2] p-6 shadow-sm">
              <h3 className="font-heading text-lg font-bold text-[#202A24]">Important Notice</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                ESM Network is independent and is not a government department. Official applications and decisions are handled by the relevant authorities. Confirm any applicable charges with the responsible provider.
              </p>
            </div>
          </aside>
        </div>

        <PageFAQs
          title="FAQs about contacting ESM Network"
          items={[
            { q: "How can I contact ESM Network?", a: "Use a contact method listed above when available, or submit an assistance request through the website." },
            { q: "Can I request help with an ex-servicemen welfare service?", a: "Yes. Select the relevant service on the Request Assistance page and provide your contact details so we can respond." },
            { q: "Does ESM Network provide emergency response?", a: "No. For emergencies, contact local emergency services. This helpline provides guidance on the welfare services listed on this website." },
          ]}
        />
        <div className="mt-10">{independentNotice}</div>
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