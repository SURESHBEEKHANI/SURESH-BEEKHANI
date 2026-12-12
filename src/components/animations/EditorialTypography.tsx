import React, { useMemo, type CSSProperties, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  MOTION_COLORS,
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_VIEWPORT,
  supportsScrollObserver,
} from './motionConfig';

export type HeadingTag = 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'div';
export type TypographyMotionVariant = 'words' | 'lines' | 'chars';

export interface EditorialSegment {
  text: string;
  accent?: boolean;
  newLine?: boolean;
}

export interface EditorialHeadingProps {
  as?: HeadingTag;
  text?: string;
  accentText?: string;
  segments?: EditorialSegment[];
  variant?: TypographyMotionVariant;
  delay?: number;
  staggerDelay?: number;
  duration?: number;
  immediate?: boolean;
  once?: boolean;
  amount?: 'some' | 'all' | number;
  underlineAccent?: boolean;
  className?: string;
  style?: CSSProperties;
  id?: string;
}

const MAX_CHAR_ANIMATION_LENGTH = 36;

/**
 * Normalize props into structured text segments
 */
function normalizeSegments(
  text?: string,
  accentText?: string,
  segments?: EditorialSegment[]
): EditorialSegment[] {
  if (segments && segments.length > 0) {
    return segments;
  }

  const out: EditorialSegment[] = [];
  if (text) {
    out.push({ text, accent: false });
  }
  if (accentText) {
    out.push({ text: accentText, accent: true });
  }
  return out;
}

/**
 * Join segments into a clean string for screen readers
 */
function buildAccessibleText(segments: EditorialSegment[]): string {
  return segments
    .map((s) => s.text.trim())
    .filter(Boolean)
    .join(' ');
}

/**
 * Group segments into explicit visual lines
 */
function splitIntoLines(segments: EditorialSegment[]): EditorialSegment[][] {
  const lines: EditorialSegment[][] = [[]];
  for (const segment of segments) {
    if (segment.newLine && lines[lines.length - 1].length > 0) {
      lines.push([]);
    }
    lines[lines.length - 1].push(segment);
  }
  return lines;
}

/**
 * EditorialEyebrow
 * Compact uppercase section label with animated Velnix Lime hairline rule.
 */
export interface EditorialEyebrowProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  once?: boolean;
  centered?: boolean;
  className?: string;
  style?: CSSProperties;
}

export const EditorialEyebrow: React.FC<EditorialEyebrowProps> = ({
  children,
  delay = 0,
  immediate = false,
  once = MOTION_VIEWPORT.once,
  centered = false,
  className = '',
  style,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion =
    prefersReducedMotion || (!immediate && !supportsScrollObserver());

  const baseClass = `inline-flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] ${
    centered ? 'justify-center' : 'justify-start'
  } ${className}`.trim();

  if (shouldDisableMotion) {
    return (
      <div className={baseClass} style={{ color: MOTION_COLORS.lime, ...style }}>
        <span
          className="h-px w-8 shrink-0"
          style={{ background: MOTION_COLORS.lime }}
          aria-hidden="true"
        />
        <span>{children}</span>
      </div>
    );
  }

  const motionProps = immediate
    ? { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 10 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once, amount: 0.3 },
      };

  const ruleProps = immediate
    ? { initial: { scaleX: 0 }, animate: { scaleX: 1 } }
    : {
        initial: { scaleX: 0 },
        whileInView: { scaleX: 1 },
        viewport: { once, amount: 0.3 },
      };

  return (
    <motion.div
      {...motionProps}
      transition={{
        delay,
        duration: MOTION_DURATION.base,
        ease: MOTION_EASING.out,
      }}
      className={baseClass}
      style={{ color: MOTION_COLORS.lime, ...style }}
    >
      <motion.span
        {...ruleProps}
        transition={{
          delay: delay + 0.04,
          duration: MOTION_DURATION.base,
          ease: MOTION_EASING.out,
        }}
        className="h-px w-8 shrink-0 origin-left"
        style={{ background: MOTION_COLORS.lime }}
        aria-hidden="true"
      />
      <span>{children}</span>
    </motion.div>
  );
};

/**
 * AnimatedAccent
 * Standalone animated accent text phrase with optional lime hairline reveal.
 */
export interface AnimatedAccentProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  once?: boolean;
  underline?: boolean;
  className?: string;
}

export const AnimatedAccent: React.FC<AnimatedAccentProps> = ({
  children,
  delay = 0.12,
  immediate = false,
  once = MOTION_VIEWPORT.once,
  underline = false,
  className = '',
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion =
    prefersReducedMotion || (!immediate && !supportsScrollObserver());

  if (shouldDisableMotion) {
    return (
      <span
        className={`relative inline-block ${className}`.trim()}
        style={{ color: MOTION_COLORS.lime }}
      >
        {children}
      </span>
    );
  }

  const animProps = immediate
    ? { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 } }
    : {
        initial: { opacity: 0, y: 8 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once, amount: 0.25 },
      };

  return (
    <motion.span
      {...animProps}
      transition={{
        delay,
        duration: MOTION_DURATION.base,
        ease: MOTION_EASING.out,
      }}
      className={`relative inline-block ${className}`.trim()}
      style={{ color: MOTION_COLORS.lime }}
    >
      {children}
      {underline && (
        <motion.span
          aria-hidden="true"
          initial={{ scaleX: 0 }}
          {...(immediate
            ? { animate: { scaleX: 1 } }
            : {
                whileInView: { scaleX: 1 },
                viewport: { once, amount: 0.25 },
              })}
          transition={{
            delay: delay + 0.14,
            duration: MOTION_DURATION.base,
            ease: MOTION_EASING.out,
          }}
          className="absolute inset-x-0 -bottom-1 h-[2px] origin-left rounded-full"
          style={{ background: MOTION_COLORS.lime }}
        />
      )}
    </motion.span>
  );
};

/**
 * EditorialSubtext
 * Supporting heading copy with subtle fade + upward glide (intended for lead subheadings, not every body paragraph).
 */
export interface EditorialSubtextProps {
  children: ReactNode;
  as?: 'p' | 'div' | 'span';
  delay?: number;
  immediate?: boolean;
  once?: boolean;
  className?: string;
  style?: CSSProperties;
}

const SUBTEXT_TAGS = {
  p: motion.p,
  div: motion.div,
  span: motion.span,
} as const;

export const EditorialSubtext: React.FC<EditorialSubtextProps> = ({
  children,
  as = 'p',
  delay = 0.14,
  immediate = false,
  once = MOTION_VIEWPORT.once,
  className = '',
  style,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion =
    prefersReducedMotion || (!immediate && !supportsScrollObserver());
  const MotionTag = SUBTEXT_TAGS[as];

  if (shouldDisableMotion) {
    return (
      <MotionTag className={className} style={style}>
        {children}
      </MotionTag>
    );
  }

  if (immediate) {
    return (
      <MotionTag
        className={className}
        style={style}
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          delay,
          duration: MOTION_DURATION.base,
          ease: MOTION_EASING.out,
        }}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      style={style}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount: 0.2 }}
      transition={{
        delay,
        duration: MOTION_DURATION.base,
        ease: MOTION_EASING.out,
      }}
    >
      {children}
    </MotionTag>
  );
};

/**
 * EditorialHeading
 * Semantic heading component supporting line-by-line, staggered word, and short-heading character reveals.
 * Preserves full screen-reader semantics via an sr-only accessible text node paired with aria-hidden visual spans.
 */
export const EditorialHeading: React.FC<EditorialHeadingProps> = ({
  as = 'h2',
  text,
  accentText,
  segments,
  variant = 'words',
  delay = 0,
  staggerDelay,
  duration = 0.52,
  immediate = false,
  once = MOTION_VIEWPORT.once,
  amount = 0.25,
  underlineAccent = false,
  className = '',
  style,
  id,
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion =
    prefersReducedMotion || (!immediate && !supportsScrollObserver());

  const normalized = useMemo(
    () => normalizeSegments(text, accentText, segments),
    [text, accentText, segments]
  );

  const accessibleText = useMemo(
    () => buildAccessibleText(normalized),
    [normalized]
  );

  const effectiveVariant: TypographyMotionVariant =
    variant === 'chars' && accessibleText.length > MAX_CHAR_ANIMATION_LENGTH
      ? 'words'
      : variant;

  const HeadingElement = as;

  // Reduced motion or no scroll observer: render clean semantic HTML directly without split nodes
  if (shouldDisableMotion) {
    return (
      <HeadingElement id={id} className={className} style={style}>
        {normalized.map((seg, idx) => (
          <React.Fragment key={idx}>
            {seg.newLine && idx > 0 && <br />}
            {!seg.newLine && idx > 0 && ' '}
            {seg.accent ? (
              <span style={{ color: MOTION_COLORS.lime }}>{seg.text}</span>
            ) : (
              seg.text
            )}
          </React.Fragment>
        ))}
      </HeadingElement>
    );
  }

  const triggerProps = immediate
    ? { initial: 'hidden' as const, animate: 'visible' as const }
    : {
        initial: 'hidden' as const,
        whileInView: 'visible' as const,
        viewport: { once, amount },
      };

  // 1. Line-by-line reveal
  if (effectiveVariant === 'lines') {
    const lines = splitIntoLines(normalized);
    const step = staggerDelay ?? 0.085;

    return (
      <HeadingElement id={id} className={className} style={style}>
        <span className="sr-only">{accessibleText}</span>
        <motion.span aria-hidden="true" className="block" {...triggerProps}>
          {lines.map((lineSegs, lineIndex) => (
            <span key={lineIndex} className="block overflow-hidden pb-[0.06em]">
              <motion.span
                className="block will-change-transform"
                variants={{
                  hidden: { opacity: 0, y: '105%' },
                  visible: {
                    opacity: 1,
                    y: '0%',
                    transition: {
                      delay: delay + lineIndex * step,
                      duration,
                      ease: MOTION_EASING.out,
                    },
                  },
                }}
              >
                {lineSegs.map((seg, segIdx) => (
                  <React.Fragment key={segIdx}>
                    {segIdx > 0 && ' '}
                    {seg.accent ? (
                      <span style={{ color: MOTION_COLORS.lime }}>
                        {seg.text}
                      </span>
                    ) : (
                      seg.text
                    )}
                  </React.Fragment>
                ))}
              </motion.span>
            </span>
          ))}
        </motion.span>
      </HeadingElement>
    );
  }

  // 2. Subtle character reveal (short headings only)
  if (effectiveVariant === 'chars') {
    const step = staggerDelay ?? 0.018;
    let charCounter = 0;

    return (
      <HeadingElement id={id} className={className} style={style}>
        <span className="sr-only">{accessibleText}</span>
        <motion.span aria-hidden="true" className="inline" {...triggerProps}>
          {normalized.map((seg, segIdx) => {
            const words = seg.text.trim().split(/\s+/).filter(Boolean);
            return (
              <React.Fragment key={segIdx}>
                {seg.newLine && segIdx > 0 && <br />}
                {!seg.newLine && segIdx > 0 && ' '}
                <span
                  className="relative inline"
                  style={seg.accent ? { color: MOTION_COLORS.lime } : undefined}
                >
                  {words.map((word, wIdx) => (
                    <React.Fragment key={wIdx}>
                      {wIdx > 0 && ' '}
                      <span className="inline-block overflow-hidden align-bottom pb-[0.04em] whitespace-nowrap">
                        {Array.from(word).map((char, cIdx) => {
                          const currentDelay = delay + charCounter * step;
                          charCounter += 1;
                          return (
                            <motion.span
                              key={cIdx}
                              className="inline-block will-change-transform"
                              variants={{
                                hidden: { opacity: 0, y: '90%' },
                                visible: {
                                  opacity: 1,
                                  y: '0%',
                                  transition: {
                                    delay: currentDelay,
                                    duration: 0.42,
                                    ease: MOTION_EASING.out,
                                  },
                                },
                              }}
                            >
                              {char}
                            </motion.span>
                          );
                        })}
                      </span>
                    </React.Fragment>
                  ))}
                </span>
              </React.Fragment>
            );
          })}
        </motion.span>
      </HeadingElement>
    );
  }

  // 3. Staggered word reveal (default)
  const wordStep = staggerDelay ?? 0.042;
  let wordCounter = 0;

  return (
    <HeadingElement id={id} className={className} style={style}>
      <span className="sr-only">{accessibleText}</span>
      <motion.span aria-hidden="true" className="inline" {...triggerProps}>
        {normalized.map((seg, segIdx) => {
          const words = seg.text.trim().split(/\s+/).filter(Boolean);
          const segmentStartIndex = wordCounter;
          return (
            <React.Fragment key={segIdx}>
              {seg.newLine && segIdx > 0 && <br />}
              {!seg.newLine && segIdx > 0 && ' '}
              <span
                className="relative inline"
                style={seg.accent ? { color: MOTION_COLORS.lime } : undefined}
              >
                {words.map((word, wIdx) => {
                  const currentDelay = delay + wordCounter * wordStep;
                  wordCounter += 1;
                  return (
                    <React.Fragment key={wIdx}>
                      {wIdx > 0 && ' '}
                      <span className="inline-block overflow-hidden align-bottom pb-[0.04em]">
                        <motion.span
                          className="inline-block will-change-transform"
                          variants={{
                            hidden: { opacity: 0, y: '100%' },
                            visible: {
                              opacity: 1,
                              y: '0%',
                              transition: {
                                delay: currentDelay,
                                duration,
                                ease: MOTION_EASING.out,
                              },
                            },
                          }}
                        >
                          {word}
                        </motion.span>
                      </span>
                    </React.Fragment>
                  );
                })}
                {underlineAccent && seg.accent && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-[2px] origin-left rounded-full"
                    style={{ background: MOTION_COLORS.lime }}
                    variants={{
                      hidden: { scaleX: 0 },
                      visible: {
                        scaleX: 1,
                        transition: {
                          delay: delay + (segmentStartIndex + words.length) * wordStep,
                          duration: MOTION_DURATION.base,
                          ease: MOTION_EASING.out,
                        },
                      },
                    }}
                  />
                )}
              </span>
            </React.Fragment>
          );
        })}
      </motion.span>
    </HeadingElement>
  );
};
