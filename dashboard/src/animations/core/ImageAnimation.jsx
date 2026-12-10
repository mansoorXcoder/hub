import React, { useState } from 'react';
import { AnimatedElement } from './AnimatedElement';

/**
 * ImageAnimation
 *
 * Renders an image or SVG as an animated decorative element with full control:
 * - Positioning, Sizing, Speed, Direction, Effects
 * - Graceful fallback on broken image URLs
 * - Built-in mirroring support for left/right symmetry
 *
 * Props:
 *   src         – Image URL, data URL, or SVG URL
 *   alt         – Description for accessibility
 *   size        – Pixel width/height or Tailwind class
 *   effect      – 'float' | 'pulse' | 'spin' | 'swing' | 'shimmer' | 'bounce' | 'glow'
 *   duration    – Animation duration in seconds (speed)
 *   delay       – Delay in seconds
 *   direction   – 'alternate' | 'normal' | 'reverse'
 *   mirror      – Whether to mirror horizontally
 *   opacity     – Opacity (0.0 to 1.0)
 *   className   – Custom CSS classes
 *   style       – Additional custom styles
 */
export function ImageAnimation({
  src,
  alt = 'Decorative animated element',
  size = 48,
  effect = 'float',
  duration = 3,
  delay = 0,
  direction = 'alternate',
  mirror = false,
  opacity = 0.9,
  className = '',
  style = {}
}) {
  const [loadError, setLoadError] = useState(false);

  if (!src || loadError) {
    return (
      <AnimatedElement
        effect={effect}
        duration={duration}
        delay={delay}
        direction={direction}
        mirror={mirror}
        opacity={0.6}
        className={className}
        style={style}
      >
        <div
          style={{ width: size, height: size }}
          className="rounded-lg border border-dashed border-theme-accent/40 bg-theme-accent/10 flex items-center justify-center font-mono text-[9px] text-theme-accent p-1 text-center"
        >
          [IMG]
        </div>
      </AnimatedElement>
    );
  }

  const dimensionStyle = typeof size === 'number'
    ? { width: `${size}px`, height: `${size}px` }
    : {};

  return (
    <AnimatedElement
      effect={effect}
      duration={duration}
      delay={delay}
      direction={direction}
      mirror={mirror}
      opacity={opacity}
      className={className}
      style={style}
    >
      <img
        src={src}
        alt={alt}
        style={dimensionStyle}
        className="object-contain pointer-events-none drop-shadow-md select-none max-w-none"
        onError={() => setLoadError(true)}
      />
    </AnimatedElement>
  );
}
