import type { TargetAndTransition, Variants } from 'motion/react';
import {
  MOTION_COLORS,
  MOTION_DISTANCE,
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_SPRING,
  MOTION_STAGGER,
  REDUCED_MOTION_TRANSITION,
  getDirectionOffset,
  type MotionDirection,
} from './motionConfig';

export interface RevealVariantOptions {
  direction?: MotionDirection;
  distance?: number;
  duration?: number;
  delay?: number;
  scale?: number;
  reducedMotion?: boolean;
}

/**
 * Factory for GPU-friendly reveal variants (transform + opacity only)
 */
export function createRevealVariants(options: RevealVariantOptions = {}): Variants {
  const {
    direction = 'up',
    distance = MOTION_DISTANCE.md,
    duration = MOTION_DURATION.base,
    delay = 0,
    scale,
    reducedMotion = false,
  } = options;

  if (reducedMotion) {
    return {
      hidden: { opacity: 1, x: 0, y: 0, scale: 1 },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        scale: 1,
        transition: REDUCED_MOTION_TRANSITION,
      },
    };
  }

  const offset = getDirectionOffset(direction, distance);

  return {
    hidden: {
      opacity: 0,
      x: offset.x,
      y: offset.y,
      ...(typeof scale === 'number' ? { scale } : {}),
    },
    visible: {
      opacity: 1,
      x: 0,
      y: 0,
      ...(typeof scale === 'number' ? { scale: 1 } : {}),
      transition: {
        duration,
        delay,
        ease: MOTION_EASING.out,
      },
    },
  };
}

export interface StaggerContainerOptions {
  staggerDelay?: number;
  delayChildren?: number;
  reducedMotion?: boolean;
}

/**
 * Factory for coordinated stagger parent variants
 */
export function createStaggerContainerVariants(
  options: StaggerContainerOptions = {}
): Variants {
  const {
    staggerDelay = MOTION_STAGGER.base,
    delayChildren = 0.05,
    reducedMotion = false,
  } = options;

  if (reducedMotion) {
    return {
      hidden: { opacity: 1 },
      visible: {
        opacity: 1,
        transition: {
          staggerChildren: 0,
          delayChildren: 0,
        },
      },
    };
  }

  return {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: staggerDelay,
        delayChildren,
      },
    },
  };
}

/**
 * Factory for stagger child item variants
 */
export function createStaggerItemVariants(options: RevealVariantOptions = {}): Variants {
  return createRevealVariants({
    direction: options.direction ?? 'up',
    distance: options.distance ?? MOTION_DISTANCE.sm,
    duration: options.duration ?? MOTION_DURATION.base,
    delay: options.delay ?? 0,
    scale: options.scale,
    reducedMotion: options.reducedMotion ?? false,
  });
}

/**
 * Standard Reusable Presets
 */
export const fadeInVariants: Variants = createRevealVariants({
  direction: 'none',
  distance: 0,
});

export const fadeUpVariants: Variants = createRevealVariants({
  direction: 'up',
  distance: MOTION_DISTANCE.md,
});

export const fadeDownVariants: Variants = createRevealVariants({
  direction: 'down',
  distance: MOTION_DISTANCE.md,
});

export const fadeLeftVariants: Variants = createRevealVariants({
  direction: 'left',
  distance: MOTION_DISTANCE.md,
});

export const fadeRightVariants: Variants = createRevealVariants({
  direction: 'right',
  distance: MOTION_DISTANCE.md,
});

export const scaleInVariants: Variants = createRevealVariants({
  direction: 'none',
  distance: 0,
  scale: 0.95,
});

export const staggerContainerVariants: Variants = createStaggerContainerVariants();
export const staggerItemVariants: Variants = createStaggerItemVariants();

/**
 * Interactive Hover & Tap Presets
 */
export type HoverPreset = 'lift' | 'scale' | 'glow' | 'subtle' | 'none';

export const hoverMotionPresets: Record<Exclude<HoverPreset, 'none'>, TargetAndTransition> = {
  lift: {
    y: -4,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASING.out },
  },
  scale: {
    scale: 1.025,
    transition: MOTION_SPRING.snappy,
  },
  glow: {
    y: -3,
    boxShadow: `0 12px 32px ${MOTION_COLORS.limeGlowSubtle}`,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASING.out },
  },
  subtle: {
    y: -2,
    scale: 1.01,
    transition: { duration: MOTION_DURATION.fast, ease: MOTION_EASING.out },
  },
};

export const tapMotionPreset: TargetAndTransition = {
  scale: 0.98,
  transition: { duration: MOTION_DURATION.instant, ease: MOTION_EASING.sharp },
};
