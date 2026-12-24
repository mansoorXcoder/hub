import React from 'react';
import { ImageAnimation } from '../core/ImageAnimation';
import { cyberWingSvg, holoShieldSvg } from '../../assets/animations/sampleImages';

/**
 * HoloStickers Preset (Image-Based Animation)
 *
 * Supports rendering custom images, icons, or badges with floating, bobbing,
 * and 3D tilting motion.
 *
 * Props:
 *   leftImage   – URL / SVG data of left image (defaults to sample cyberWing)
 *   rightImage  – URL / SVG data of right image (defaults to mirrored cyberWing or holoShield)
 *   size        – Image dimension in px
 *   speed       – Animation duration in seconds
 *   effect      – 'float' | 'swing' | 'pulse' | 'glow' | 'bounce'
 *   mirrorRight – Auto-mirror the right image for symmetry
 */
export function HoloStickers({
  leftImage = cyberWingSvg,
  rightImage = cyberWingSvg,
  size = 50,
  speed = 3.2,
  effect = 'float',
  mirrorRight = true,
  className = ''
}) {
  return {
    left: (
      <ImageAnimation
        src={leftImage}
        alt="Left decorative sticker"
        size={size}
        speed={speed}
        effect={effect}
        mirror={false}
        className={className}
      />
    ),
    right: (
      <ImageAnimation
        src={rightImage}
        alt="Right decorative sticker"
        size={size}
        speed={speed}
        delay={speed * 0.25}
        effect={effect}
        mirror={mirrorRight}
        className={className}
      />
    )
  };
}
