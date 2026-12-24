import { CyberWings } from '../presets/CyberWings';
import { FloatingSparkles } from '../presets/FloatingSparkles';
import { OrbitingGlyphs } from '../presets/OrbitingGlyphs';
import { PulseWaves } from '../presets/PulseWaves';
import { HoloStickers } from '../presets/HoloStickers';
import { EnergyAura } from '../presets/EnergyAura';
import { SAMPLE_IMAGES, cyberWingSvg, holoShieldSvg, techBracketSvg, pixelStarSvg } from '../../assets/animations/sampleImages';

/**
 * ANIMATION_PRESETS
 *
 * Central catalog of all available side animations.
 * Adding a new preset here automatically makes it available in the Demo Page
 * and across the entire website.
 */
export const ANIMATION_PRESETS = [
  {
    id: 'cyber-wings',
    name: 'Cyber Wings',
    description: 'Blueprint-style cyber wings with feather accents and corner nodes.',
    category: 'Wings & Accents',
    badge: 'Popular',
    component: CyberWings,
    defaultProps: { speed: 3.5, size: 54, glow: true },
    type: 'vector'
  },
  {
    id: 'floating-sparkles',
    name: 'Floating Sparkles',
    description: 'Constellation of glittering tech stars and amber energy sparks.',
    category: 'Sparkles & Energy',
    badge: 'Living',
    component: FloatingSparkles,
    defaultProps: { speed: 2.8, size: 46 },
    type: 'vector'
  },
  {
    id: 'orbiting-glyphs',
    name: 'Orbiting Glyphs',
    description: 'Planetary satellite nodes and dashed blueprint circles rotating smoothly.',
    category: 'Celestial Orbit',
    badge: 'Tech',
    component: OrbitingGlyphs,
    defaultProps: { speed: 4.0, size: 50 },
    type: 'vector'
  },
  {
    id: 'pulse-waves',
    name: 'Pulse Waves',
    description: 'Soundwave signal equalizer bars with rhythmic breathing motion.',
    category: 'Waveforms',
    badge: 'Rhythmic',
    component: PulseWaves,
    defaultProps: { speed: 1.8, size: 48 },
    type: 'vector'
  },
  {
    id: 'holo-stickers',
    name: 'Image Stickers (Wings)',
    description: 'Image-based animation featuring cyber wings with smooth 3D floating.',
    category: 'Image-Based',
    badge: 'Image Support',
    component: HoloStickers,
    defaultProps: {
      leftImage: cyberWingSvg,
      rightImage: cyberWingSvg,
      size: 52,
      speed: 3.2,
      effect: 'float',
      mirrorRight: true
    },
    type: 'image'
  },
  {
    id: 'holo-shields',
    name: 'Holo Shields (Image)',
    description: 'Image-based animation using high-tech crests with subtle pulsing glow.',
    category: 'Image-Based',
    badge: 'Image Support',
    component: HoloStickers,
    defaultProps: {
      leftImage: holoShieldSvg,
      rightImage: holoShieldSvg,
      size: 48,
      speed: 3.0,
      effect: 'pulse',
      mirrorRight: false
    },
    type: 'image'
  },
  {
    id: 'energy-aura',
    name: 'Energy Aura Brackets',
    description: 'Cyber geometric corner brackets with breathing glow accents.',
    category: 'Brackets & Aura',
    badge: 'Minimal',
    component: EnergyAura,
    defaultProps: { speed: 3.6, size: 50 },
    type: 'vector'
  }
];

const preferenceKey = 'hub-profile-animation-v1';

export const STORAGE_KEY_ACTIVE_ANIMATION = 'hub-active-profile-animation';
export const STORAGE_KEY_ANIMATION_CONFIG = 'hub-profile-animation-config';

/**
 * Returns the currently active profile animation configuration.
 * Reads from localStorage if the user chose one in the Demo Page,
 * otherwise falls back to 'cyber-wings' as the default active animation.
 */
export function getActiveProfileAnimation() {
  if (typeof window === 'undefined') {
    return { presetId: 'cyber-wings', props: {} };
  }

  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey) || 'null');
    const savedId = saved?.presetId ?? localStorage.getItem(STORAGE_KEY_ACTIVE_ANIMATION);
    const savedConfigStr = localStorage.getItem(STORAGE_KEY_ANIMATION_CONFIG);
    const rawProps = saved?.props ?? (savedConfigStr ? JSON.parse(savedConfigStr) : {});
    const savedProps = rawProps && typeof rawProps === 'object' && !Array.isArray(rawProps) ? rawProps : {};

    const preset = ANIMATION_PRESETS.find(p => p.id === savedId) || ANIMATION_PRESETS[0];
    return {
      presetId: preset.id,
      preset,
      props: { ...preset.defaultProps, ...savedProps }
    };
  } catch {
    const defaultPreset = ANIMATION_PRESETS[0];
    return {
      presetId: defaultPreset.id,
      preset: defaultPreset,
      props: defaultPreset.defaultProps
    };
  }
}

/**
 * Saves the active profile animation ID and props to localStorage.
 */
export function setActiveProfileAnimation(presetId, customProps = {}) {
  try {
    localStorage.setItem(preferenceKey, JSON.stringify({ presetId, props: customProps }));
    return true;
  } catch {
    return false;
  }
}
