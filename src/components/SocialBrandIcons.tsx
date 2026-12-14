import React from "react";

interface BrandIconProps {
  className?: string;
}

export function WhatsAppBrandIcon({ className = "h-5 w-5" }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#25D366" />
      <path
        fill="#FFFFFF"
        d="M22.9 18.8c-.4-.2-2.2-1.1-2.5-1.2-.3-.1-.6-.2-.8.2-.2.4-.9 1.2-1.2 1.4-.2.2-.4.3-.8.1-.4-.2-1.6-.6-3-1.9-1.1-1-1.9-2.2-2.1-2.6-.2-.4 0-.6.2-.8.2-.2.4-.4.5-.6.2-.2.2-.4.3-.6.1-.2 0-.5-.1-.7-.1-.2-.8-2-1.1-2.7-.3-.7-.6-.6-.8-.6h-.7c-.2 0-.7.1-1 .5-.4.4-1.3 1.3-1.3 3.1s1.3 3.6 1.5 3.8c.2.2 2.6 4 6.4 5.6.9.4 1.6.6 2.1.8.9.3 1.7.2 2.4.1.7-.1 2.2-.9 2.5-1.8.3-.9.3-1.6.2-1.8-.1-.1-.3-.2-.7-.4z"
      />
    </svg>
  );
}

export function FacebookBrandIcon({ className = "h-5 w-5" }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <circle cx="16" cy="16" r="15" fill="#1877F2" />
      <path
        fill="#FFFFFF"
        d="M17.8 25v-8.2h2.7l.4-3.2h-3.1v-2c0-.9.3-1.6 1.6-1.6h1.7V7.1c-.3 0-1.3-.1-2.4-.1-2.4 0-4.1 1.5-4.1 4.2v2.4H12v3.2h2.6V25h3.2z"
      />
    </svg>
  );
}

export function InstagramBrandIcon({ className = "h-5 w-5" }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="ig-brand-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#FD5949" />
          <stop offset="45%" stopColor="#D6249F" />
          <stop offset="100%" stopColor="#285AEB" />
        </linearGradient>
      </defs>
      <rect x="2" y="2" width="28" height="28" rx="8" fill="url(#ig-brand-grad)" />
      <rect
        x="7.5"
        y="7.5"
        width="17"
        height="17"
        rx="5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.1"
      />
      <circle cx="16" cy="16" r="4.1" fill="none" stroke="#FFFFFF" strokeWidth="2.1" />
      <circle cx="21.2" cy="10.8" r="1.25" fill="#FFFFFF" />
    </svg>
  );
}

export function YouTubeBrandIcon({ className = "h-5 w-5" }: BrandIconProps) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect x="2" y="6" width="28" height="20" rx="6" fill="#FF0000" />
      <path fill="#FFFFFF" d="M13.2 11.8l8 4.2-8 4.2v-8.4z" />
    </svg>
  );
}
