import Link from "next/link";
import { BadgeCheck, FileText, Users, PenLine, HeartPulse, ShieldCheck, ChevronRight, Info } from "lucide-react";
import type { Service } from "@/lib/services";

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const icons = { badge: BadgeCheck, file: FileText, users: Users, pen: PenLine, heart: HeartPulse, shield: ShieldCheck };
export function ServiceIcon({ name, className = "h-7 w-7" }: { name: Service["icon"]; className?: string }) {
  const I = icons[name];
  return <I className={className} aria-hidden="true" />;
}

export function Breadcrumbs({ items, tone = "dark" }: { items: { name: string; href?: string }[]; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <nav aria-label="Breadcrumb" className={light ? "text-sm text-[#F7F8F2]/85" : "container-x pt-6 text-sm text-[#4B574E]"}>
      <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-1">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-1.5">
            {it.href ? (
              <Link
                href={it.href}
                className={light ? "no-underline hover:text-[#D5B66A] hover:underline" : "no-underline hover:text-[#183D2B] hover:underline"}
              >
                {it.name}
              </Link>
            ) : (
              <span aria-current="page" className={`font-semibold ${light ? "text-[#D5B66A]" : "text-[#202A24]"}`}>
                {it.name}
              </span>
            )}
            {i < items.length - 1 && <ChevronRight className="h-4 w-4 opacity-70" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Notice({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <aside className="flex gap-4 rounded-r-[12px] border border-[#DDE3DB] border-l-4 border-l-[#183D2B] bg-white p-5 shadow-sm sm:p-6" role="note">
      <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#183D2B]" aria-hidden="true" />
      <div>
        <p className="font-heading text-base font-bold text-[#183D2B] sm:text-lg">{title}</p>
        <div className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#303A34]">{children}</div>
      </div>
    </aside>
  );
}

export const independentNotice = (
  <Notice title="Independent helpline – not a government office">
    ESM Network offers guidance and support to ex-servicemen and families of the Army, Navy, Air Force, and CAPF/CRPF. We do not process, approve or guarantee any government application, and we are not
    affiliated with the Ministry of Defence, ECHS or any government body unless stated. Applications are decided only by the official authorities.
  </Notice>
);

/** Consistent heading block for page sections: title + optional lead on the left, optional action on the right */
export function SectionHeading({
  title,
  lead,
  action,
  id,
  eyebrow,
}: {
  title: string;
  lead?: string;
  action?: React.ReactNode;
  id?: string;
  eyebrow?: string;
}) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        {eyebrow && (
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.16em] text-[#7A5D1E]">
            {eyebrow}
          </p>
        )}
        <h2 id={id} className="section-title text-[#202A24]">{title}</h2>
        {lead && <p className="mt-3 text-base sm:text-lg text-[#4B574E]">{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Closing call-to-action panel. Deep army-green with accent gold. */
export function CtaBand({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="container-x pb-12 sm:pb-16 lg:pb-20" aria-label="Get help">
      <div className="flex flex-col gap-6 rounded-[14px] border border-[#294C38] bg-[#183D2B] p-8 text-white shadow-card sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#D8BC72]">
            Dedicated Support Desk
          </p>
          <h2 className="mt-2 font-heading text-white">{title}</h2>
          <p className="mt-3 text-base sm:text-lg text-[#F5F4EC]/90">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}
