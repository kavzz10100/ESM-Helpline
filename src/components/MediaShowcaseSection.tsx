"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock3, Film, Play, X } from "lucide-react";
import {
  MEDIA_CATEGORIES,
  normalizeMediaEmbedUrl,
  type MediaCategory,
  type MediaVideoItem,
} from "@/data/mediaVideos";
import { Reveal } from "@/components/motion/MotionPrimitives";
import { WhatsAppBrandIcon } from "@/components/SocialBrandIcons";
import { CONTACT } from "@/lib/site";

export default function MediaShowcaseSection({ videos }: { videos: MediaVideoItem[] }) {
  const [selectedCategory, setSelectedCategory] = useState<"All" | MediaCategory>("All");
  const [activeVideo, setActiveVideo] = useState<MediaVideoItem | null>(null);
  const [videoPlaybackError, setVideoPlaybackError] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const filteredVideos = useMemo(() => {
    if (selectedCategory === "All") return videos;
    return videos.filter((v) => v.category === selectedCategory);
  }, [videos, selectedCategory]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeVideo) {
      setVideoPlaybackError(false);
      if (!dialog.open) dialog.showModal();
    } else if (dialog.open) {
      dialog.close();
    }
  }, [activeVideo]);

  if (videos.length === 0) return null;

  return (
    <section
      aria-labelledby="media-showcase-heading"
      className="border-b border-[#E5E9E1] bg-[#FFFFFF] py-16 sm:py-20 lg:py-24"
    >
      <div className="container-x">
        <div className="flex flex-col justify-between gap-6 border-b border-[#183D2B]/15 pb-6 lg:flex-row lg:items-end">
          <Reveal className="max-w-2xl">
                <span className="inline-flex items-center rounded-full border border-[#183D2B]/15 bg-white/85 px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#183D2B] shadow-sm backdrop-blur-md">
                  Media &amp; Video Briefings
                </span>
            <h2
              id="media-showcase-heading"
              className="mt-3 font-heading text-3xl font-bold tracking-tight text-[#183D2B] sm:text-4xl"
            >
              Service Walkthroughs, Veteran Reviews &amp; Community Updates
            </h2>
            <p className="mt-3 text-base leading-relaxed text-[#4B574E]">
              Watch practical walkthroughs on SPARSH Digital Life Certificates, ECHS 64KB cards,
              and ESM Network announcements directly inside the portal.
            </p>
          </Reveal>

          {CONTACT.whatsappGroupUrl && (
            <Reveal delay={0.08}>
              <a
                href={CONTACT.whatsappGroupUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#183D2B] px-5 py-2.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-[#10291D]"
              >
                <WhatsAppBrandIcon className="h-5 w-5 shrink-0" />
                <span>Join ESM Network Connect</span>
              </a>
            </Reveal>
          )}
        </div>

        {/* Category Filter Tabs */}
        <div
          role="tablist"
          aria-label="Filter media videos"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          {(["All", ...MEDIA_CATEGORIES] as const).map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[40px] rounded-full px-4 py-1.5 text-xs font-bold tracking-wide transition-all sm:text-sm ${
                  active
                    ? "bg-[#183D2B] text-white shadow-sm ring-1 ring-[#D5B66A]/60"
                    : "border border-[#183D2B]/15 bg-white/85 text-[#202A24] shadow-sm backdrop-blur-md hover:border-[#183D2B]/40 hover:bg-white"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Crisp Glassmorphic Video Card Grid */}
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredVideos.map((item) => (
            <article
              key={item.id}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-[#183D2B]/15 bg-white/85 shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-[#D5B66A]"
            >
              <button
                type="button"
                onClick={() => setActiveVideo(item)}
                aria-label={`Play video: ${item.title}`}
                className="relative aspect-video w-full overflow-hidden bg-[#10291D] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D5B66A]"
              >
                <Image
                  src={item.posterImage}
                  alt={item.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#10291D]/75 via-[#10291D]/20 to-transparent"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/25 bg-[#10291D]/80 px-2.5 py-0.5 text-[11px] font-bold text-[#E6CB84] backdrop-blur-md">
                  {item.category}
                </span>
                <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 rounded-full border border-white/25 bg-[#10291D]/85 px-2.5 py-0.5 text-[11px] font-semibold text-white">
                  <Clock3 className="h-3 w-3 text-[#E6CB84]" aria-hidden="true" />
                  {item.duration}
                </span>
                <span className="absolute inset-0 m-auto flex h-12 w-12 items-center justify-center rounded-full border border-white/40 bg-[#D5B66A] text-[#10291D] shadow-lg transition-transform duration-200 group-hover:scale-110">
                  <Play className="ml-0.5 h-5 w-5 fill-current" aria-hidden="true" />
                </span>
              </button>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <h3 className="font-heading text-lg font-bold leading-snug text-[#183D2B]">
                    {item.title}
                  </h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4B574E]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#183D2B]/10 pt-3">
                  <button
                    type="button"
                    onClick={() => setActiveVideo(item)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-bold text-[#183D2B] transition-colors hover:text-[#7A5D1E]"
                  >
                    <Play className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Watch Briefing</span>
                  </button>
                  {item.relatedServiceHref && (
                    <Link
                      href={item.relatedServiceHref}
                      className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#7A5D1E] hover:underline"
                    >
                      <span>Guide</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </Link>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Inline Video Modal Player */}
      <dialog
        ref={dialogRef}
        aria-labelledby="media-modal-title"
        onCancel={() => setActiveVideo(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) setActiveVideo(null);
        }}
        className="m-auto w-[94%] max-w-3xl rounded-2xl border border-[#D5B66A]/45 bg-[#10291D] p-0 text-white shadow-2xl"
      >
        {activeVideo && (
          <div>
            <div className="flex items-start justify-between gap-4 border-b border-white/15 px-5 py-4">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#E6CB84]">
                  {activeVideo.category} &bull; {activeVideo.duration}
                </span>
                <h2 id="media-modal-title" className="mt-0.5 font-heading text-xl font-bold text-white">
                  {activeVideo.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video player"
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-white/25 bg-white/10 text-white hover:bg-white/20"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative aspect-video w-full bg-black">
              {activeVideo.sourceType === "embed" && activeVideo.embedUrl ? (
                <iframe
                  src={normalizeMediaEmbedUrl(activeVideo.embedUrl)}
                  title={activeVideo.title}
                  className="h-full w-full"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              ) : !videoPlaybackError && activeVideo.videoUrl ? (
                <video
                  key={activeVideo.videoUrl}
                  src={activeVideo.videoUrl}
                  poster={activeVideo.posterImage}
                  controls
                  playsInline
                  preload="metadata"
                  onError={() => setVideoPlaybackError(true)}
                  className="h-full w-full object-contain"
                />
              ) : (
                <div className="flex h-full flex-col items-center justify-center bg-[#183D2B] p-6 text-center">
                  <Film className="h-10 w-10 text-[#E6CB84]" aria-hidden="true" />
                  <p className="mt-3 max-w-md text-sm font-semibold text-white">
                    Video clip coming soon — follow our written step-by-step guide or reach ESM Network on WhatsApp for walkthrough assistance.
                  </p>
                  <div className="mt-4 flex flex-wrap justify-center gap-3">
                    {activeVideo.relatedServiceHref && (
                      <Link
                        href={activeVideo.relatedServiceHref}
                        onClick={() => setActiveVideo(null)}
                        className="btn btn-brass btn-sm"
                      >
                        {activeVideo.relatedServiceLabel ?? "Open Service Guide"}
                      </Link>
                    )}
                    <a
                      href={`https://wa.me/${CONTACT.whatsapp.replace(/\D/g, "")}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs font-bold text-white hover:bg-white/20"
                    >
                      WhatsApp {CONTACT.whatsappDisplay}
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div className="flex flex-col justify-between gap-3 px-5 py-4 sm:flex-row sm:items-center">
              <p className="text-sm text-white/85">{activeVideo.description}</p>
              {activeVideo.relatedServiceHref && (
                <Link
                  href={activeVideo.relatedServiceHref}
                  onClick={() => setActiveVideo(null)}
                  className="btn btn-brass btn-sm shrink-0"
                >
                  {activeVideo.relatedServiceLabel ?? "View Guide"}
                </Link>
              )}
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
