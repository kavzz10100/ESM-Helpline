import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getRequestStaticParams, getServiceForRequestSlug } from "@/lib/services";
import RequestForm from "@/components/RequestForm";
import { Breadcrumbs, JsonLd } from "@/components/ui";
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
      <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: s.shortTitle, href: `/services/${s.slug}` }, { name: "Request Assistance" }]} />
      <div className="container-x section !pt-6">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-12">
          <aside className="lg:sticky lg:top-8">
            <Image
              src="/banners/login-veteran.webp"
              alt="Indian Armed Forces veteran and family reviewing welfare and pension documentation with a counselor"
              width={1600}
              height={900}
              sizes="(max-width: 1024px) 100vw, 45vw"
              priority
              className="aspect-[4/3] w-full rounded-2xl object-cover shadow-card"
            />
            <div className="mt-5 rounded-2xl bg-brand-50 p-6">
              <h2 className="text-xl">Support for veterans and families</h2>
              <p className="mt-2 text-muted">Tell us what assistance you need. Response times are not guaranteed.</p>
            </div>
            <JsonLd
              data={breadcrumbLd([
                { name: "Home", path: "/" },
                { name: s.shortTitle, path: `/services/${s.slug}` },
                { name: "Request Assistance", path: `/request/${s.slug}` },
              ])}
            />
          </aside>
          <div>
            <h1>Request assistance: {s.shortTitle}</h1>
            <h2 className="sr-only">Request {s.shortTitle} assistance from ESM Network</h2>
            <p className="mt-3 text-lg text-muted">Describe the guidance you need in the form. Response times are not guaranteed. Read the <Link href={`/services/${s.slug}`} className="font-semibold underline">service guide</Link> first if you have not already.</p>
            <div className="mt-5"><RequestForm serviceSlug={s.slug} serviceTitle={s.title} /></div>
          </div>
        </div>
      </div>
    </>
  );
}
