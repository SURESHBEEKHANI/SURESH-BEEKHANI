import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  type Transition,
} from 'motion/react';
import {
  MOTION_COLORS,
  MOTION_DURATION,
  MOTION_EASING,
  REDUCED_MOTION_TRANSITION,
  supportsScrollObserver,
} from './motionConfig';

export interface LogoMotionProps {
  src?: string;
  alt?: string;
  width?: number;
  height?: number;
  displayHeight: number;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  /** Trigger initial reveal when scrolled into view (e.g., footer) vs on mount (e.g., fixed navbar). */
  revealOnView?: boolean;
  className?: string;
}

const MAGNETIC_SPRING = {
  stiffness: 260,
  damping: 22,
  mass: 0.6,
} as const;

const HOVER_SCALE_SPRING: Transition = {
  type: 'spring',
  stiffness: 320,
  damping: 24,
  mass: 0.7,
};

const REVEAL_DELAY = 0.08;
const REVEAL_DURATION = 0.52;
const REVEAL_SWEEP_DELAY = 0.24;
const REVEAL_SWEEP_DURATION = 0.78;

const MAX_MAGNETIC_X = 4;
const MAX_MAGNETIC_Y = 2.5;

/**
 * LogoMotion
 * Reusable Velnix logo motion wrapper:
 * - Coordinated opacity + scale entrance with a logo-masked lime light sweep
 * - Subtle spring-driven magnetic cursor attraction, hover scale, dynamic #B6FF00 glow, and hover light reflection
 * - Strictly GPU-friendly transforms/opacity and full prefers-reduced-motion compliance
 */
export const LogoMotion: React.FC<LogoMotionProps> = ({
  src = '/image/logo/logo1.png',
  alt = 'Velnix Solutions',
  width = 2172,
  height = 724,
  displayHeight,
  loading,
  decoding = 'async',
  revealOnView = false,
  className,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableScrollReveal =
    prefersReducedMotion || (revealOnView && !supportsScrollObserver());
  const useViewportReveal = revealOnView && !shouldDisableScrollReveal;

  const containerRef = useRef<HTMLSpanElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [hasRevealed, setHasRevealed] = useState(!useViewportReveal);
  const [canHover, setCanHover] = useState(false);

  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const springX = useSpring(rawX, MAGNETIC_SPRING);
  const springY = useSpring(rawY, MAGNETIC_SPRING);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!useViewportReveal) {
      setHasRevealed(true);
    }
  }, [useViewportReveal]);

  useEffect(() => {
    if (prefersReducedMotion || !canHover) {
      rawX.set(0);
      rawY.set(0);
      setIsHovered(false);
    }
  }, [prefersReducedMotion, canHover, rawX, rawY]);

  const handlePointerEnter = useCallback(
    (event: React.PointerEvent<HTMLSpanElement>) => {
      if (prefersReducedMotion || !canHover || event.pointerType === 'touch') {
        return;
      }
      setIsHovered(true);
    },
    [prefersReducedMotion, canHover],
  );

  const handlePointerMove = useCallback(
    (event: React.PointerEvent<HTMLSpanElement>) => {
      if (prefersReducedMotion || !canHover || event.pointerType === 'touch') {
        return;
      }
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;

      const normX = Math.max(
        -1,
        Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1),
      );
      const normY = Math.max(
        -1,
        Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1),
      );

      rawX.set(normX * MAX_MAGNETIC_X);
      rawY.set(normY * MAX_MAGNETIC_Y);
    },
    [prefersReducedMotion, canHover, rawX, rawY],
  );

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
  }, [rawX, rawY]);

  const revealMotionProps = prefersReducedMotion
    ? { initial: false as const, animate: { opacity: 1, scale: 1 } }
    : useViewportReveal
      ? {
          initial: { opacity: 0, scale: 0.94 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true, amount: 'some' as const },
          onViewportEnter: () => setHasRevealed(true),
        }
      : {
          initial: { opacity: 0, scale: 0.94 },
          animate: { opacity: 1, scale: 1 },
        };

  const maskStyle: React.CSSProperties = {
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskSize: 'contain',
    maskSize: 'contain',
    WebkitMaskRepeat: 'no-repeat',
    maskRepeat: 'no-repeat',
    WebkitMaskPosition: 'center',
    maskPosition: 'center',
  };

  return (
    <motion.span
      ref={containerRef}
      {...revealMotionProps}
      transition={
        prefersReducedMotion
          ? REDUCED_MOTION_TRANSITION
          : {
              duration: REVEAL_DURATION,
              delay: REVEAL_DELAY,
              ease: MOTION_EASING.out,
            }
      }
      onPointerEnter={handlePointerEnter}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative inline-flex select-none items-center ${className ?? ''}`}
    >
      <motion.span
        className="relative inline-flex items-center"
        style={
          prefersReducedMotion
            ? undefined
            : {
                x: springX,
                y: springY,
                transformOrigin: 'center center',
              }
        }
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: isHovered ? 1.045 : 1,
              }
        }
        transition={
          prefersReducedMotion ? REDUCED_MOTION_TRANSITION : HOVER_SCALE_SPRING
        }
      >
        {/* Dynamic #B6FF00 ambient lime aura behind the logo */}
        {!prefersReducedMotion && (
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-x-3 -inset-y-2 z-0 rounded-full"
            style={{
              background:
                'radial-gradient(ellipse 70% 64% at 50% 50%, rgba(182, 255, 0, 0.26) 0%, rgba(182, 255, 0, 0.09) 52%, transparent 78%)',
              filter: 'blur(9px)',
            }}
            initial={false}
            animate={{
              opacity: isHovered ? 1 : 0,
              scale: isHovered ? 1.06 : 0.88,
            }}
            transition={HOVER_SCALE_SPRING}
          />
        )}

        {/* Original logo asset with preserved proportions + smooth perimeter lime glow */}
        <motion.img
          src={src}
          alt={alt}
          width={width}
          height={height}
          loading={loading}
          decoding={decoding}
          style={{ height: displayHeight, width: 'auto' }}
          className="relative z-10 block"
          initial={false}
          animate={
            prefersReducedMotion
              ? undefined
              : {
                  filter: isHovered
                    ? `drop-shadow(0 0 9px rgba(182, 255, 0, 0.38))`
                    : 'drop-shadow(0 0 0px rgba(182, 255, 0, 0))',
                }
          }
          transition={
            prefersReducedMotion
              ? REDUCED_MOTION_TRANSITION
              : {
                  duration: MOTION_DURATION.fast + 0.08,
                  ease: MOTION_EASING.out,
                }
          }
        />

        {/* Logo-masked light sweeps (initial reveal + interactive hover reflection) */}
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
            style={maskStyle}
          >
            {/* Initial reveal lime light-sweep */}
            <motion.span
              className="absolute inset-y-[-20%] left-0 w-[52%]"
              style={{
                background: `linear-gradient(108deg, transparent 0%, rgba(182, 255, 0, 0.14) 26%, ${MOTION_COLORS.lime} 48%, rgba(255, 255, 255, 0.85) 52%, rgba(182, 255, 0, 0.22) 72%, transparent 100%)`,
              }}
              initial={{ x: '-140%', skewX: -18, opacity: 0 }}
              animate={
                hasRevealed
                  ? { x: '250%', skewX: -18, opacity: [0, 0.9, 0.9, 0] }
                  : { x: '-140%', skewX: -18, opacity: 0 }
              }
              transition={{
                duration: REVEAL_SWEEP_DURATION,
                delay: REVEAL_SWEEP_DELAY,
                ease: MOTION_EASING.out,
                times: [0, 0.2, 0.8, 1],
              }}
            />

            {/* Hover animated light reflection across the logo */}
            <motion.span
              className="absolute inset-y-[-20%] left-0 w-[46%]"
              style={{
                background:
                  'linear-gradient(108deg, transparent 0%, rgba(182, 255, 0, 0.18) 28%, rgba(255, 255, 255, 0.82) 50%, rgba(182, 255, 0, 0.32) 72%, transparent 100%)',
              }}
              initial={{ x: '-140%', skewX: -18, opacity: 0 }}
              animate={
                isHovered
                  ? { x: '250%', skewX: -18, opacity: [0, 0.85, 0.85, 0] }
                  : { x: '-140%', skewX: -18, opacity: 0 }
              }
              transition={
                isHovered
                  ? {
                      x: { duration: 0.68, ease: MOTION_EASING.out },
                      opacity: {
                        duration: 0.68,
                        ease: MOTION_EASING.out,
                        times: [0, 0.2, 0.8, 1],
                      },
                    }
                  : {
                      x: { duration: 0.01, delay: 0.18 },
                      opacity: { duration: 0.18, ease: MOTION_EASING.out },
                    }
              }
            />
          </span>
        )}
      </motion.span>
    </motion.span>
  );
};

export default LogoMotion;
