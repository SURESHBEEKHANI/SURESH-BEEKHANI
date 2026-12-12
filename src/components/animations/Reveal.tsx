import React, { useMemo, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { createRevealVariants } from './animationVariants';
import {
  MOTION_DISTANCE,
  MOTION_DURATION,
  MOTION_VIEWPORT,
  supportsScrollObserver,
  type MotionDirection,
} from './motionConfig';

export type RevealElement =
  | 'div'
  | 'section'
  | 'article'
  | 'header'
  | 'footer'
  | 'span'
  | 'li';

export interface RevealProps {
  children: ReactNode;
  direction?: MotionDirection;
  distance?: number;
  duration?: number;
  delay?: number;
  scale?: number;
  once?: boolean;
  amount?: 'some' | 'all' | number;
  margin?: string;
  immediate?: boolean;
  as?: RevealElement;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

const MOTION_ELEMENTS = {
  div: motion.div,
  section: motion.section,
  article: motion.article,
  header: motion.header,
  footer: motion.footer,
  span: motion.span,
  li: motion.li,
} as const;

/**
 * Reveal
 * Scroll-triggered or mount-triggered GPU-composited entrance wrapper.
 * Automatically respects user reduced-motion preferences with zero layout shift.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  direction = 'up',
  distance = MOTION_DISTANCE.md,
  duration = MOTION_DURATION.base,
  delay = 0,
  scale,
  once = MOTION_VIEWPORT.once,
  amount = MOTION_VIEWPORT.amount,
  margin = MOTION_VIEWPORT.margin,
  immediate = false,
  as = 'div',
  className,
  style,
  id,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion =
    prefersReducedMotion || (!immediate && !supportsScrollObserver());

  const variants = useMemo(
    () =>
      createRevealVariants({
        direction,
        distance,
        duration,
        delay,
        scale,
        reducedMotion: shouldDisableMotion,
      }),
    [direction, distance, duration, delay, scale, shouldDisableMotion]
  );

  const MotionTag = MOTION_ELEMENTS[as];

  if (shouldDisableMotion) {
    return (
      <MotionTag id={id} className={className} style={style}>
        {children}
      </MotionTag>
    );
  }

  if (immediate) {
    return (
      <MotionTag
        id={id}
        className={className}
        style={style}
        variants={variants}
        initial="hidden"
        animate="visible"
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      id={id}
      className={className}
      style={style}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount, margin }}
    >
      {children}
    </MotionTag>
  );
};

export default Reveal;
