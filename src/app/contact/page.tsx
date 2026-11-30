import type { Metadata } from "next";
import Link from "next/link";
import { Instagram, Mail, MessageCircle, Phone } from "lucide-react";
import PageBanner from "@/components/PageBanner";
import { independentNotice, JsonLd } from "@/components/ui";
import { site } from "@/lib/site";
import { breadcrumbLd, webPageLd } from "@/lib/jsonld";
import PageFAQs from "@/components/PageFAQs";
import { ContactEnquiryForm } from "@/components/ContactEnquiryForm";

export const metadata: Metadata = {
  title: "Contact Us | Ex-Servicemen Welfare & Support Desk",
  description: "Contact ESM Helpline via phone, WhatsApp, email, or online assistance form for guidance on defence pensions, SPARSH life certificates, and ECHS healthcare.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    url: "/contact",
    title: "Contact Us | Ex-Servicemen Welfare & Support Desk | ESM Helpline",
    description: "Contact ESM Helpline via phone, WhatsApp, email, or online assistance form for guidance on defence pensions, SPARSH life certificates, and ECHS healthcare.",
    images: [{ url: "/contact.png", width: 1974, height: 1210, alt: "Contact ESM Helpline Veteran Support Desk" }],
  },
};

export default function Contact() {
  const c = site.contact;

  const contactMethods = [
    c.phone && {
      tag: "Direct Call",
      label: "Helpline Line",
      value: c.phone,
      sub: "Mon - Sat, 9:00 AM to 6:00 PM",
      href: `tel:${c.phone}`,
      actionLabel: "Call Desk",
    },
    c.whatsapp && {
      tag: "Quick Support",
      label: "Official WhatsApp",
      value: c.whatsapp,
      sub: "Text assistance & document guidance",
      href: `https://wa.me/${c.whatsapp.replace(/\D/g, "")}`,
      actionLabel: "Chat on WhatsApp",
    },
    c.email && {
      tag: "Inquiries",
      label: "Official Email",
      value: c.email,
      sub: "For written queries & formal escalation",
      href: `mailto:${c.email}`,
      actionLabel: "Send Email",
    },
    site.social?.Instagram && {
      tag: "Community",
      label: "Instagram Updates",
      value: "@exarmyhelplineplr",
      sub: "Public circulars & awareness posts",
      href: site.social.Instagram,
      actionLabel: "Follow",
    },
    site.social?.["WhatsApp Group"] && {
      tag: "Veteran Network",
      label: "ESM Community Group",
      value: "Join WhatsApp Network",
      sub: "Daily pension & welfare announcements",
      href: site.social["WhatsApp Group"],
      actionLabel: "Join Group",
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
      <PageBanner
        banner="contact"
        overlap
        title="Contact & Support Directory"
        lead="Direct touchpoints for ex-servicemen, widows, and dependents seeking pension clarity and welfare assistance."
        crumbs={[{ name: "Home", href: "/" }, { name: "Contact" }]}
      />

      <div className="container-x relative z-10 -mt-10 pb-16 sm:-mt-14 sm:pb-20">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)] lg:items-start">
          
          {/* Main Channels Column */}
          <section aria-labelledby="channels-heading" className="min-w-0 space-y-6">
            <div className="rounded-3xl border border-[#E5DEC7] bg-white p-6 shadow-sm sm:p-8">
              <div className="flex flex-col gap-1 border-b border-[#EFEBE0] pb-5">
                <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#8C6215]">
                  Communication Lines
                </span>
                <h2 id="channels-heading" className="font-serif text-2xl font-bold text-[#162816] sm:text-3xl">
                  Contact ESM Helpline
                </h2>
                <p className="mt-1 text-sm text-muted">
                  Select your preferred channel below. We ensure inquiries are addressed by volunteers familiar with armed forces pension records.
                </p>
              </div>

              {contactMethods.length > 0 ? (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {contactMethods.map((m) => (
                    <div
                      key={m.label}
                      className="group flex min-w-0 flex-col justify-between rounded-2xl border border-[#E9E4D4] bg-[#FAF8F5] p-5 transition-all duration-200 hover:border-[#C28E26] hover:bg-white hover:shadow-md"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`flex h-11 w-11 items-center justify-center rounded-xl text-white ${
                            m.label.includes("Instagram")
                              ? "bg-gradient-to-br from-[#F58529] via-[#DD2A7B] to-[#8134AF]"
                              : m.label.includes("WhatsApp")
                                ? "bg-[#25D366]"
                                : m.label.includes("Email")
                                  ? "bg-[#3976C5]"
                                  : "bg-[#526847]"
                          }`}>
                            {m.label.includes("Instagram") ? <Instagram className="h-5 w-5" aria-hidden="true" /> :
                              m.label.includes("WhatsApp") ? <MessageCircle className="h-5 w-5" aria-hidden="true" /> :
                                m.label.includes("Email") ? <Mail className="h-5 w-5" aria-hidden="true" /> :
                                  <Phone className="h-5 w-5" aria-hidden="true" />}
                          </span>
                          <span className="rounded-full bg-white px-2.5 py-1 text-sm font-bold tracking-wide uppercase text-[#8C6215] border border-[#E4DEC9]">
                            {m.tag}
                          </span>
                        </div>
                        <dt className="mt-3 text-xs font-semibold text-muted uppercase tracking-wider">
                          {m.label}
                        </dt>
                        <dd className="mt-1 break-words font-serif text-lg font-bold text-[#162816]">
                          {m.value}
                        </dd>
                        <p className="mt-1 text-xs text-muted leading-relaxed">
                          {m.sub}
                        </p>
                      </div>

                      <div className="mt-5 pt-3 border-t border-[#EFEBE0]">
                        <a
                          href={m.href}
                          target={m.href.startsWith("http") ? "_blank" : undefined}
                          rel={m.href.startsWith("http") ? "noopener noreferrer" : undefined}
                          className="inline-flex min-h-11 items-center text-sm font-bold text-[#8C6215] group-hover:text-[#162816] underline underline-offset-4"
                        >
                          {m.actionLabel} &rarr;
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="mt-6 rounded-2xl border border-dashed border-[#D5CDC0] bg-[#FAF8F5] p-8 text-center">
                  <p className="text-base text-muted">
                    Official phone and messaging desks are being consolidated. Please initiate a digital request for prioritized callback.
                  </p>
                </div>
              )}

              {/* Online Written Enquiry Form */}
              <div className="mt-8 pt-8 border-t border-[#EFEBE0]">
                <div className="mb-5">
                  <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#8C6215]">
                    Direct Written Query
                  </span>
                  <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#162816] mt-0.5">
                    Send an Enquiry to Our Welfare Desk
                  </h3>
                  <p className="text-xs text-muted mt-1">
                    Have a specific question regarding pension migration, OROP, or state schemes? Drop us a message below.
                  </p>
                </div>
                <ContactEnquiryForm />
              </div>

              {/* Physical Office / Address block if present */}
              {c.address && (
                <div className="mt-6 rounded-2xl border border-[#E9E4D4] bg-[#FAF8F5] p-5 sm:p-6">
                  <span className="text-sm font-bold uppercase tracking-[0.14em] text-[#8C6215]">
                    Liaison Center
                  </span>
                  <h3 className="mt-1 text-lg font-bold text-[#162816]">Visit Our Desk</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#2B3B2B]">{c.address}</p>
                  {c.hours && (
                    <p className="mt-2 text-xs font-semibold text-muted">
                      Visiting Timings: <span className="text-[#162816]">{c.hours}</span>
                    </p>
                  )}
                </div>
              )}
            </div>
          </section>

          {/* Quick Request & Status Sidebar */}
          <aside aria-labelledby="callback-heading" className="min-w-0 space-y-6">
            <div className="rounded-3xl bg-[#162816] p-7 text-white shadow-xl sm:p-8">
              <span className="inline-block rounded-full bg-[#C28E26] px-3 py-1 text-sm font-bold uppercase tracking-wide text-[#162816]">
                Priority Support
              </span>

              <h2 id="callback-heading" className="mt-4 font-serif text-2xl font-bold text-white sm:text-3xl">
                Need Fast Guidance?
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-[#E1EAD8]">
                If your pension is delayed, life certificate rejected, or ECHS smart card needs immediate documentation check, skip dialing and submit an online request.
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

              <div className="mt-6 rounded-xl bg-white/5 p-4 border border-white/10">
                <div className="flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span className="text-xs font-semibold text-[#D1DFCA]">Average Response Time</span>
                </div>
                <p className="mt-1 text-xs text-white/70">
                  Volunteers review inquiries within 24–48 working hours.
                </p>
              </div>
            </div>

            <div className="rounded-3xl border border-[#E5DEC7] bg-[#FAF8F5] p-6 shadow-sm">
              <h3 className="font-serif text-lg font-bold text-[#162816]">Important Notice</h3>
              <p className="mt-2 text-xs leading-relaxed text-muted">
                ESM Helpline is an independent veteran support organization. We do not charge fees for advice or assistance forms. Official sanctions are processed strictly by defense record offices and PCDA/SPARSH.
              </p>
            </div>
          </aside>
        </div>

        <PageFAQs
          title="FAQs about contacting ESM Helpline"
          items={[
            { q: "How can I contact ESM Helpline?", a: "Use the email, Instagram or WhatsApp group links listed above, or submit an assistance request through the website." },
            { q: "Can I request help with an ex-servicemen welfare service?", a: "Yes. Select the relevant service on the Request Assistance page and provide your contact details so we can respond." },
            { q: "Does ESM Helpline provide emergency response?", a: "No. For emergencies, contact local emergency services. This helpline provides guidance on the welfare services listed on this website." },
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
            name: "Contact ESM Helpline",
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