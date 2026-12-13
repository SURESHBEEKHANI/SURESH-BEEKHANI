import React, { useMemo, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  createStaggerContainerVariants,
  createStaggerItemVariants,
} from './animationVariants';
import {
  MOTION_DISTANCE,
  MOTION_DURATION,
  MOTION_STAGGER,
  MOTION_VIEWPORT,
  supportsScrollObserver,
  type MotionDirection,
} from './motionConfig';

export type StaggerElement =
  | 'div'
  | 'section'
  | 'ul'
  | 'ol'
  | 'article'
  | 'li'
  | 'span';

export interface StaggerContainerProps {
  children: ReactNode;
  staggerDelay?: number;
  delayChildren?: number;
  once?: boolean;
  amount?: 'some' | 'all' | number;
  margin?: string;
  immediate?: boolean;
  as?: Exclude<StaggerElement, 'li' | 'span'>;
  className?: string;
  style?: CSSProperties;
  id?: string;
  'aria-label'?: string;
}

export interface StaggerItemProps {
  children: ReactNode;
  direction?: MotionDirection;
  distance?: number;
  duration?: number;
  scale?: number;
  as?: 'div' | 'li' | 'article' | 'span';
  className?: string;
  style?: CSSProperties;
}

const CONTAINER_ELEMENTS = {
  div: motion.div,
  section: motion.section,
  ul: motion.ul,
  ol: motion.ol,
  article: motion.article,
} as const;

const ITEM_ELEMENTS = {
  div: motion.div,
  li: motion.li,
  article: motion.article,
  span: motion.span,
} as const;

/**
 * StaggerContainer
 * Orchestrates sequential entrance animations for child StaggerItem elements.
 */
export const StaggerContainer: React.FC<StaggerContainerProps> = ({
  children,
  staggerDelay = MOTION_STAGGER.base,
  delayChildren = 0.05,
  once = MOTION_VIEWPORT.once,
  amount = 'some',
  margin = MOTION_VIEWPORT.margin,
  immediate = false,
  as = 'div',
  className,
  style,
  id,
  'aria-label': ariaLabel,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion =
    prefersReducedMotion || (!immediate && !supportsScrollObserver());

  const variants = useMemo(
    () =>
      createStaggerContainerVariants({
        staggerDelay,
        delayChildren,
        reducedMotion: shouldDisableMotion,
      }),
    [staggerDelay, delayChildren, shouldDisableMotion]
  );

  const MotionTag = CONTAINER_ELEMENTS[as];

  if (shouldDisableMotion) {
    return (
      <MotionTag id={id} aria-label={ariaLabel} className={className} style={style}>
        {children}
      </MotionTag>
    );
  }

  if (immediate) {
    return (
      <MotionTag
        id={id}
        aria-label={ariaLabel}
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
      aria-label={ariaLabel}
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

/**
 * StaggerItem
 * Child motion item designed for use inside StaggerContainer.
 */
export const StaggerItem: React.FC<StaggerItemProps> = ({
  children,
  direction = 'up',
  distance = MOTION_DISTANCE.sm,
  duration = MOTION_DURATION.base,
  scale,
  as = 'div',
  className,
  style,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion = prefersReducedMotion || !supportsScrollObserver();

  const variants = useMemo(
    () =>
      createStaggerItemVariants({
        direction,
        distance,
        duration,
        scale,
        reducedMotion: shouldDisableMotion,
      }),
    [direction, distance, duration, scale, shouldDisableMotion]
  );

  const MotionTag = ITEM_ELEMENTS[as];

  if (shouldDisableMotion) {
    return (
      <MotionTag className={className} style={style}>
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag className={className} style={style} variants={variants}>
      {children}
    </MotionTag>
  );
};

export default StaggerContainer;
