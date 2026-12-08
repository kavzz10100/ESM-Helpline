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
  /** Expands overlay banner to full screen height */
  fullScreen?: boolean;
  /** Renders a clean 2-column banner with a framed 16:9 feature image on the right */
  layout?: "overlay" | "split";
  /** Optional eyebrow label shown above the title in split layout */
  eyebrow?: string;
  /** Buttons shown under the lead */
  children?: React.ReactNode;
};

export default function PageBanner({
  banner,
  title,
  lead,
  crumbs,
  overlap,
  fullScreen = false,
  layout = "overlay",
  eyebrow,
  children,
}: Props) {
  const b = banners[banner];

  if (layout === "split") {
    return (
      <section className="relative isolate overflow-hidden border-b border-[#C59B27]/30 bg-[#1F351E] text-[#FAF8F5]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,rgba(197,155,39,0.16),transparent_55%)]"
        />
        <div className="container-x py-8 sm:py-10 lg:py-12">
          <Breadcrumbs items={crumbs} tone="light" />
          <div className="mt-5 grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              {eyebrow && (
                <span className="inline-flex items-center rounded-full border border-[#C59B27]/50 bg-[#C59B27]/15 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#E5C77A]">
                  {eyebrow}
                </span>
              )}
              <h1 className={`${eyebrow ? "mt-3" : ""} max-w-3xl text-[#FAF8F5]`}>{title}</h1>
              <div className="mt-3 h-0.5 w-16 bg-[#C59B27]" aria-hidden="true" />
              {lead && (
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#FAF8F5]/90 sm:text-lg">
                  {lead}
                </p>
              )}
              {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
            </div>

            <div className="lg:col-span-5">
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-2xl border border-[#C59B27]/45 bg-[#142313] shadow-[0_20px_45px_-15px_rgba(0,0,0,0.55)]">
                <Image
                  src={b.src}
                  alt={b.alt}
                  fill
                  priority
                  fetchPriority="high"
                  sizes="(min-width: 1024px) 42vw, 100vw"
                  className="object-cover"
                  style={{ objectPosition: b.position }}
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-white/10"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      className={`relative isolate flex items-center overflow-hidden bg-[#1F351E] text-[#FAF8F5] ${
        fullScreen
          ? "min-h-[calc(100dvh-5.25rem)]"
          : "min-h-[300px] sm:min-h-[360px] lg:min-h-[400px]"
      }`}
    >
      <div className="absolute inset-0 -z-20 lg:left-[38%]">
        <Image
          src={b.src}
          alt=""
          fill
          priority
          fetchPriority="high"
          sizes="(min-width: 1024px) 62vw, 100vw"
          className="object-cover"
          style={{ objectPosition: b.position }}
        />
      </div>
      {/* Slight olive gradient on the left for text readability while keeping the right-side photo clear */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-r from-[#1F351E] via-[#1F351E]/85 via-45% to-[#1F351E]/10 lg:via-[#1F351E]/80 lg:via-50% lg:to-transparent"
      />
      <div className={`container-x relative w-full pt-8 sm:pt-10 ${overlap ? "pb-24 sm:pb-28 lg:pb-32" : "pb-10 sm:pb-12 lg:pb-16"}`}>
        <Breadcrumbs items={crumbs} tone="light" />
        <h1 className="mt-5 max-w-2xl text-[#FAF8F5]">{title}</h1>
        {lead && <p className="mt-4 max-w-xl text-lg leading-relaxed text-[#FAF8F5]/90 sm:text-xl">{lead}</p>}
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
    </section>
  );
}
