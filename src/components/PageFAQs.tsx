import { JsonLd } from "@/components/ui";
import FaqAccordion from "@/components/FaqAccordion";
import { faqLd } from "@/lib/jsonld";

type FAQ = { q: string; a: string };

export default function PageFAQs({ title, items }: { title: string; items: FAQ[] }) {
  if (!items.length) return null;
  return (
    <section className="mt-12" aria-labelledby="page-faq-heading">
      <div className="mb-6">
        <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#7A5D1E]">
          Common Questions
        </span>
        <h2 id="page-faq-heading" className="mt-1.5 section-title text-[#202A24]">
          {title}
        </h2>
      </div>
      <FaqAccordion items={items} />
      <JsonLd data={faqLd(items)} />
    </section>
  );
}
