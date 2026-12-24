import React from 'react';
import { AnimatedElement } from '../core/AnimatedElement';

/**
 * CyberWings Preset
 *
 * Elegant blueprint-style cyber wings with energy lines and corner accent nodes.
 * Flanks both left and right sides with natural floating and subtle breathing pulse.
 */
export function CyberWings({
  speed = 3.5,
  size = 54,
  glow = true,
  className = ''
}) {
  const WingSvg = ({ isRight = false }) => (
    <svg
      width={size}
      height={size * 1.1}
      viewBox="0 0 70 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${glow ? 'drop-shadow-[0_0_8px_var(--theme-accent)]' : ''}`}
      style={{ transform: isRight ? 'scaleX(-1)' : undefined }}
    >
      {/* Outer Feather Layer */}
      <path
        d="M65 15 C 40 10, 15 30, 8 55 C 25 50, 45 40, 60 25 Z"
        fill="var(--theme-accent-soft)"
        stroke="var(--theme-accent)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Middle Feather Layer */}
      <path
        d="M60 30 C 40 30, 25 45, 18 65 C 32 58, 48 50, 58 38 Z"
        fill="var(--theme-accent-soft)"
        stroke="var(--theme-accent)"
        strokeWidth="1.4"
        strokeLinejoin="round"
        strokeDasharray="2 2"
      />
      {/* Inner Accent Line */}
      <path
        d="M55 45 C 40 45, 32 55, 26 72 C 38 66, 48 60, 54 50 Z"
        stroke="var(--theme-accent)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      {/* Blueprint Node Dots */}
      <circle cx="8" cy="55" r="2.5" fill="var(--theme-accent)" />
      <circle cx="18" cy="65" r="2" fill="var(--theme-accent)" />
      <circle cx="65" cy="15" r="2" fill="var(--theme-accent)" />
    </svg>
  );

  return {
    left: (
      <AnimatedElement effect="float" duration={speed} className={className}>
        <WingSvg isRight={false} />
      </AnimatedElement>
    ),
    right: (
      <AnimatedElement effect="float" duration={speed} delay={speed * 0.25} className={className}>
        <WingSvg isRight={true} />
      </AnimatedElement>
    )
  };
}
