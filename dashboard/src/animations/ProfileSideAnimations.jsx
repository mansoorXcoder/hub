import React, { useState, useEffect } from 'react';
import { AnimationContainer } from './core/AnimationContainer';
import { getActiveProfileAnimation, ANIMATION_PRESETS } from './config/animationRegistry';

/**
 * ProfileSideAnimations
 *
 * Main integration component connecting animations to the profile section.
 * Can be used as a wrapper around profile content or as standalone side wings.
 *
 * Features:
 * - Automatically loads the active animation preset (from localStorage or default)
 * - Safe positioning on left and right flanks with zero overlap
 * - Fully responsive with scale down on small screens
 * - Listens for live storage updates when changed in the Demo Page
 *
 * Props:
 *   presetId    – Optional override for preset ID
 *   customProps – Optional override for preset props
 *   spread      – 'tight' | 'md' | 'wide' (default: 'md')
 *   showLeft    – Boolean (default: true)
 *   showRight   – Boolean (default: true)
 *   children    – Optional content to wrap in center
 */
export function ProfileSideAnimations({
  presetId,
  customProps,
  spread = 'md',
  showLeft,
  showRight,
  className = '',
  children
}) {
  const [config, setConfig] = useState(() => getActiveProfileAnimation());

  // Listen for storage events (e.g., when the user changes presets in the Demo Page in another tab or route)
  useEffect(() => {
    const handleStorage = () => {
      setConfig(getActiveProfileAnimation());
    };
    window.addEventListener('storage', handleStorage);
    window.addEventListener('hub-animation-updated', handleStorage);
    return () => {
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener('hub-animation-updated', handleStorage);
    };
  }, []);

  const activePresetId = presetId || config.presetId;
  const preset = ANIMATION_PRESETS.find(p => p.id === activePresetId) || ANIMATION_PRESETS[0];
  const props = customProps || config.props || preset.defaultProps;
  const leftVisible = showLeft ?? (props.showLeft !== false);
  const rightVisible = showRight ?? (props.showRight !== false);

  // Instantiate the preset component generator
  const elements = typeof preset.component === 'function' ? preset.component(props) : null;
  const leftElement = elements?.left || null;
  const rightElement = elements?.right || null;

  // If wrapping children, use AnimationContainer
  if (children) {
    return (
      <AnimationContainer
        leftElement={leftElement}
        rightElement={rightElement}
        spread={spread}
        showLeft={leftVisible}
        showRight={rightVisible}
        className={className}
      >
        {children}
      </AnimationContainer>
    );
  }

  // Standalone wings for direct inclusion inside existing profile card
  return (
    <>
      {leftVisible && leftElement && (
        <aside
          aria-hidden="true"
          className="absolute left-2 sm:left-4 top-10 sm:top-12 -translate-y-1/2 z-20 pointer-events-none select-none flex items-center justify-center transform scale-75 sm:scale-90 md:scale-100 origin-right transition-transform"
        >
          {leftElement}
        </aside>
      )}

      {rightVisible && rightElement && (
        <aside
          aria-hidden="true"
          className="absolute right-2 sm:right-4 top-10 sm:top-12 -translate-y-1/2 z-20 pointer-events-none select-none flex items-center justify-center transform scale-75 sm:scale-90 md:scale-100 origin-left transition-transform"
        >
          {rightElement}
        </aside>
      )}
    </>
  );
}
