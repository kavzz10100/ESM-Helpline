import Link from "next/link";
import { BadgeCheck, FileText, Users, PenLine, HeartPulse, ChevronRight, Info } from "lucide-react";
import type { Service } from "@/lib/services";

export function JsonLd({ data }: { data: object | object[] }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}

const icons = { badge: BadgeCheck, file: FileText, users: Users, pen: PenLine, heart: HeartPulse };
export function ServiceIcon({ name, className = "h-7 w-7" }: { name: Service["icon"]; className?: string }) {
  const I = icons[name];
  return <I className={className} aria-hidden="true" />;
}

export function Breadcrumbs({ items, tone = "dark" }: { items: { name: string; href?: string }[]; tone?: "dark" | "light" }) {
  const light = tone === "light";
  return (
    <nav aria-label="Breadcrumb" className={light ? "text-[0.9375rem] text-white/85" : "container-x pt-6 text-[0.9375rem] text-muted"}>
      <ol className="flex flex-wrap items-center gap-x-1 gap-y-0.5">
        {items.map((it, i) => (
          <li key={it.name} className="flex items-center gap-1">
            {it.href ? <Link href={it.href} className={light ? "underline hover:text-white" : "underline hover:text-ink"}>{it.name}</Link> : <span aria-current="page" className={`font-semibold ${light ? "text-white" : "text-ink"}`}>{it.name}</span>}
            {i < items.length - 1 && <ChevronRight className="h-4 w-4" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function Notice({ children, title }: { children: React.ReactNode; title: string }) {
  return (
    <aside className="flex gap-4 rounded-r-xl border-l-4 border-brand-600 bg-brand-50 p-5 sm:p-6" role="note">
      <Info className="mt-0.5 h-6 w-6 shrink-0 text-brand-700" aria-hidden="true" />
      <div>
        <p className="font-sans text-base font-bold text-brand-900 sm:text-lg">{title}</p>
        <div className="mt-1.5 text-base leading-relaxed text-ink">{children}</div>
      </div>
    </aside>
  );
}

export const independentNotice = (
  <Notice title="Independent helpline – not a government office">
    ESM Helpline offers guidance and support to ex-servicemen of the Army, Navy and Air Force. We do not process, approve or guarantee any government application, and we are not
    affiliated with the Ministry of Defence, ECHS or any government body unless stated. Applications are decided only by the official authorities.
  </Notice>
);

/** Consistent heading block for page sections: title + optional lead on the left, optional action on the right */
export function SectionHeading({ title, lead, action, id }: { title: string; lead?: string; action?: React.ReactNode; id?: string }) {
  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-2xl">
        <h2 id={id} className="section-title">{title}</h2>
        {lead && <p className="mt-3 text-lg text-muted">{lead}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

/** Closing call-to-action panel. Rounded and inset so it never merges with the footer. */
export function CtaBand({ title, text, children }: { title: string; text: string; children: React.ReactNode }) {
  return (
    <section className="container-x pb-12 sm:pb-16 lg:pb-20" aria-label="Get help">
      <div className="flex flex-col gap-6 rounded-3xl bg-brand-800 p-8 text-white sm:p-10 lg:flex-row lg:items-center lg:justify-between lg:p-12">
        <div className="max-w-2xl">
          <h2 className="text-white">{title}</h2>
          <p className="mt-3 text-lg text-white/85">{text}</p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-3">{children}</div>
      </div>
    </section>
  );
}
