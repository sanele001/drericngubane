import React from 'react';

export function PracticeLogoMark({ className = 'w-12 h-11' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 56"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Head circle */}
      <circle cx="29" cy="11" r="6" fill="#0089C4" />
      {/* Sweeping left/right arms & torso */}
      <path
        d="M6 21C13 17 22 19 28 26C35 19 44 16 53 19C46 21 39 26 34 33L29 48L24 33C19 26 12 22 6 21Z"
        fill="#083A67"
      />
      <path
        d="M31 27C37 20 46 17 55 20C48 22 41 26 36 33L31 48L29 38L31 27Z"
        fill="#0089C4"
      />
      {/* Medical Cross */}
      <rect x="42" y="31" width="16" height="6" rx="1.5" fill="#0089C4" />
      <rect x="47" y="26" width="6" height="16" rx="1.5" fill="#0089C4" />
    </svg>
  );
}

export function XrayServiceIcon({ className = 'w-14 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <rect x="4" y="4" width="56" height="44" rx="5" stroke="#083A67" strokeWidth="2.4" fill="#EAF3FA" />
      <rect x="9" y="9" width="46" height="34" rx="2.5" stroke="#0089C4" strokeWidth="1.5" fill="#FFFFFF" />
      {/* Spine */}
      <line x1="32" y1="13" x2="32" y2="39" stroke="#083A67" strokeWidth="2.6" strokeLinecap="round" />
      {/* Ribs */}
      <path d="M22 16C25 15 29 15.5 32 17C35 15.5 39 15 42 16" stroke="#083A67" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M18 21C22 19.5 28 20 32 22C36 20 42 19.5 46 21" stroke="#083A67" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M17 26.5C21.5 25 27.5 25.5 32 27.5C36.5 25.5 42.5 25 47 26.5" stroke="#083A67" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M19 32C23 30.8 28 31.2 32 33C36 31.2 41 30.8 45 32" stroke="#083A67" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M23 37C26 36.2 29 36.5 32 38C35 36.5 38 36.2 41 37" stroke="#083A67" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function UltrasoundServiceIcon({ className = 'w-14 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Cable */}
      <path
        d="M8 46C10 40 14 38 18 34"
        stroke="#083A67"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
      {/* Transducer handle */}
      <path
        d="M17 31L29 19L37 27L25 39C22.5 41.5 18.5 41.5 16 39C14 37 14.5 33.5 17 31Z"
        fill="#0089C4"
        stroke="#083A67"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Probe head */}
      <path
        d="M28 18L35 12C38.5 15 41 18.5 42 22L36 28L28 18Z"
        fill="#EAF3FA"
        stroke="#083A67"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      {/* Sound waves */}
      <path d="M43 12C46.5 14 48.5 18 48 22" stroke="#0089C4" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M47 8.5C52 11.5 54.5 17.5 53.5 23.5" stroke="#0089C4" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M51.5 5.5C57.5 9.5 60 17 59 25" stroke="#0089C4" strokeWidth="1.8" strokeLinecap="round" strokeOpacity="0.65" />
    </svg>
  );
}

export function GpServiceIcon({ className = 'w-14 h-12' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Earpieces */}
      <circle cx="17" cy="9" r="2.6" fill="#083A67" />
      <circle cx="33" cy="9" r="2.6" fill="#083A67" />
      {/* Binaural tubes */}
      <path
        d="M17 11.5V21C17 26.5 20.5 31 25 31C29.5 31 33 26.5 33 21V11.5"
        stroke="#083A67"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Main tubing */}
      <path
        d="M25 31V36.5C25 42.5 30 46 36 46C42 46 46 41.5 46 35.5V29"
        stroke="#083A67"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
      {/* Chestpiece */}
      <circle cx="46" cy="24" r="6" fill="#EAF3FA" stroke="#083A67" strokeWidth="2.4" />
      <circle cx="46" cy="24" r="2.3" fill="#0089C4" />
    </svg>
  );
}

export function HeartbeatLine({ className = 'w-28 h-8' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 120 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 18H28L34 12L40 24L47 4L54 30L60 15L66 18H118"
        stroke="#119DD4"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
