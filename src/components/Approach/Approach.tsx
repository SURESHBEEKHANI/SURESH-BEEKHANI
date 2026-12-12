import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  Code2,
  Compass,
  Layers,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from 'motion/react';
import {
  EditorialEyebrow,
  EditorialHeading,
  EditorialSubtext,
  MOTION_COLORS,
  MOTION_DISTANCE,
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_SPRING,
  MOTION_STAGGER,
  StaggerContainer,
  StaggerItem,
  supportsScrollObserver,
} from '@/components/animations';

// ─────────────────────────────────────────────────────────────────────────────
// STEP DATA
// ─────────────────────────────────────────────────────────────────────────────
export interface ApproachStep {
  num: string;
  micro?: string;
  title: string;
  description: string;
  icon?: LucideIcon;
}

export interface ApproachProps {
  id?: string;
  eyebrow?: string;
  title?: string;
  highlightedTitle?: string;
  description?: string;
  steps?: ApproachStep[];
}

const DEFAULT_ICONS: LucideIcon[] = [
  Compass,
  Layers,
  Code2,
  TrendingUp,
];

const STEPS: ApproachStep[] = [
  {
    num: '01',
    micro: 'STAGE 01',
    title: 'Discover',
    description:
      'Share your vision and business goals as we assess feasibility and map existing workflows.',
    icon: Compass,
  },
  {
    num: '02',
    micro: 'STAGE 02',
    title: 'Design',
    description:
      'Define clear scope, system architecture, user journeys, and practical integration boundaries.',
    icon: Layers,
  },
  {
    num: '03',
    micro: 'STAGE 03',
    title: 'Build',
    description:
      'Execute structured engineering, AI workflows, and real-world validation in focused increments.',
    icon: Code2,
  },
  {
    num: '04',
    micro: 'STAGE 04',
    title: 'Scale',
    description:
      'Deploy to production with monitoring, ongoing support, and architecture ready to grow.',
    icon: TrendingUp,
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
  const [manualStage, setManualStage] = useState<number | null>(null);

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
    offset: ['start 72%', 'end 52%'],
  });

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (prefersReducedMotion || steps.length <= 1) return;
    const clamped = Math.min(0.999, Math.max(0, latest));
    const nextStage = Math.floor(clamped * steps.length);
    setScrollStage((prev) => (prev === nextStage ? prev : nextStage));
  });

  const activeIndex = manualStage !== null ? manualStage : scrollStage;
  const progressFraction =
    steps.length > 1 ? activeIndex / (steps.length - 1) : 1;
  const isFourStageHorizontal = steps.length === 4;

  const activeStep = steps[activeIndex] ?? steps[0];

  return (
    <section
      ref={sectionRef}
      id={id}
      aria-labelledby={headingId}
      className="relative overflow-hidden py-16 font-display scroll-mt-20 sm:py-20 lg:py-24"
      style={{
        backgroundColor: MOTION_COLORS.richBlack,
        color: MOTION_COLORS.white,
      }}
    >
      {/* Subtle technical background grid & ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(rgba(182,255,0,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(182,255,0,0.035) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'linear-gradient(to bottom, transparent, black 20%, black 80%, transparent)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 46% 65% at 8% 36%, rgba(125,204,0,0.14) 0%, transparent 72%), radial-gradient(ellipse 42% 55% at 92% 76%, rgba(182,255,0,0.08) 0%, transparent 72%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* ───────────────────────────────────────────────────────────────────
            HEADER + ACTIVE STAGE READOUT
        ─────────────────────────────────────────────────────────────────── */}
        <div className="mb-12 flex flex-col justify-between gap-6 sm:mb-14 lg:flex-row lg:items-end">
          <div>
            <EditorialEyebrow className="mb-6">
              {eyebrow}
            </EditorialEyebrow>

            <EditorialHeading
              as="h2"
              id={headingId}
              variant="words"
              text={title}
              accentText={highlightedTitle}
              className="text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl"
              style={{ color: MOTION_COLORS.white }}
            />

            <EditorialSubtext
              className="mt-4 max-w-xl text-left text-lg leading-8 sm:text-xl"
              style={{ color: 'rgba(255, 255, 255, 0.64)' }}
            >
              {description}
            </EditorialSubtext>
          </div>

          {/* Active Stage Technical Indicator */}
          <div
            aria-live="polite"
            className="inline-flex w-fit items-center gap-3 self-start rounded-full border border-white/10 bg-[#111111] px-4 py-2 text-xs font-semibold uppercase tracking-[0.16em] lg:self-end"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full bg-[#B6FF00]"
            />
            <span className="font-mono text-[#B6FF00]">
              {activeStep?.num}
            </span>
            <span className="text-white/35" aria-hidden="true">
              /
            </span>
            <span className="text-white/85">
              {activeStep?.title}
            </span>
          </div>
        </div>

        {/* ───────────────────────────────────────────────────────────────────
            DESKTOP HORIZONTAL CONNECTED FLOW (4 Stages: Discover -> Design -> Build -> Scale)
        ─────────────────────────────────────────────────────────────────── */}
        {isFourStageHorizontal && (
          <div className="hidden lg:block">
            {/* Animated Horizontal Connecting Line + Stage Nodes */}
            <div className="relative mb-6 grid grid-cols-4 items-center">
              {/* Connecting Track spanning center of Col 1 to center of Col 4 */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute left-[12.5%] right-[12.5%] top-1/2 h-[2px] -translate-y-1/2 bg-white/10"
              >
                <motion.div
                  className="h-full w-full origin-left bg-[#B6FF00]"
                  initial={false}
                  animate={{ scaleX: progressFraction }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : { duration: MOTION_DURATION.base, ease: MOTION_EASING.out }
                  }
                />
              </div>

              {steps.map((step, index) => {
                const isReached = index <= activeIndex;
                const isActive = index === activeIndex;
                return (
                  <div
                    key={step.num}
                    className="relative z-10 flex justify-center"
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={
                        prefersReducedMotion
                          ? undefined
                          : { scale: isActive ? 1.25 : 1 }
                      }
                      transition={MOTION_SPRING.snappy}
                      className="flex h-7 w-7 items-center justify-center rounded-full border transition-colors duration-200"
                      style={{
                        backgroundColor: isActive
                          ? MOTION_COLORS.lime
                          : isReached
                            ? '#1A2408'
                            : MOTION_COLORS.graphite,
                        borderColor: isReached
                          ? MOTION_COLORS.lime
                          : 'rgba(255, 255, 255, 0.18)',
                      }}
                    >
                      <span
                        className="h-2 w-2 rounded-full transition-colors duration-200"
                        style={{
                          backgroundColor: isActive
                            ? MOTION_COLORS.richBlack
                            : isReached
                              ? MOTION_COLORS.lime
                              : 'rgba(255, 255, 255, 0.35)',
                        }}
                      />
                    </motion.span>
                  </div>
                );
              })}
            </div>

            {/* Sequential Desktop Stage Cards */}
            <StaggerContainer
              staggerDelay={MOTION_STAGGER.base}
              delayChildren={0.05}
              className="grid grid-cols-4 items-stretch gap-5"
            >
              {steps.map((step, index) => (
                <ProcessStageCard
                  key={step.num}
                  step={step}
                  index={index}
                  total={steps.length}
                  isActive={index === activeIndex}
                  isReached={index <= activeIndex}
                  canHover={canHover}
                  prefersReducedMotion={prefersReducedMotion}
                  shouldDisableMotion={shouldDisableMotion}
                  onActivate={() => setManualStage(index)}
                  onDeactivate={() => setManualStage(null)}
                />
              ))}
            </StaggerContainer>
          </div>
        )}

        {/* ───────────────────────────────────────────────────────────────────
            RESPONSIVE VERTICAL CONNECTED LAYOUT (Mobile / Tablet, or non-4 custom steps)
        ─────────────────────────────────────────────────────────────────── */}
        <div className={isFourStageHorizontal ? 'relative lg:hidden' : 'relative'}>
          {/* Vertical Connecting Rail */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-10 left-3.5 top-10 w-[2px] bg-white/10 sm:left-4"
          >
            <motion.div
              className="h-full w-full origin-top bg-[#B6FF00]"
              initial={false}
              animate={{ scaleY: progressFraction }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : { duration: MOTION_DURATION.base, ease: MOTION_EASING.out }
              }
            />
          </div>

          <StaggerContainer
            staggerDelay={MOTION_STAGGER.base}
            className="space-y-4 sm:space-y-5"
          >
            {steps.map((step, index) => {
              const isActive = index === activeIndex;
              const isReached = index <= activeIndex;

              return (
                <div key={step.num} className="relative pl-10 sm:pl-12">
                  {/* Vertical Rail Node */}
                  <motion.span
                    aria-hidden="true"
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : { scale: isActive ? 1.2 : 1 }
                    }
                    transition={MOTION_SPRING.snappy}
                    className="absolute left-0 top-7 z-10 flex h-7 w-7 items-center justify-center rounded-full border transition-colors duration-200 sm:left-0.5"
                    style={{
                      backgroundColor: isActive
                        ? MOTION_COLORS.lime
                        : isReached
                          ? '#1A2408'
                          : MOTION_COLORS.graphite,
                      borderColor: isReached
                        ? MOTION_COLORS.lime
                        : 'rgba(255, 255, 255, 0.18)',
                    }}
                  >
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{
                        backgroundColor: isActive
                          ? MOTION_COLORS.richBlack
                          : isReached
                            ? MOTION_COLORS.lime
                            : 'rgba(255, 255, 255, 0.35)',
                      }}
                    />
                  </motion.span>

                  <ProcessStageCard
                    step={step}
                    index={index}
                    total={steps.length}
                    isActive={isActive}
                    isReached={isReached}
                    canHover={canHover}
                    prefersReducedMotion={prefersReducedMotion}
                    shouldDisableMotion={shouldDisableMotion}
                    onActivate={() => setManualStage(index)}
                    onDeactivate={() => setManualStage(null)}
                  />
                </div>
              );
            })}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// PROCESS STAGE CARD
// ─────────────────────────────────────────────────────────────────────────────
interface ProcessStageCardProps {
  step: ApproachStep;
  index: number;
  total: number;
  isActive: boolean;
  isReached: boolean;
  canHover: boolean;
  prefersReducedMotion: boolean;
  shouldDisableMotion: boolean;
  onActivate: () => void;
  onDeactivate: () => void;
}

const ProcessStageCard: React.FC<ProcessStageCardProps> = ({
  step,
  index,
  total,
  isActive,
  isReached,
  canHover,
  prefersReducedMotion,
  shouldDisableMotion,
  onActivate,
  onDeactivate,
}) => {
  const IconComponent =
    step.icon ?? DEFAULT_ICONS[index % DEFAULT_ICONS.length];

  return (
    <StaggerItem
      direction="up"
      distance={MOTION_DISTANCE.sm}
      className="h-full"
    >
      <motion.button
        type="button"
        onClick={onActivate}
        onMouseEnter={() => {
          if (canHover) onActivate();
        }}
        onMouseLeave={() => {
          if (canHover) onDeactivate();
        }}
        onFocus={onActivate}
        onBlur={onDeactivate}
        aria-pressed={isActive}
        animate={
          prefersReducedMotion
            ? undefined
            : isActive
              ? { y: -4 }
              : { y: 0 }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
        transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }}
        className="group relative flex h-full w-full flex-col justify-between overflow-hidden rounded-xl border p-6 text-left transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
        style={{
          backgroundColor: isActive ? '#141414' : MOTION_COLORS.graphite,
          borderColor: isActive
            ? 'rgba(182, 255, 0, 0.5)'
            : isReached
              ? 'rgba(182, 255, 0, 0.2)'
              : 'rgba(255, 255, 255, 0.08)',
        }}
      >
        {/* Top Animated Lime Border Accent */}
        {shouldDisableMotion ? (
          isActive && (
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[2px] bg-[#B6FF00]"
            />
          )
        ) : (
          <motion.span
            aria-hidden="true"
            initial={false}
            animate={{
              scaleX: isActive ? 1 : 0,
              opacity: isActive ? 1 : 0,
            }}
            transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left bg-[#B6FF00]"
          />
        )}

        <div>
          {/* Top Row: Step Number + Subtle Icon Movement */}
          <div className="mb-6 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span
                className="font-mono text-sm font-bold tracking-[0.14em] transition-colors duration-200"
                style={{
                  color: isActive
                    ? MOTION_COLORS.lime
                    : isReached
                      ? 'rgba(182, 255, 0, 0.72)'
                      : 'rgba(255, 255, 255, 0.45)',
                }}
              >
                {step.num}
              </span>
              {step.micro && (
                <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-white/40">
                  {step.micro}
                </span>
              )}
            </div>

            <motion.div
              aria-hidden="true"
              animate={
                prefersReducedMotion
                  ? undefined
                  : isActive
                    ? { y: -2, scale: 1.06 }
                    : { y: 0, scale: 1 }
              }
              transition={MOTION_SPRING.snappy}
              className="flex h-10 w-10 items-center justify-center rounded-lg border transition-colors duration-200"
              style={{
                backgroundColor: isActive
                  ? 'rgba(182, 255, 0, 0.14)'
                  : 'rgba(255, 255, 255, 0.03)',
                borderColor: isActive
                  ? 'rgba(182, 255, 0, 0.45)'
                  : 'rgba(255, 255, 255, 0.1)',
                color: isActive ? MOTION_COLORS.lime : 'rgba(255, 255, 255, 0.65)',
              }}
            >
              <IconComponent size={18} strokeWidth={1.9} />
            </motion.div>
          </div>

          {/* Stage Title */}
          <h3
            className="text-xl font-black tracking-[-0.03em] transition-colors duration-200 sm:text-2xl"
            style={{
              color: isActive ? MOTION_COLORS.lime : MOTION_COLORS.white,
            }}
          >
            {step.title}
          </h3>

          {/* Stage Description */}
          <p
            className="mt-3 text-sm leading-relaxed transition-colors duration-200"
            style={{
              color: isActive
                ? 'rgba(255, 255, 255, 0.8)'
                : 'rgba(255, 255, 255, 0.6)',
            }}
          >
            {step.description}
          </p>
        </div>

        {/* Bottom Editorial Footer */}
        <div
          className="mt-6 flex items-center justify-between border-t pt-4 transition-colors duration-200"
          style={{
            borderColor: isActive
              ? 'rgba(182, 255, 0, 0.22)'
              : 'rgba(255, 255, 255, 0.08)',
          }}
        >
          <span
            className="font-mono text-[11px] uppercase tracking-[0.14em] transition-colors duration-200"
            style={{
              color: isActive
                ? MOTION_COLORS.lime
                : 'rgba(255, 255, 255, 0.4)',
            }}
          >
            {step.num} / {String(total).padStart(2, '0')}
          </span>

          <motion.span
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : isActive
                  ? { x: 3 }
                  : { x: 0 }
            }
            transition={MOTION_SPRING.snappy}
            style={{
              color: isActive
                ? MOTION_COLORS.lime
                : 'rgba(255, 255, 255, 0.35)',
            }}
          >
            <ArrowRight size={15} strokeWidth={2.2} />
          </motion.span>
        </div>
      </motion.button>
    </StaggerItem>
  );
};

export default Approach;