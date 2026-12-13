import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
  useTransform,
} from 'motion/react';
import {
  MOTION_EASING,
  supportsScrollObserver,
} from './motionConfig';

export interface AnimatedCounterProps {
  /** Formatted metric string (e.g. "7+", "50+", "95%") or raw number */
  value: string | number;
  /** Animation duration in seconds */
  duration?: number;
  /** Optional stagger delay in seconds */
  delay?: number;
  /** Trigger count-up only once on first viewport entry (default: true) */
  once?: boolean;
  /** IntersectionObserver threshold (0 to 1) */
  threshold?: number;
  /** Skip viewport observer and animate immediately */
  immediate?: boolean;
  /** Additional classes for the visible counter span */
  className?: string;
}

interface ParsedMetric {
  isNumeric: boolean;
  target: number;
  prefix: string;
  suffix: string;
  decimals: number;
  useGrouping: boolean;
  fallbackText: string;
}

function parseMetricValue(value: string | number): ParsedMetric {
  const raw = String(value).trim();
  const match = raw.match(/^([^0-9.-]*)(-?\d[\d,]*(?:\.\d+)?)(.*)$/);

  if (!match) {
    return {
      isNumeric: false,
      target: 0,
      prefix: '',
      suffix: '',
      decimals: 0,
      useGrouping: false,
      fallbackText: raw,
    };
  }

  const [, prefix, numericPart, suffix] = match;
  const normalized = numericPart.replace(/,/g, '');
  const target = Number.parseFloat(normalized);

  if (!Number.isFinite(target)) {
    return {
      isNumeric: false,
      target: 0,
      prefix: '',
      suffix: '',
      decimals: 0,
      useGrouping: false,
      fallbackText: raw,
    };
  }

  const decimalIndex = normalized.indexOf('.');
  const decimals = decimalIndex >= 0 ? normalized.length - decimalIndex - 1 : 0;
  const useGrouping = numericPart.includes(',');

  return {
    isNumeric: true,
    target,
    prefix,
    suffix,
    decimals,
    useGrouping,
    fallbackText: raw,
  };
}

/**
 * AnimatedCounter
 * Accessible number count-up powered by Motion values (no setInterval/timers).
 * Supports suffixes (+, %), prefixes, decimals, reduced motion, and progressive enhancement.
 */
export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  duration = 1.35,
  delay = 0,
  once = true,
  threshold = 0.25,
  immediate = false,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const hasObserver = supportsScrollObserver();
  const shouldDisableMotion = prefersReducedMotion || (!immediate && !hasObserver);

  const parsed = useMemo(() => parseMetricValue(value), [value]);

  const formatter = useMemo(
    () =>
      new Intl.NumberFormat('en-US', {
        minimumFractionDigits: parsed.decimals,
        maximumFractionDigits: parsed.decimals,
        useGrouping: parsed.useGrouping,
      }),
    [parsed.decimals, parsed.useGrouping],
  );

  const ref = useRef<HTMLSpanElement>(null);
  const [hasEntered, setHasEntered] = useState(
    immediate || shouldDisableMotion,
  );

  const count = useMotionValue(shouldDisableMotion ? parsed.target : 0);

  const display = useTransform(count, (latest) => {
    if (!parsed.isNumeric) return parsed.fallbackText;
    const factor = 10 ** parsed.decimals;
    const rounded = Math.round(latest * factor) / factor;
    return `${parsed.prefix}${formatter.format(rounded)}${parsed.suffix}`;
  });

  useEffect(() => {
    if (immediate || shouldDisableMotion) {
      setHasEntered(true);
      return;
    }

    const node = ref.current;
    if (!node || !supportsScrollObserver()) {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const intersecting = entries.some((entry) => entry.isIntersecting);
        if (intersecting) {
          setHasEntered(true);
          if (once) {
            observer.disconnect();
          }
        } else if (!once) {
          setHasEntered(false);
        }
      },
      { threshold },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, once, shouldDisableMotion, threshold]);

  useEffect(() => {
    if (!parsed.isNumeric) return;

    if (shouldDisableMotion) {
      count.set(parsed.target);
      return;
    }

    if (!hasEntered) {
      if (!once) {
        count.set(0);
      }
      return;
    }

    const controls = animate(count, parsed.target, {
      duration,
      delay,
      ease: MOTION_EASING.out,
    });

    return () => controls.stop();
  }, [
    count,
    delay,
    duration,
    hasEntered,
    once,
    parsed.isNumeric,
    parsed.target,
    shouldDisableMotion,
  ]);

  const formattedFinal = parsed.isNumeric
    ? `${parsed.prefix}${formatter.format(parsed.target)}${parsed.suffix}`
    : parsed.fallbackText;

  return (
    <>
      <span className="sr-only">{formattedFinal}</span>
      <motion.span
        ref={ref}
        aria-hidden="true"
        className={`inline-block tabular-nums ${className}`.trim()}
      >
        {parsed.isNumeric ? display : parsed.fallbackText}
      </motion.span>
    </>
  );
};

export default AnimatedCounter;
