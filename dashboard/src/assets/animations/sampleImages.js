/**
 * Sample Image Assets for Image-Based Animations
 *
 * Provides crisp vector SVG data URLs and illustrations for decorative side animations.
 * You can also use external PNG/JPG/WebP/GIF URLs or upload your own files in the Demo Page.
 */

// 1. Cyber Wing Accent (Left & Right)
export const cyberWingSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><path d="M10 50 Q 50 10 90 20 Q 70 50 85 80 Q 45 60 10 50 Z" fill="rgba(142, 182, 155, 0.25)" stroke="%238EB69B" stroke-width="2" stroke-linejoin="round"/><path d="M25 50 Q 55 25 80 30 Q 65 52 75 70 Q 48 55 25 50 Z" fill="rgba(142, 182, 155, 0.15)" stroke="%238EB69B" stroke-width="1.5" stroke-dasharray="2,2"/><circle cx="85" cy="20" r="3" fill="%238EB69B"/><circle cx="80" cy="80" r="2.5" fill="%238EB69B"/></svg>`;

// 2. Blueprint Tech Bracket (Left / Right Flank)
export const techBracketSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 120" fill="none"><path d="M70 10 L 20 10 L 20 45 L 10 60 L 20 75 L 20 110 L 70 110" stroke="%238EB69B" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="60" r="4" fill="%238EB69B"/><line x1="30" y1="20" x2="60" y2="20" stroke="%238EB69B" stroke-width="1" stroke-dasharray="3,3"/><line x1="30" y1="100" x2="60" y2="100" stroke="%238EB69B" stroke-width="1" stroke-dasharray="3,3"/></svg>`;

// 3. Hologram Shield / Crest
export const holoShieldSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" fill="none"><polygon points="50,10 85,25 80,65 50,90 20,65 15,25" fill="rgba(142, 182, 155, 0.2)" stroke="%238EB69B" stroke-width="2"/><polygon points="50,22 75,34 70,60 50,78 30,60 25,34" fill="none" stroke="%238EB69B" stroke-width="1.2" stroke-dasharray="3,2"/><circle cx="50" cy="50" r="8" fill="none" stroke="%238EB69B" stroke-width="1.5"/><circle cx="50" cy="50" r="3" fill="%238EB69B"/></svg>`;

// 4. Pixel Energy Star / Spark
export const pixelStarSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64" fill="none"><path d="M32 4 L38 24 L58 24 L42 36 L48 56 L32 44 L16 56 L22 36 L6 24 L26 24 Z" fill="rgba(251, 191, 36, 0.3)" stroke="%23FBBF24" stroke-width="2" stroke-linejoin="round"/><circle cx="32" cy="32" r="4" fill="%23FBBF24"/></svg>`;

// 5. Tech Circuit Satellite Node
export const circuitNodeSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="28" stroke="%238EB69B" stroke-width="1.5" stroke-dasharray="4,3"/><circle cx="40" cy="40" r="16" fill="rgba(142, 182, 155, 0.15)" stroke="%238EB69B" stroke-width="2"/><circle cx="40" cy="40" r="5" fill="%238EB69B"/><line x1="40" y1="5" x2="40" y2="24" stroke="%238EB69B" stroke-width="2"/><circle cx="40" cy="5" r="3" fill="%238EB69B"/><line x1="75" y1="40" x2="56" y2="40" stroke="%238EB69B" stroke-width="2"/><circle cx="75" cy="40" r="3" fill="%238EB69B"/></svg>`;

// 6. Flame / Aura Orb
export const energyOrbSvg = `data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" fill="none"><circle cx="40" cy="40" r="24" fill="rgba(56, 189, 248, 0.2)" stroke="%2338BDF8" stroke-width="1.8"/><circle cx="40" cy="40" r="12" fill="rgba(56, 189, 248, 0.4)" stroke="%2338BDF8" stroke-width="1.5"/><circle cx="40" cy="40" r="4" fill="%23FFFFFF"/></svg>`;

export const SAMPLE_IMAGES = [
  {
    id: 'cyber-wing',
    name: 'Cyber Wing',
    url: cyberWingSvg,
    category: 'Wings & Accents',
    defaultSize: 52,
    recommendedEffect: 'float'
  },
  {
    id: 'tech-bracket',
    name: 'Blueprint Bracket',
    url: techBracketSvg,
    category: 'Tech Brackets',
    defaultSize: 48,
    recommendedEffect: 'pulse'
  },
  {
    id: 'holo-shield',
    name: 'Holo Shield',
    url: holoShieldSvg,
    category: 'Shields & Emblems',
    defaultSize: 50,
    recommendedEffect: 'tilt'
  },
  {
    id: 'pixel-star',
    name: 'Pixel Star',
    url: pixelStarSvg,
    category: 'Sparkles & Energy',
    defaultSize: 42,
    recommendedEffect: 'pulse'
  },
  {
    id: 'circuit-node',
    name: 'Circuit Satellite',
    url: circuitNodeSvg,
    category: 'Orbiters',
    defaultSize: 46,
    recommendedEffect: 'spin'
  },
  {
    id: 'energy-orb',
    name: 'Energy Core',
    url: energyOrbSvg,
    category: 'Aura Orbs',
    defaultSize: 44,
    recommendedEffect: 'glow'
  }
];
