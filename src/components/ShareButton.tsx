"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";

interface ShareButtonProps {
  title: string;
  text?: string;
  path: string;
  className?: string;
}

export default function ShareButton({
  title,
  text,
  path,
  className = "",
}: ShareButtonProps) {
  const [status, setStatus] = useState<"idle" | "copied" | "shared">("idle");

  const handleShare = async () => {
    if (typeof window === "undefined") return;
    const fullUrl = path.startsWith("http")
      ? path
      : `${window.location.origin}${path}`;

    try {
      if (navigator.share) {
        await navigator.share({
          title,
          text: text || title,
          url: fullUrl,
        });
        setStatus("shared");
        setTimeout(() => setStatus("idle"), 2500);
        return;
      }
    } catch (err) {
      // User cancelled native share or share failed — fall back to clipboard copy
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
    }

    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(fullUrl);
        setStatus("copied");
        setTimeout(() => setStatus("idle"), 2500);
      }
    } catch {
      setStatus("idle");
    }
  };

  return (
    <button
      type="button"
      onClick={handleShare}
      aria-label={`Share ${title}`}
      className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-brand-200 bg-white px-3 py-1.5 text-xs font-semibold text-brand-800 transition-colors hover:bg-brand-50 ${className}`}
    >
      {status !== "idle" ? (
        <>
          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
          <span className="text-emerald-800">
            {status === "copied" ? "Link Copied" : "Shared"}
          </span>
        </>
      ) : (
        <>
          <Share2 className="h-3.5 w-3.5 text-brand-700" aria-hidden="true" />
          <span>Share</span>
        </>
      )}
    </button>
  );
}
