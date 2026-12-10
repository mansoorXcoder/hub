import React from 'react';

/**
 * WavyLine - Hand-drawn blueprint accent marks flanking the circular avatar.
 * Directly mirrors the wireframe's wavy line motif with theme-adaptive currentColor stroke.
 */
export function WavyLine({ className = 'text-theme-border' }) {
  return (
    <svg
      className={`inline-block shrink-0 ${className}`}
      width="44"
      height="12"
      viewBox="0 0 44 12"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M2 6 Q6 0 10 6 T18 6 T26 6 T34 6 T42 6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}
