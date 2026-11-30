"use client";

import { useState } from "react";
import { Check, Copy, Share2 } from "lucide-react";

interface SocialShareProps {
  title: string;
  url: string;
}

export default function SocialShare({ title, url }: SocialShareProps) {
  const [copied, setCopied] = useState(false);

  const encodedTitle = encodeURIComponent(title);
  const encodedUrl = encodeURIComponent(url);

  const handleCopy = async () => {
    try {
      if (typeof window !== "undefined" && navigator?.clipboard) {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        setTimeout(() => setCopied(false), 2500);
      }
    } catch {
      // Fallback
      setCopied(false);
    }
  };

  const whatsappUrl = `https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`;
  const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`;
  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`;

  return (
    <div className="rounded-2xl border border-brand-100 bg-white p-5 shadow-card sm:p-6">
      <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-800">
        <Share2 className="h-4 w-4" aria-hidden="true" />
        <span>Share This Guide</span>
      </div>
      <p className="mt-1 text-sm text-muted">
        Help fellow veterans, pensioners, and Veer Naris by sharing verified guidance.
      </p>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#25D366]/10 px-3.5 py-2 text-sm font-semibold text-[#128C7E] transition-colors hover:bg-[#25D366]/20"
          aria-label="Share on WhatsApp"
        >
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.711 2.599 2.679-.702c.971.554 1.761.816 2.78.816l.001-.001c3.182 0 5.767-2.587 5.768-5.766 0-3.181-2.586-5.769-5.768-5.769zm3.392 8.244c-.144.405-.837.774-1.17.824-.312.045-.694.075-2.227-.561-1.838-.762-3.03-2.616-3.123-.74-.093-.124-.741-.987-.741-1.883 0-.897.469-1.337.636-1.51.167-.173.366-.216.488-.216.122 0 .243.002.348.007.111.005.26-.042.406.31.15.362.515 1.258.56 1.35.045.093.076.202.015.323-.061.121-.092.196-.183.303-.091.107-.192.239-.274.321-.092.091-.188.19-.081.374.107.184.475.784 1.021 1.27.702.625 1.294.819 1.478.91.184.093.29.077.398-.046.108-.124.462-.538.585-.722.123-.185.247-.154.416-.092.169.062 1.077.508 1.262.6.185.093.308.139.354.216.046.077.046.45-.098.855z" />
          </svg>
          WhatsApp
        </a>

        <a
          href={facebookUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-[#1877F2]/10 px-3.5 py-2 text-sm font-semibold text-[#1877F2] transition-colors hover:bg-[#1877F2]/20"
          aria-label="Share on Facebook"
        >
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
          </svg>
          Facebook
        </a>

        <a
          href={twitterUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-xl bg-slate-100 px-3.5 py-2 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-200"
          aria-label="Share on X"
        >
          <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
          </svg>
          X (Twitter)
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-2 rounded-xl border border-brand-200 bg-white px-3.5 py-2 text-sm font-semibold text-brand-900 shadow-sm transition-colors hover:bg-brand-50"
          aria-label="Copy link to clipboard"
        >
          {copied ? (
            <>
              <Check className="h-4 w-4 text-emerald-600" aria-hidden="true" />
              <span className="text-emerald-700">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="h-4 w-4 text-brand-700" aria-hidden="true" />
              <span>Copy Link</span>
            </>
          )}
        </button>
      </div>
    </div>
  );
}
