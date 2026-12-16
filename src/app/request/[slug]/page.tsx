import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getRequestStaticParams, getServiceForRequestSlug } from "@/lib/services";
import PageHero from "@/components/PageHero";
import RequestForm from "@/components/RequestForm";
import { JsonLd } from "@/components/ui";
import { breadcrumbLd } from "@/lib/jsonld";

type P = { params: Promise<{ slug: string }> };
export const dynamicParams = false;
export function generateStaticParams() { return getRequestStaticParams(); }
export async function generateMetadata({ params }: P): Promise<Metadata> {
  const s = getServiceForRequestSlug((await params).slug);
  return { title: s ? `Request: ${s.shortTitle}` : "Request", robots: { index: false, follow: false }, alternates: { canonical: s ? `/services/${s.slug}` : undefined } };
}

export default async function RequestPage({ params }: P) {
  const s = getServiceForRequestSlug((await params).slug);
  if (!s) notFound();
  return (
    <>
      <PageHero
        eyebrow={`${s.category} · Guided Request`}
        title={`Request Assistance: ${s.shortTitle}`}
        description={s.summary}
        image={s.image || "/banners/contact-desk.webp"}
        imageAlt={`${s.title} — Indian veteran welfare assistance`}
        imagePosition="65% 30%"
        overlayStrength="strong"
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: s.shortTitle, href: `/services/${s.slug}` },
          { label: "Request Assistance" },
        ]}
      />
      <div className="bg-[#F5F4EC] py-10 sm:py-14">
        <div className="container-x">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.25fr)] lg:gap-10">
          <aside className="space-y-5 lg:sticky lg:top-28">
            <div className="overflow-hidden rounded-[14px] border border-[#DDE3DB] bg-white shadow-card">
              <Image
                src="/banners/login-veteran.webp"
                alt="Indian Armed Forces veteran and family reviewing welfare and pension documentation with a counselor"
                width={1600}
                height={900}
                sizes="(max-width: 1024px) 100vw, 40vw"
                priority
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="p-6">
                <h2 className="font-heading text-xl font-bold text-[#183D2B]">
                  Support for Veterans &amp; Families
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#303A34]">
                  Tell us what assistance you need. Response times are not guaranteed, and official decisions rest solely with defence authorities.
                </p>
              </div>
            </div>
            <div className="rounded-[14px] border border-[#DDE3DB] bg-white p-5 shadow-card">
              <h3 className="font-heading text-base font-bold text-[#183D2B]">
                Already Have a Reference Number?
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-[#4B574E]">
                Check status anytime using your <span className="font-mono font-semibold">HLP-XXXXXXXX</span> reference and mobile number.
              </p>
              <Link href="/track" className="btn btn-outline btn-sm mt-3 w-full font-semibold">
                Track Existing Request
              </Link>
            </div>
            <JsonLd
              data={breadcrumbLd([
                { name: "Home", path: "/" },
                { name: s.shortTitle, path: `/services/${s.slug}` },
                { name: "Request Assistance", path: `/request/${s.slug}` },
              ])}
            />
          </aside>
          <div className="min-w-0">
            <h2 className="font-heading text-2xl font-bold text-[#183D2B] sm:text-3xl">
              Complete Your {s.shortTitle} Request
            </h2>
            <p className="mt-2 text-base text-[#303A34]">
              Follow the guided steps below. Read the{" "}
              <Link href={`/services/${s.slug}`} className="font-semibold text-[#183D2B] underline">
                {s.shortTitle} service guide
              </Link>{" "}
              first if you have not already.
            </p>
            <div className="mt-5">
              <RequestForm serviceSlug={s.slug} serviceTitle={s.title} />
            </div>
          </div>
        </div>
        </div>
      </div>
    </>
  );
}
