import React from "react";

interface EmblemProps {
  className?: string;
}

/** Ceremonial crossed-sword & laurel crest for Indian Army Veterans */
export function ArmyEmblem({ className = "h-12 w-12" }: EmblemProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#7F1D1D" stroke="#D5B66A" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="#E6CB84" strokeWidth="1" strokeDasharray="2 2" />
      {/* Laurel arc */}
      <path
        d="M16 38c2 8 8 13 16 14 8-1 14-6 16-14"
        fill="none"
        stroke="#E6CB84"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Crossed blades */}
      <path
        d="M19 45L45 19M45 45L19 19"
        stroke="#FFFFFF"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M17 41l6 6M47 41l-6 6"
        stroke="#D5B66A"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Five-point star */}
      <polygon
        points="32,12 33.8,17.2 39.2,17.2 34.8,20.4 36.4,25.6 32,22.4 27.6,25.6 29.2,20.4 24.8,17.2 30.2,17.2"
        fill="#E6CB84"
      />
    </svg>
  );
}

/** Fouled naval anchor crest for Indian Navy Veterans */
export function NavyEmblem({ className = "h-12 w-12" }: EmblemProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#0F294A" stroke="#D5B66A" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="#E6CB84" strokeWidth="1" strokeDasharray="2 2" />
      {/* Anchor ring */}
      <circle cx="32" cy="16" r="3.8" fill="none" stroke="#E6CB84" strokeWidth="2.4" />
      {/* Vertical shank & crossbar */}
      <path
        d="M32 20v26M23 26h18"
        stroke="#FFFFFF"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {/* Flukes */}
      <path
        d="M18 37c2 7 7 11 14 11s12-4 14-11"
        fill="none"
        stroke="#E6CB84"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <polygon points="18,34 14.5,40 21,39" fill="#E6CB84" />
      <polygon points="46,34 49.5,40 43,39" fill="#E6CB84" />
    </svg>
  );
}

/** Wings & tricolour roundel crest for Indian Air Force Veterans */
export function AirForceEmblem({ className = "h-12 w-12" }: EmblemProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#143A5E" stroke="#D5B66A" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="#E6CB84" strokeWidth="1" strokeDasharray="2 2" />
      {/* Spread golden wings */}
      <path
        d="M12 29c6-5 13-5 20 1 7-6 14-6 20-1-5 6-11 9-20 8-9 1-15-2-20-8z"
        fill="#E6CB84"
      />
      <path
        d="M16 33c5-2 10-1 16 3 6-4 11-5 16-3"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Roundel */}
      <circle cx="32" cy="43" r="8" fill="#FF9933" />
      <circle cx="32" cy="43" r="5.3" fill="#FFFFFF" />
      <circle cx="32" cy="43" r="2.7" fill="#138808" />
    </svg>
  );
}

/** Security shield & star crest for CAPF & CRPF Uniformed Services */
export function CapfEmblem({ className = "h-12 w-12" }: EmblemProps) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <circle cx="32" cy="32" r="30" fill="#183D2B" stroke="#D5B66A" strokeWidth="2.5" />
      <circle cx="32" cy="32" r="24" fill="none" stroke="#E6CB84" strokeWidth="1" strokeDasharray="2 2" />
      {/* Heraldic Shield */}
      <path
        d="M21 19h22v13c0 8.5-4.8 14.5-11 17.5-6.2-3-11-9-11-17.5V19z"
        fill="#294B38"
        stroke="#E6CB84"
        strokeWidth="2.2"
      />
      {/* Trident / Spear Motif */}
      <path
        d="M32 23v19M27 27v4c0 2.5 2.2 4 5 4s5-1.5 5-4v-4"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <polygon points="32,19 34.5,24 29.5,24" fill="#E6CB84" />
    </svg>
  );
}
