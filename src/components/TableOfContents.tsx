"use client";

import { useState } from "react";
import { ChevronDown, List } from "lucide-react";

interface TocItem {
  id: string;
  title: string;
}

interface TableOfContentsProps {
  items: TocItem[];
  className?: string;
}

export default function TableOfContents({ items, className = "" }: TableOfContentsProps) {
  const [isOpen, setIsOpen] = useState(false);

  if (!items || items.length === 0) return null;

  return (
    <nav
      aria-label="Table of contents"
      className={`rounded-2xl border border-brand-100 bg-brand-50/50 p-5 shadow-card sm:p-6 ${className}`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-brand-900">
          <List className="h-4 w-4 text-brass-700" aria-hidden="true" />
          <span>In this guide</span>
        </div>
        {/* Mobile toggle button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="inline-flex items-center gap-1 text-xs font-semibold text-brand-800 lg:hidden"
          aria-expanded={isOpen}
          aria-controls="mobile-toc-list"
        >
          <span>{isOpen ? "Hide" : "Show"}</span>
          <ChevronDown
            className={`h-4 w-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Desktop always visible, mobile collapsible */}
      <ol
        id="mobile-toc-list"
        className={`mt-4 space-y-2 border-t border-brand-200/60 pt-3 text-sm lg:block ${
          isOpen ? "block" : "hidden"
        }`}
      >
        {items.map((item, index) => (
          <li key={item.id} className="flex items-start gap-2">
            <span className="font-mono text-xs font-bold text-brass-700">
              {String(index + 1).padStart(2, "0")}.
            </span>
            <a
              href={`#${item.id}`}
              onClick={() => setIsOpen(false)}
              className="text-brand-950 no-underline transition-colors hover:text-brass-700 hover:underline"
            >
              {item.title}
            </a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
