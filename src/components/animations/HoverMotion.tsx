import React, { useMemo, type CSSProperties, type ReactNode } from 'react';
import {
  motion,
  useReducedMotion,
  type TargetAndTransition,
} from 'motion/react';
import {
  hoverMotionPresets,
  tapMotionPreset,
  type HoverPreset,
} from './animationVariants';
import { MOTION_DURATION, MOTION_EASING } from './motionConfig';

export type HoverElement = 'div' | 'button' | 'a' | 'article' | 'span';

export interface HoverMotionProps {
  children: ReactNode;
  preset?: HoverPreset;
  hoverScale?: number;
  liftY?: number;
  tapScale?: number | false;
  disabled?: boolean;
  as?: HoverElement;
  className?: string;
  style?: CSSProperties;
  href?: string;
  target?: string;
  rel?: string;
  type?: 'button' | 'submit' | 'reset';
  onClick?: React.MouseEventHandler<HTMLElement>;
  'aria-label'?: string;
}

const HOVER_ELEMENTS = {
  div: motion.div,
  button: motion.button,
  a: motion.a,
  article: motion.article,
  span: motion.span,
} as const;

/**
 * HoverMotion
 * Accessible interactive wrapper providing GPU-friendly hover & press feedback.
 * Disables motion when reduced-motion is preferred or when disabled is true.
 */
export const HoverMotion: React.FC<HoverMotionProps> = ({
  children,
  preset = 'lift',
  hoverScale,
  liftY,
  tapScale = 0.98,
  disabled = false,
  as = 'div',
  className,
  style,
  href,
  target,
  rel,
  type = 'button',
  onClick,
  'aria-label': ariaLabel,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const motionDisabled = disabled || prefersReducedMotion || preset === 'none';

  const whileHover = useMemo<TargetAndTransition | undefined>(() => {
    if (motionDisabled) return undefined;

    const base = hoverMotionPresets[preset as Exclude<HoverPreset, 'none'>];
    const custom: TargetAndTransition = {
      ...base,
      transition: base.transition ?? {
        duration: MOTION_DURATION.fast,
        ease: MOTION_EASING.out,
      },
    };

    if (typeof hoverScale === 'number') {
      custom.scale = hoverScale;
    }
    if (typeof liftY === 'number') {
      custom.y = liftY;
    }

    return custom;
  }, [motionDisabled, preset, hoverScale, liftY]);

  const whileTap = useMemo<TargetAndTransition | undefined>(() => {
    if (motionDisabled || tapScale === false) return undefined;
    return {
      ...tapMotionPreset,
      scale: tapScale,
    };
  }, [motionDisabled, tapScale]);

  const MotionTag = HOVER_ELEMENTS[as];

  const elementProps: Record<string, unknown> = {
    className,
    style,
    onClick,
    'aria-label': ariaLabel,
    whileHover,
    whileTap,
  };

  if (as === 'a') {
    elementProps.href = href;
    elementProps.target = target;
    elementProps.rel = rel;
  } else if (as === 'button') {
    elementProps.type = type;
    elementProps.disabled = disabled;
  }

  return <MotionTag {...elementProps}>{children}</MotionTag>;
};

export default HoverMotion;
