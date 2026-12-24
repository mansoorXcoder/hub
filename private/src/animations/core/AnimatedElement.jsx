import React from 'react';

/**
 * AnimatedElement
 *
 * Generic animation wrapper that applies smooth motion transforms.
 * Supports presets: 'float', 'pulse', 'spin', 'swing', 'shimmer', 'wave', 'bounce', 'glow'
 *
 * Props:
 *   effect      – Animation type (default: 'float')
 *   duration    – Speed in seconds (default: 3)
 *   delay       – Start delay in seconds (default: 0)
 *   direction   – 'normal' | 'reverse' | 'alternate' (default: 'alternate')
 *   mirror      – Boolean, mirrors element horizontally for right side symmetry
 *   scale       – Scale multiplier (default: 1)
 *   opacity     – Opacity (default: 1)
 *   className   – Extra tailwind classes
 *   style       – Extra inline styles
 *   children    – Content / Image / SVG to animate
 */
export function AnimatedElement({
  effect = 'float',
  duration = 3,
  delay = 0,
  direction = 'alternate',
  mirror = false,
  scale = 1,
  opacity = 1,
  className = '',
  style = {},
  children
}) {
  const getAnimationClass = () => {
    switch (effect) {
      case 'pulse':
        return 'anim-pulse-custom';
      case 'spin':
        return 'anim-spin-custom';
      case 'swing':
        return 'anim-swing-custom';
      case 'shimmer':
        return 'anim-shimmer-custom';
      case 'wave':
        return 'anim-wave-custom';
      case 'bounce':
        return 'anim-bounce-custom';
      case 'glow':
        return 'anim-glow-custom';
      case 'drift':
        return 'anim-drift-custom';
      case 'float':
      default:
        return 'anim-float-custom';
    }
  };

  const transformStyle = [
    mirror ? 'scaleX(-1)' : '',
    scale !== 1 ? `scale(${scale})` : ''
  ].filter(Boolean).join(' ');

  const combinedStyle = {
    animationDuration: `${duration}s`,
    animationDelay: `${delay}s`,
    animationDirection: direction,
    opacity,
    transform: transformStyle || undefined,
    transformOrigin: 'center center',
    ...style
  };

  return (
    <div
      className={`inline-flex items-center justify-center select-none ${getAnimationClass()} ${className}`}
      style={combinedStyle}
    >
      {children}
    </div>
  );
}
