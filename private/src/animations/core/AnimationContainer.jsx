import React from 'react';

/**
 * AnimationContainer
 *
 * Structural layout wrapper that places decorative animation elements
 * on the left and right flanks of the profile section.
 *
 * Guarantees:
 * - Positioned safely around the profile without overlapping the avatar,
 *   name, handle, or about content.
 * - pointer-events-none on animation wings so clicks pass through cleanly.
 * - Responsive margins & scaling to prevent overflow on mobile.
 *
 * Props:
 *   leftElement   – Component or JSX for the left side animation
 *   rightElement  – Component or JSX for the right side animation
 *   spread        – Distance offset from center (sm | md | lg)
 *   verticalAlign – 'top' | 'center' | 'bottom'
 *   showLeft      – Boolean toggle
 *   showRight     – Boolean toggle
 *   className     – Custom classes
 *   children      – Profile content in the center
 */
export function AnimationContainer({
  leftElement,
  rightElement,
  spread = 'md',
  verticalAlign = 'center',
  showLeft = true,
  showRight = true,
  className = '',
  children
}) {
  // Distance from center / edge
  const getSpreadClass = (side) => {
    switch (spread) {
      case 'tight':
        return side === 'left' ? 'left-1 sm:left-2' : 'right-1 sm:right-2';
      case 'wide':
        return side === 'left' ? '-left-2 sm:-left-6' : '-right-2 sm:-right-6';
      case 'md':
      default:
        return side === 'left' ? 'left-1.5 sm:left-3 md:left-4' : 'right-1.5 sm:right-3 md:right-4';
    }
  };

  const getVerticalAlignClass = () => {
    switch (verticalAlign) {
      case 'top':
        return 'top-4 sm:top-6';
      case 'bottom':
        return 'bottom-4 sm:bottom-6';
      case 'center':
      default:
        return 'top-10 sm:top-12 -translate-y-1/2';
    }
  };

  return (
    <div className={`relative w-full ${className}`}>
      {/* Left Wing Animated Decorative Slot */}
      {showLeft && leftElement && (
        <aside
          aria-hidden="true"
          className={`absolute z-20 pointer-events-none flex items-center justify-center transition-all duration-300 ${getSpreadClass('left')} ${getVerticalAlignClass()}`}
        >
          <div className="transform scale-75 sm:scale-90 md:scale-100 origin-right transition-transform">
            {leftElement}
          </div>
        </aside>
      )}

      {/* Main Profile Content in Center */}
      <div className="relative z-10 w-full">
        {children}
      </div>

      {/* Right Wing Animated Decorative Slot */}
      {showRight && rightElement && (
        <aside
          aria-hidden="true"
          className={`absolute z-20 pointer-events-none flex items-center justify-center transition-all duration-300 ${getSpreadClass('right')} ${getVerticalAlignClass()}`}
        >
          <div className="transform scale-75 sm:scale-90 md:scale-100 origin-left transition-transform">
            {rightElement}
          </div>
        </aside>
      )}
    </div>
  );
}
