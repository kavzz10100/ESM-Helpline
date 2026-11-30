import Image from "next/image";
import { Breadcrumbs } from "@/components/ui";
import { banners, type BannerKey } from "@/lib/banners";

type Props = {
  banner: BannerKey;
  title: string;
  lead?: string;
  crumbs: { name: string; href?: string }[];
  /** Adds bottom padding so the content below can overlap the banner (-mt-* on the next block) */
  overlap?: boolean;
  /** Buttons shown under the lead */
  children?: React.ReactNode;
};

export default function PageBanner({ banner, title, lead, crumbs, overlap, children }: Props) {
  const b = banners[banner];
  return (
    <section className="relative isolate flex min-h-[300px] items-center overflow-hidden bg-brand-900 text-white sm:min-h-[360px] lg:min-h-[400px]">
      <Image src={b.src} alt="" fill priority sizes="100vw" className="-z-20 object-cover" style={{ objectPosition: b.position }} />
      {/* dark-to-clear overlay keeps text readable on the left while the photo shows on the right */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-brand-900/95 via-brand-900/75 to-brand-900/30" />
      <div className={`container-x relative w-full pt-8 sm:pt-10 ${overlap ? "pb-20 sm:pb-24 lg:pb-28" : "pb-10 sm:pb-12 lg:pb-16"}`}>
        <Breadcrumbs items={crumbs} tone="light" />
        <h1 className="mt-5 max-w-3xl text-white">{title}</h1>
        {lead && <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white/90 sm:text-xl">{lead}</p>}
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
