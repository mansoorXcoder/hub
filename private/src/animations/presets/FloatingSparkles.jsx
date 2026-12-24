import React from 'react';
import { AnimatedElement } from '../core/AnimatedElement';
import { Sparkles, Sparkle, Star } from 'lucide-react';

/**
 * FloatingSparkles Preset
 *
 * Ambient constellation of shimmering stars, sparks, and energy particles
 * floating smoothly on both flanks of the profile.
 */
export function FloatingSparkles({
  speed = 2.8,
  size = 46,
  className = ''
}) {
  const SparkleGroup = ({ isRight = false }) => (
    <div className={`flex flex-col items-center gap-1.5 ${isRight ? 'items-start' : 'items-end'}`}>
      <AnimatedElement effect="pulse" duration={speed * 0.8} delay={0.2}>
        <Sparkles className="w-5 h-5 text-amber-400 drop-shadow-sm" />
      </AnimatedElement>
      <div className="flex items-center gap-1">
        <AnimatedElement effect="shimmer" duration={speed * 1.2} delay={0.5}>
          <Star className="w-3 h-3 text-theme-accent fill-theme-accent/30" />
        </AnimatedElement>
        <AnimatedElement effect="pulse" duration={speed} delay={0.8}>
          <Sparkle className="w-3.5 h-3.5 text-amber-300 opacity-80" />
        </AnimatedElement>
      </div>
    </div>
  );

  return {
    left: (
      <AnimatedElement effect="float" duration={speed} className={className}>
        <SparkleGroup isRight={false} />
      </AnimatedElement>
    ),
    right: (
      <AnimatedElement effect="float" duration={speed} delay={speed * 0.3} className={className}>
        <SparkleGroup isRight={true} />
      </AnimatedElement>
    )
  };
}
