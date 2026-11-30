import { JsonLd } from "@/components/ui";
import { faqLd } from "@/lib/jsonld";

type FAQ = { q: string; a: string };

export default function PageFAQs({ title, items }: { title: string; items: FAQ[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-12" aria-labelledby="page-faq-heading">
      <h2 id="page-faq-heading" className="font-serif text-2xl font-bold text-[#162816] sm:text-3xl">{title}</h2>
      <div className="mt-5 grid gap-3">
        {items.map((item) => (
          <details key={item.q} className="group rounded-2xl border border-brand-100 bg-white p-5 open:shadow-card">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#162816] [&::-webkit-details-marker]:hidden">
              {item.q}
              <span aria-hidden="true" className="text-2xl leading-none text-brass-700 transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-2 leading-relaxed text-muted">{item.a}</p>
          </details>
        ))}
      </div>
      <JsonLd data={faqLd(items)} />
    </section>
  );
}
