import React from 'react';
import { AnimatedElement } from '../core/AnimatedElement';

/**
 * EnergyAura Preset
 *
 * Cyber geometric brackets that flank the profile with breathing energy
 * pulses and radiant corner accents.
 */
export function EnergyAura({
  speed = 3.6,
  size = 50,
  className = ''
}) {
  const BracketSvg = ({ isRight = false }) => (
    <svg
      width={size * 0.75}
      height={size * 1.3}
      viewBox="0 0 45 80"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      style={{ transform: isRight ? 'scaleX(-1)' : undefined }}
      className="drop-shadow-[0_0_6px_var(--theme-accent)]"
    >
      {/* Corner Bracket Line */}
      <path
        d="M40 8 L12 8 L12 40 L6 40 L6 46 L12 46 L12 72 L40 72"
        stroke="var(--theme-accent)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Target Nodes */}
      <circle cx="6" cy="43" r="3" fill="var(--theme-accent)" />
      <circle cx="40" cy="8" r="2" fill="var(--theme-accent)" />
      <circle cx="40" cy="72" r="2" fill="var(--theme-accent)" />
      {/* Dashed Guidance Sub-line */}
      <line x1="20" y1="20" x2="35" y2="20" stroke="var(--theme-accent)" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
      <line x1="20" y1="60" x2="35" y2="60" stroke="var(--theme-accent)" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
    </svg>
  );

  return {
    left: (
      <AnimatedElement effect="glow" duration={speed} className={className}>
        <BracketSvg isRight={false} />
      </AnimatedElement>
    ),
    right: (
      <AnimatedElement effect="glow" duration={speed} delay={speed * 0.3} className={className}>
        <BracketSvg isRight={true} />
      </AnimatedElement>
    )
  };
}
