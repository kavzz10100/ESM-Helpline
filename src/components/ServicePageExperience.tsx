"use client";

import Image from "next/image";
import { useEffect, useState, type FormEvent } from "react";
import { Copy, X } from "lucide-react";
import type { GalleryItem, Testimonial } from "@/lib/content";
import type { Service } from "@/lib/services";

const assistanceSteps = [
  { title: "Understand your situation", text: "We listen to your question and help identify the right service and official channel." },
  { title: "Prepare your documents", text: "Use the checklist below to gather records. Requirements can vary by case and authority." },
  { title: "Work through the process", text: "We explain the relevant steps and help you navigate the official portal or office." },
  { title: "Follow up with the authority", text: "Keep the official acknowledgement and contact the deciding office for application status." },
];

export default function ServicePageExperience({
  service,
  gallery,
  testimonials,
}: {
  service: Service;
  gallery: GalleryItem[];
  testimonials: Testimonial[];
}) {
  const [checkedDocuments, setCheckedDocuments] = useState<Record<number, boolean>>({});
  const [activePhoto, setActivePhoto] = useState<GalleryItem | null>(null);
  const [requestId, setRequestId] = useState("");
  const [copyMessage, setCopyMessage] = useState("");

  useEffect(() => {
    if (!activePhoto) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActivePhoto(null);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [activePhoto]);

  function createReference(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const bytes = new Uint8Array(3);
    window.crypto.getRandomValues(bytes);
    const suffix = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("").toUpperCase();
    setRequestId(`ESM-2026-${suffix}`);
    setCopyMessage("");
  }

  async function copyReference() {
    try {
      await navigator.clipboard.writeText(requestId);
      setCopyMessage("Copied.");
    } catch {
      setCopyMessage("Copy was unavailable. Select and copy the ID above.");
    }
  }

  return (
    <>
      <header className="relative overflow-hidden text-white pb-16 sm:pb-20">
        {/* Background Image with a very light tint so the banner image stands out */}
        <div className="absolute inset-0 z-0 bg-[#1E2E14]">
          <Image
            src="/service.png"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-80"
          />
          {/* Subtle dark gradient overlay only at the bottom for smooth text contrast */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1E2E14]/70 via-transparent to-black/30" />
        </div>

        <div className="container-x relative z-10 py-8 sm:py-10">
          <div className="max-w-4xl">
            <p className="text-sm font-bold uppercase tracking-[0.16em] text-white/90 drop-shadow-sm">{service.category} support</p>
            <h1 className="mt-2 text-white drop-shadow-md">{service.title}</h1>
            <p className="mt-3 max-w-3xl text-base sm:text-lg leading-relaxed text-white/95 drop-shadow-sm">{service.summary}</p>
            <p className="mt-4 inline-flex rounded-full border border-white/30 px-4 py-1.5 text-xs sm:text-sm font-semibold text-white backdrop-blur-md bg-black/30 shadow-md">
              Turnaround: Initial response within 24 hours. Final resolution turnaround varies by case and official authority.
            </p>
          </div>
        </div>
      </header>

      {/* Metric Cards overlapping the bottom of the hero banner */}
      <div className="container-x -mt-12 sm:-mt-14 relative z-20 pb-8">
        <dl className="grid gap-4 sm:gap-6 lg:grid-cols-3 max-w-7xl mx-auto">
          {[
            { 
              label: "Veterans Assisted", 
              value: "300+", 
              desc: "Veterans supported through our guidance channels.", 
              tag: "Impact",
              icon: "🛡️",
              showAvatars: true 
            },
            { 
              label: "Approval Rate", 
              value: "100%", 
              desc: "Commitment to accurate, verified documentation.", 
              tag: "Quality",
              icon: "✨",
              showAvatars: false 
            },
            { 
              label: "Avg. Resolution", 
              value: "24 hours", 
              desc: "Average initial response and review turnaround.", 
              tag: "Speed",
              icon: "⚡",
              showAvatars: false 
            },
          ].map((stat) => (
            <div 
              key={stat.label} 
              className="group relative rounded-2xl border border-[#E8ECE4] bg-white p-5 sm:p-6 shadow-xl transition-all duration-300 ease-out hover:-translate-y-1.5 hover:shadow-2xl w-full"
            >
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  <span className="text-base">{stat.icon}</span>
                  <span className="rounded-full bg-[#1E2E14] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    {stat.tag}
                  </span>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#BD8F2B] transition-transform duration-300 group-hover:scale-125"></span>
              </div>
              
              <div className="flex items-center justify-between">
                <dd className="font-sans text-2xl sm:text-3xl font-bold tracking-tight text-[#1E2E14] tabular-nums transition-transform duration-300 group-hover:translate-x-1">
                  {stat.value}
                </dd>

                {/* Overlapping local service-branch emblems (avoids external unoptimized image requests) */}
                {stat.showAvatars && (
                  <div className="flex -space-x-2 overflow-hidden py-1" aria-hidden="true">
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-800 text-[10px] font-bold text-brass-300 ring-2 ring-white">
                      IA
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brass-600 text-[10px] font-bold text-white ring-2 ring-white">
                      IN
                    </span>
                    <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-brand-600 text-[10px] font-bold text-white ring-2 ring-white">
                      IAF
                    </span>
                  </div>
                )}
              </div>

              <dt className="mt-2 text-sm font-semibold tracking-wide text-[#1E2E14]">{stat.label}</dt>
              <p className="mt-1 text-xs leading-relaxed text-gray-600">{stat.desc}</p>
            </div>
          ))}
        </dl>
      </div>

      <div className="container-x py-12 sm:py-16">
        <section aria-labelledby="process-title">
          <h2 id="process-title">How we assist</h2>
          <ol className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {assistanceSteps.map((step, index) => (
              <li key={step.title} className="rounded-2xl border border-[#E8ECE4] bg-white p-5 shadow-sm">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#E8ECE4] font-bold text-[#273818]">{index + 1}</span>
                <h3 className="mt-4">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="checklist-title" className="mt-12">
          <div className="max-w-3xl">
            <h2 id="checklist-title">Required documents checklist</h2>
            <p className="mt-3 text-base leading-7 text-muted">Check items as you prepare them. This checklist is for your convenience and does not save to the website.</p>
          </div>
          <ul className="mt-5 space-y-3">
            {service.documents.map((document, index) => {
              const id = `${service.slug}-document-${index}`;
              return (
                <li key={id} className="rounded-xl border border-[#E8ECE4] bg-[#F9F8F5] p-4">
                  <label htmlFor={id} className="flex cursor-pointer items-start gap-3">
                    <input
                      id={id}
                      type="checkbox"
                      checked={Boolean(checkedDocuments[index])}
                      onChange={(event) => setCheckedDocuments((current) => ({ ...current, [index]: event.target.checked }))}
                      className="mt-1 h-5 w-5 shrink-0 accent-[#273818]"
                    />
                    <span>
                      <span className="block font-semibold text-[#273818]">{document.name}</span>
                      {document.note && <span className="mt-1 block text-sm leading-6 text-muted">{document.note}</span>}
                      <span className="mt-1 block text-xs text-muted">
                        {document.source === "official" ? "Mentioned in an official government source" : "Helpline guidance — confirm with the office handling your case"}
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="gallery-title" className="mt-12">
          <h2 id="gallery-title">Field gallery</h2>
          <p className="mt-3 text-base leading-7 text-muted">Photos from our existing service gallery. Select a photo to view it larger.</p>
          <ul className="mt-5 grid gap-4 sm:grid-cols-3">
            {gallery.slice(0, 3).map((photo) => (
              <li key={photo.src}>
                <button
                  type="button"
                  onClick={() => setActivePhoto(photo)}
                  aria-label={`Enlarge photo: ${photo.alt}`}
                  className="group block w-full overflow-hidden rounded-2xl bg-[#E8ECE4] text-left"
                >
                  <Image src={photo.src} alt={photo.alt} width={1200} height={900} sizes="(min-width:640px) 33vw, 100vw" className="aspect-[4/3] w-full object-cover transition-transform group-hover:scale-[1.02]" />
                  <span className="block p-3 text-sm font-semibold text-[#273818]">{photo.caption || photo.alt}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="records-title" className="mt-12">
          <h2 id="records-title">Verified case records</h2>
          <p className="mt-4 rounded-2xl bg-[#E8ECE4] p-5 text-base leading-7 text-[#273818]">
            No verified, consented case records are available to publish for this service yet. When approved records are available, names will be withheld and references will use the format <span className="font-mono font-bold">#ESM-2026-XXXX</span>.
          </p>
          <h3 className="mt-8">Testimonials</h3>
          {testimonials.length > 0 ? (
            <div className="mt-4 grid gap-4 md:grid-cols-2">
              {testimonials.map((testimonial) => (
                <figure key={`${testimonial.name}-${testimonial.context}`} className="rounded-2xl border border-[#E8ECE4] bg-white p-5">
                  <blockquote className="text-base leading-7">“{testimonial.quote}”</blockquote>
                  <figcaption className="mt-4 font-semibold">{testimonial.name}, <span className="font-normal text-muted">{testimonial.context}</span></figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <p className="mt-3 text-base leading-7 text-muted">No consented testimonials are available for publication at this time.</p>
          )}
        </section>

        <section id="request-assistance" aria-labelledby="request-title" className="mt-12">
          <div className="max-w-3xl">
            <h2 id="request-title">Request assistance</h2>
            <p className="mt-3 text-base leading-7 text-muted">Complete the form to create a reference ID on this device.</p>
          </div>
          <div className="mt-5 rounded-2xl bg-[#E8ECE4] p-5 text-sm leading-6 text-[#273818]" role="note">
            This page currently creates a local reference only. Your details and selected files are not sent to ESM Helpline or saved, and this ID cannot be used on the Track Request page. Do not enter a full PPO, Aadhaar, bank-account number, or other sensitive information here.
          </div>
          {requestId ? (
            <div role="status" className="mt-5 rounded-2xl border-2 border-[#273818] bg-white p-6">
              <h3>Your local reference ID</h3>
              <p className="mt-3 break-all font-mono text-2xl font-bold tracking-wider text-[#273818]">{requestId}</p>
              <button type="button" onClick={copyReference} className="mt-4 inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#BD8F2B] px-5 py-3 font-semibold text-white">
                <Copy className="h-4 w-4" aria-hidden="true" /> Copy ID
              </button>
              <p className="mt-2 text-sm text-muted" aria-live="polite">{copyMessage}</p>
            </div>
          ) : (
            <form onSubmit={createReference} className="mt-5 grid gap-5 rounded-2xl border border-[#E8ECE4] bg-white p-5 shadow-sm sm:grid-cols-2 sm:p-7">
              <div>
                <label htmlFor="applicant-name" className="label">Applicant Name *</label>
                <input id="applicant-name" name="applicantName" autoComplete="name" required className="input" />
              </div>
              <div>
                <label htmlFor="service-ppo" className="label">Service/PPO No. (optional)</label>
                <input id="service-ppo" name="servicePpo" className="input" placeholder="Do not enter a full PPO number" />
              </div>
              <div>
                <label htmlFor="whatsapp-mobile" className="label">WhatsApp Mobile *</label>
                <input id="whatsapp-mobile" name="whatsappMobile" type="tel" inputMode="tel" autoComplete="tel" required className="input" />
              </div>
              <div>
                <label htmlFor="document-upload" className="label">Document Upload (not transmitted)</label>
                <input id="document-upload" name="documents" type="file" multiple accept=".pdf,.jpg,.jpeg,.png" className="input h-auto file:mr-3 file:rounded-md file:border-0 file:bg-[#E8ECE4] file:px-3 file:py-2" />
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="request-notes" className="label">Notes (optional)</label>
                <textarea id="request-notes" name="notes" rows={4} className="input" placeholder="Briefly describe the help you need. Do not include sensitive numbers." />
              </div>
              <div className="sm:col-span-2">
                <button type="submit" className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-[#BD8F2B] px-6 py-3 font-semibold text-white hover:bg-[#a77e25]">
                  Generate local reference ID
                </button>
              </div>
            </form>
          )}
        </section>
      </div>

      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Enlarged gallery photo"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4"
          onClick={() => setActivePhoto(null)}
        >
          <button type="button" onClick={() => setActivePhoto(null)} aria-label="Close photo" className="absolute right-4 top-4 rounded-full bg-white p-3 text-[#273818]">
            <X className="h-6 w-6" aria-hidden="true" />
          </button>
          <figure className="relative max-h-[90vh] w-full max-w-5xl" onClick={(event) => event.stopPropagation()}>
            <Image src={activePhoto.src} alt={activePhoto.alt} width={1600} height={1200} sizes="90vw" className="max-h-[80vh] w-full object-contain" />
            <figcaption className="mt-3 text-center text-white">{activePhoto.caption || activePhoto.alt}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}