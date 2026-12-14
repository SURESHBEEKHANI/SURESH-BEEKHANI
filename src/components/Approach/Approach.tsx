import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import { ArrowRight } from 'lucide-react';
import {
  EditorialEyebrow,
  EditorialHeading,
  EditorialSubtext,
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_SPRING,
  supportsScrollObserver,
} from '@/components/animations';

// ─────────────────────────────────────────────────────────────────────────────
// BRAND TOKENS — Velnix Locked Color System
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  black: '#050505',
  graphite: '#111111',
  white: '#FFFFFF',
  lime: '#B6FF00',
  la: (opacity: number) => `rgba(182,255,0,${opacity})`,
  wa: (opacity: number) => `rgba(255,255,255,${opacity})`,
};

// ─────────────────────────────────────────────────────────────────────────────
// STEP DATA
// ─────────────────────────────────────────────────────────────────────────────
export interface ApproachStep {
  num: string;
  micro?: string;
  title: string;
  description: string;
}

export interface ApproachProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  steps?: ApproachStep[];
}

const STEPS: ApproachStep[] = [
  {
    num: '01',
    micro: 'CONNECT',
    title: 'Contact Us',
    description: 'Share your vision and business goals.',
  },
  {
    num: '02',
    micro: 'DISCOVER',
    title: 'Consultation & Discovery',
    description: 'Assess feasibility and map workflows.',
  },
  {
    num: '03',
    micro: 'DEFINE',
    title: 'Detailed Proposal',
    description: 'Clear scope, timeline, and investment.',
  },
  {
    num: '04',
    micro: 'DELIVER',
    title: 'Kickoff & Delivery',
    description: 'Structured execution and deployment.',
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// MAIN COMPONENT
// ─────────────────────────────────────────────────────────────────────────────
const Approach: React.FC<ApproachProps> = ({
  id = 'approach',
  eyebrow = 'HOW WE WORK',
  title = 'From Strategy to Systems.',
  highlightedTitle = 'Built for Results.',
  description = 'No confusion or delays. Just clear, transparent, and reliable execution.',
  steps = STEPS,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion = prefersReducedMotion || !supportsScrollObserver();
  const headingId = `${id}-heading`;

  const [canHover, setCanHover] = useState(false);
  const [scrollStage, setScrollStage] = useState(0);
  const [hoveredStage, setHoveredStage] = useState<number | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 75%', 'end 50%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion || steps.length <= 1) return;
    const clamped = Math.min(0.999, Math.max(0, latest));
    const nextStage = Math.floor(clamped * steps.length);
    setScrollStage((prev) => (prev === nextStage ? prev : nextStage));
  });

  const activeIndex = hoveredStage !== null ? hoveredStage : scrollStage;

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={headingId}
      className="relative overflow-hidden pb-8 pt-12 font-display scroll-mt-20 md:pb-10 md:pt-16 lg:pb-12 lg:pt-20"
      style={{
        background: C.black,
        color: C.white,
      }}
    >
      {/* Background textures */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 74% at 4% 44%, rgba(125,204,0,0.22) 0%, rgba(125,204,0,0.07) 40%, transparent 76%), radial-gradient(ellipse 46% 60% at 94% 84%, rgba(182,255,0,0.12) 0%, rgba(125,204,0,0.035) 42%, transparent 76%)',
          filter: 'blur(10px)',
        }}
      />
      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* ───────────────────────────────────────────────────────────────────
            HEADER
        ─────────────────────────────────────────────────────────────────── */}
        <div className="mb-4 text-left sm:mb-6 lg:mb-8">
          <EditorialEyebrow className="mb-7">{eyebrow}</EditorialEyebrow>

          <EditorialHeading
            as="h2"
            id={headingId}
            variant="words"
            text={title}
            accentText={highlightedTitle}
            className="text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl"
            style={{ color: C.white }}
          />

          <EditorialSubtext
            delay={0.16}
            className="mt-4 max-w-xl text-left text-lg leading-8 sm:text-xl"
            style={{ color: 'rgba(255, 255, 255, 0.64)' }}
          >
            {description}
          </EditorialSubtext>
        </div>

        {/* ───────────────────────────────────────────────────────────────────
            STEPS GRID (Uploaded 12-Col Editorial Row Layout + Preserved Motion)
        ─────────────────────────────────────────────────────────────────── */}
        <div className="space-y-0">
          {steps.map((step, index) => {
            const isActive = !prefersReducedMotion && index === activeIndex;
            const rowDelay = shouldDisableMotion ? 0 : index * 0.085;

            return (
              <motion.div
                key={step.num}
                onMouseEnter={() => {
                  if (canHover) setHoveredStage(index);
                }}
                onMouseLeave={() => {
                  if (canHover) setHoveredStage(null);
                }}
                className="group relative border-b border-white/10 py-8 sm:py-12 transition-all duration-300 hover:bg-white/[0.02]"
                initial={shouldDisableMotion ? false : { opacity: 0, y: 20 }}
                whileInView={shouldDisableMotion ? undefined : { opacity: 1, y: 0 }}
                viewport={
                  shouldDisableMotion ? undefined : { once: true, amount: 'some' }
                }
                transition={{
                  duration: shouldDisableMotion ? 0.01 : 0.48,
                  delay: rowDelay,
                  ease: MOTION_EASING.out,
                }}
              >
                {/* Animated active/hover connecting hairline along bottom border */}
                {!shouldDisableMotion && (
                  <motion.span
                    aria-hidden="true"
                    initial={false}
                    animate={{
                      scaleX: isActive ? 1 : 0,
                      opacity: isActive ? 0.75 : 0,
                    }}
                    transition={{
                      duration: MOTION_DURATION.base,
                      ease: MOTION_EASING.out,
                    }}
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-[#B6FF00]"
                  />
                )}

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                  {/* Step Number */}
                  <div className="lg:col-span-1">
                    <motion.div
                      initial={shouldDisableMotion ? false : { opacity: 0, y: 8 }}
                      whileInView={
                        shouldDisableMotion ? undefined : { opacity: 1, y: 0 }
                      }
                      viewport={
                        shouldDisableMotion
                          ? undefined
                          : { once: true, amount: 'some' }
                      }
                      transition={{
                        duration: shouldDisableMotion ? 0.01 : 0.42,
                        delay: rowDelay + 0.04,
                        ease: MOTION_EASING.out,
                      }}
                      className="text-lg font-bold transition-colors duration-200"
                      style={{
                        color: C.lime,
                        opacity: prefersReducedMotion || isActive ? 1 : 0.82,
                      }}
                    >
                      {step.num}
                    </motion.div>
                  </div>

                  {/* Step Title */}
                  <div className="lg:col-span-5">
                    <div className="overflow-hidden pb-[0.06em] -mb-[0.06em]">
                      <motion.h3
                        initial={
                          shouldDisableMotion ? false : { opacity: 0, y: '100%' }
                        }
                        whileInView={
                          shouldDisableMotion ? undefined : { opacity: 1, y: '0%' }
                        }
                        viewport={
                          shouldDisableMotion
                            ? undefined
                            : { once: true, amount: 'some' }
                        }
                        transition={{
                          duration: shouldDisableMotion ? 0.01 : 0.48,
                          delay: rowDelay + 0.07,
                          ease: MOTION_EASING.out,
                        }}
                        className="text-xl sm:text-2xl font-bold text-white transition-transform duration-300 group-hover:translate-x-1 will-change-transform"
                        style={{
                          color: isActive ? C.lime : C.white,
                        }}
                      >
                        {step.title}
                      </motion.h3>
                    </div>
                  </div>

                  {/* Step Description */}
                  <div className="lg:col-span-5">
                    <motion.p
                      initial={shouldDisableMotion ? false : { opacity: 0, y: 10 }}
                      whileInView={
                        shouldDisableMotion ? undefined : { opacity: 1, y: 0 }
                      }
                      viewport={
                        shouldDisableMotion
                          ? undefined
                          : { once: true, amount: 'some' }
                      }
                      transition={{
                        duration: shouldDisableMotion ? 0.01 : 0.46,
                        delay: rowDelay + 0.11,
                        ease: MOTION_EASING.out,
                      }}
                      className="text-base sm:text-lg leading-relaxed transition-colors duration-200"
                      style={{
                        color: isActive ? C.wa(0.86) : C.wa(0.7),
                      }}
                    >
                      {step.description}
                    </motion.p>
                  </div>

                  {/* Arrow */}
                  <div className="lg:col-span-1 flex justify-start lg:justify-end">
                    <motion.div
                      aria-hidden="true"
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : isActive
                            ? { x: 6 }
                            : { x: 0 }
                      }
                      transition={MOTION_SPRING.snappy}
                      className="group-hover:translate-x-2 transition-transform duration-300"
                    >
                      <ArrowRight
                        size={24}
                        style={{ color: C.lime }}
                        className="transition-colors duration-300"
                      />
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Approach;