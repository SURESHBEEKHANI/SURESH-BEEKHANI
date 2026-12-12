import type { Easing, Transition } from 'motion/react';

/**
 * Velnix Brand Palette Tokens for Motion Surfaces & Accents
 */
export const MOTION_COLORS = {
  richBlack: '#050505',
  graphite: '#111111',
  lime: '#B6FF00',
  white: '#FFFFFF',
  secondaryText: '#A3A3A3',
  limeGlowSubtle: 'rgba(182, 255, 0, 0.18)',
  limeGlowStrong: 'rgba(182, 255, 0, 0.32)',
} as const;

/**
 * Duration scale in seconds
 */
export const MOTION_DURATION = {
  instant: 0.12,
  fast: 0.2,
  base: 0.45,
  slow: 0.65,
  dramatic: 0.85,
} as const;

export type MotionSpeed = keyof typeof MOTION_DURATION;

/**
 * Cubic-bezier easing curves (typed as mutable 4-tuples for Motion compatibility)
 */
export const MOTION_EASING: Record<'out' | 'inOut' | 'sharp' | 'springLike', [number, number, number, number]> = {
  out: [0.22, 1, 0.36, 1],
  inOut: [0.4, 0, 0.2, 1],
  sharp: [0.2, 0, 0, 1],
  springLike: [0.34, 1.56, 0.64, 1],
};

/**
 * Spring physics presets
 */
export const MOTION_SPRING = {
  snappy: { type: 'spring', stiffness: 360, damping: 28, mass: 0.8 },
  gentle: { type: 'spring', stiffness: 180, damping: 22, mass: 1 },
  responsive: { type: 'spring', stiffness: 280, damping: 24, mass: 0.9 },
} as const satisfies Record<string, Transition>;

/**
 * Stagger timing scale in seconds
 */
export const MOTION_STAGGER = {
  tight: 0.04,
  base: 0.08,
  relaxed: 0.12,
  dramatic: 0.16,
} as const;

export type MotionStaggerSpeed = keyof typeof MOTION_STAGGER;

/**
 * Transform offset distances in pixels (kept disciplined to avoid layout jitter)
 */
export const MOTION_DISTANCE = {
  none: 0,
  xs: 8,
  sm: 16,
  md: 24,
  lg: 40,
} as const;

export type MotionDirection = 'up' | 'down' | 'left' | 'right' | 'none';

/**
 * IntersectionObserver viewport defaults for scroll-triggered animations
 */
export interface VelnixViewportOptions {
  once: boolean;
  amount: 'some' | 'all' | number;
  margin: string;
}

export const MOTION_VIEWPORT: VelnixViewportOptions = {
  once: true,
  amount: 0.15,
  margin: '0px 0px -48px 0px',
};

export const MOTION_VIEWPORT_EARLY: VelnixViewportOptions = {
  once: true,
  amount: 'some',
  margin: '0px 0px -24px 0px',
};

/**
 * Progressive enhancement guard:
 * Keeps content immediately visible if IntersectionObserver is unavailable.
 */
export function supportsScrollObserver(): boolean {
  return typeof window !== 'undefined' && 'IntersectionObserver' in window;
}

/**
 * Reduced-motion safe zero-duration transition
 */
export const REDUCED_MOTION_TRANSITION: Transition = {
  duration: 0.01,
};

/**
 * Centralized configuration object exported for convenience
 */
export const motionConfig = {
  colors: MOTION_COLORS,
  duration: MOTION_DURATION,
  easing: MOTION_EASING,
  spring: MOTION_SPRING,
  stagger: MOTION_STAGGER,
  distance: MOTION_DISTANCE,
  viewport: MOTION_VIEWPORT,
  viewportEarly: MOTION_VIEWPORT_EARLY,
} as const;

/**
 * Convert directional intent + distance into GPU-friendly x/y offsets
 */
export function getDirectionOffset(
  direction: MotionDirection = 'up',
  distance: number = MOTION_DISTANCE.md
): { x: number; y: number } {
  switch (direction) {
    case 'up':
      return { x: 0, y: distance };
    case 'down':
      return { x: 0, y: -distance };
    case 'left':
      return { x: distance, y: 0 };
    case 'right':
      return { x: -distance, y: 0 };
    case 'none':
    default:
      return { x: 0, y: 0 };
  }
}

/**
 * Build a standard Motion transition respecting reduced motion
 */
export function createTransition(options?: {
  duration?: number;
  delay?: number;
  ease?: Easing | Easing[];
  reducedMotion?: boolean;
}): Transition {
  if (options?.reducedMotion) {
    return REDUCED_MOTION_TRANSITION;
  }

  return {
    duration: options?.duration ?? MOTION_DURATION.base,
    delay: options?.delay ?? 0,
    ease: options?.ease ?? MOTION_EASING.out,
  };
}

/**
 * Select either the full transition or reduced-motion fallback
 */
export function getReducedMotionTransition(
  transition: Transition,
  reducedMotion: boolean | null
): Transition {
  return reducedMotion ? REDUCED_MOTION_TRANSITION : transition;
}
