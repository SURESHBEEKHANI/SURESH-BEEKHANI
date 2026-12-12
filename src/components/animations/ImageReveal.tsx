import React, { type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_VIEWPORT,
  supportsScrollObserver,
} from './motionConfig';

export interface ImageRevealProps {
  src?: string;
  alt?: string;
  children?: ReactNode;
  className?: string;
  containerClassName?: string;
  style?: CSSProperties;
  containerStyle?: CSSProperties;
  loading?: 'lazy' | 'eager';
  decoding?: 'async' | 'sync' | 'auto';
  delay?: number;
  duration?: number;
  initialScale?: number;
  once?: boolean;
  amount?: 'some' | 'all' | number;
  margin?: string;
  immediate?: boolean;
}

/**
 * ImageReveal
 * Scroll-triggered GPU-composited media reveal (subtle scale settle + opacity).
 * Preserves aspect-ratio container bounds to avoid layout shifts and falls back
 * to immediate static display when reduced motion or IntersectionObserver is unavailable.
 */
export const ImageReveal: React.FC<ImageRevealProps> = ({
  src,
  alt = '',
  children,
  className = 'h-full w-full object-cover',
  containerClassName = '',
  style,
  containerStyle,
  loading = 'lazy',
  decoding = 'async',
  delay = 0,
  duration = MOTION_DURATION.slow,
  initialScale = 1.07,
  once = MOTION_VIEWPORT.once,
  amount = 0.12,
  margin = MOTION_VIEWPORT.margin,
  immediate = false,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion =
    prefersReducedMotion || (!immediate && !supportsScrollObserver());

  const mediaContent = children ?? (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      className={className}
      style={style}
    />
  );

  if (shouldDisableMotion) {
    return (
      <div
        className={`relative overflow-hidden ${containerClassName}`.trim()}
        style={containerStyle}
      >
        {mediaContent}
      </div>
    );
  }

  const triggerProps = immediate
    ? {
        initial: { opacity: 0, scale: initialScale },
        animate: { opacity: 1, scale: 1 },
      }
    : {
        initial: { opacity: 0, scale: initialScale },
        whileInView: { opacity: 1, scale: 1 },
        viewport: { once, amount, margin },
      };

  return (
    <div
      className={`relative overflow-hidden ${containerClassName}`.trim()}
      style={containerStyle}
    >
      <motion.div
        {...triggerProps}
        transition={{
          delay,
          duration,
          ease: MOTION_EASING.out,
        }}
        className="h-full w-full will-change-transform"
      >
        {mediaContent}
      </motion.div>
    </div>
  );
};

export default ImageReveal;
