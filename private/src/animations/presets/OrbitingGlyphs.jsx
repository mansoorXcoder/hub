import React from 'react';
import { AnimatedElement } from '../core/AnimatedElement';

/**
 * OrbitingGlyphs Preset
 *
 * Rotating planetary nodes and cyber tech reticles flanking the profile.
 * Echoes the celestial blueprint aesthetic seen in the projects screen.
 */
export function OrbitingGlyphs({
  speed = 4,
  size = 50,
  className = ''
}) {
  const GlyphNode = ({ isRight = false }) => (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      {/* Outer Dashed Ring rotating */}
      <AnimatedElement effect="spin" duration={speed * 2} direction={isRight ? 'reverse' : 'normal'}>
        <div
          className="rounded-full border border-dashed border-theme-border"
          style={{ width: size, height: size }}
        />
      </AnimatedElement>

      {/* Orbiting Satellite Dot */}
      <AnimatedElement effect="spin" duration={speed} direction={isRight ? 'normal' : 'reverse'} className="absolute inset-0">
        <span
          className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-theme-accent shadow-xs"
        />
      </AnimatedElement>

      {/* Center Core Node with pulse */}
      <AnimatedElement effect="pulse" duration={speed * 0.75} className="absolute">
        <div className="w-3 h-3 rounded-full bg-theme-accent/20 border border-theme-accent flex items-center justify-center">
          <div className="w-1.5 h-1.5 rounded-full bg-theme-accent" />
        </div>
      </AnimatedElement>
    </div>
  );

  return {
    left: (
      <AnimatedElement effect="float" duration={speed} className={className}>
        <GlyphNode isRight={false} />
      </AnimatedElement>
    ),
    right: (
      <AnimatedElement effect="float" duration={speed} delay={speed * 0.25} className={className}>
        <GlyphNode isRight={true} />
      </AnimatedElement>
    )
  };
}
