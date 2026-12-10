import React from 'react';
import { AnimatedElement } from '../core/AnimatedElement';

/**
 * PulseWaves Preset
 *
 * Animated audio spectrum / signal pulse waves.
 * Echoes the wavy line blueprint accent with active living rhythm.
 */
export function PulseWaves({
  speed = 1.8,
  size = 48,
  className = ''
}) {
  const WaveBars = ({ isRight = false }) => {
    const bars = [12, 24, 38, 20, 30];
    const ordered = isRight ? [...bars].reverse() : bars;

    return (
      <div className="flex items-center gap-1 h-12">
        {ordered.map((height, idx) => (
          <AnimatedElement
            key={idx}
            effect="wave"
            duration={speed + (idx * 0.15)}
            delay={idx * 0.12}
            direction="alternate"
          >
            <div
              className="w-1 rounded-full bg-theme-accent transition-all"
              style={{
                height: `${height}px`,
                opacity: 0.4 + ((idx % 3) * 0.25)
              }}
            />
          </AnimatedElement>
        ))}
      </div>
    );
  };

  return {
    left: (
      <AnimatedElement effect="float" duration={speed * 2} className={className}>
        <WaveBars isRight={false} />
      </AnimatedElement>
    ),
    right: (
      <AnimatedElement effect="float" duration={speed * 2} delay={0.4} className={className}>
        <WaveBars isRight={true} />
      </AnimatedElement>
    )
  };
}
