/**
 * Profile Side Animations Library
 *
 * Modular, extensible animation library for decorative effects
 * surrounding the profile section.
 */

// Core layout & primitives
export { AnimationContainer } from './core/AnimationContainer';
export { AnimatedElement } from './core/AnimatedElement';
export { ImageAnimation } from './core/ImageAnimation';

// Main profile connector
export { ProfileSideAnimations } from './ProfileSideAnimations';

// Presets
export { CyberWings } from './presets/CyberWings';
export { FloatingSparkles } from './presets/FloatingSparkles';
export { OrbitingGlyphs } from './presets/OrbitingGlyphs';
export { PulseWaves } from './presets/PulseWaves';
export { HoloStickers } from './presets/HoloStickers';
export { EnergyAura } from './presets/EnergyAura';

// Image assets & registry
export {
  SAMPLE_IMAGES,
  cyberWingSvg,
  techBracketSvg,
  holoShieldSvg,
  pixelStarSvg,
  circuitNodeSvg,
  energyOrbSvg
} from '../assets/animations/sampleImages';

export {
  ANIMATION_PRESETS,
  getActiveProfileAnimation,
  setActiveProfileAnimation
} from './config/animationRegistry';
