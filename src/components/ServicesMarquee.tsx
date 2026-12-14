import Link from "next/link";
import { services } from "@/lib/services";

function MarqueeItemList({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <div
      className="flex shrink-0 items-center"
      aria-hidden={duplicate || undefined}
    >
      {services.map((svc) => (
        <div key={`${duplicate ? "dup-" : ""}${svc.slug}`} className="flex shrink-0 items-center">
          <Link
            href={`/services/${svc.slug}`}
            tabIndex={duplicate ? -1 : undefined}
            className="nav-link-glass inline-flex min-h-[44px] items-center whitespace-nowrap px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:text-[#E6CB84] focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#E6CB84] sm:px-4 sm:text-sm"
          >
            <span>{svc.shortTitle}</span>
          </Link>
          <span
            aria-hidden="true"
            className="mx-1.5 text-[10px] text-[#E6CB84]"
          >
            &#9670;
          </span>
        </div>
      ))}
    </div>
  );
}

export default function ServicesMarquee() {
  return (
    <div
      aria-label="Core veteran assistance services"
      className="glass-green-strong w-full border-x-0 border-b-0"
    >
      <div className="services-marquee-shell">
        <div className="services-marquee-track">
          <MarqueeItemList />
          <MarqueeItemList duplicate />
        </div>
      </div>
    </div>
  );
}
