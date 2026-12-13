import { useEffect, useRef, useState } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  PanelsTopLeft,
  ShieldCheck,
  Star,
  Trophy,
} from 'lucide-react';
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { Link } from 'react-router-dom';
import AnimatedNumber from '@/components/AnimatedNumber';
import {
  AnimatedCounter,
  EditorialEyebrow,
  EditorialHeading,
  EditorialSubtext,
  MOTION_COLORS,
  MOTION_DISTANCE,
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_SPRING,
  MOTION_STAGGER,
  MOTION_VIEWPORT_EARLY,
  Reveal,
  StaggerContainer,
  StaggerItem,
  supportsScrollObserver,
} from '@/components/animations';

export const IMPACT_STATS = [
  { number: '7+', label: 'Years of engineering experience' },
  { number: '50+', label: 'Enterprise and SMBs clients' },
  { number: '45+', label: 'Intelligent systems deployed' },
  { number: '95%', label: 'Client satisfaction rate' },
];

const PLATFORMS = [
  { name: 'PASHA', Icon: BadgeCheck },
  { name: 'Clutch', Icon: Star },
  { name: 'GoodFirms', Icon: ShieldCheck },
  { name: 'SoftwareWorld', Icon: PanelsTopLeft },
  { name: 'P@SHA ICT Awards', Icon: Trophy },
] as const;

const PRACTICES = [
  'AI Development',
  'Custom Software',
  'Automation',
  'Data Science',
] as const;

const OriginStory = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const hasScrollObserver = supportsScrollObserver();
  const shouldDisableMotion = prefersReducedMotion || !hasScrollObserver;

  const [canHover, setCanHover] = useState(false);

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
    offset: ['start end', 'end start'],
  });

  const bgGridY = useTransform(scrollYProgress, [0, 1], [-18, 18]);
  const ambientGlowY = useTransform(scrollYProgress, [0, 1], [28, -28]);
  const ambientGlowOpacity = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    [0.45, 0.9, 0.45],
  );
  const statsColumnY = useTransform(scrollYProgress, [0, 1], [14, -14]);

  const scrollTrigger = shouldDisableMotion
    ? {}
    : {
        initial: 'hidden' as const,
        whileInView: 'visible' as const,
        viewport: MOTION_VIEWPORT_EARLY,
      };

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-label="About Velnix Solutions"
      className="relative overflow-hidden border-y border-white/10 bg-[#111111] pb-0 pt-16 font-display text-white sm:pb-0 sm:pt-20 lg:pb-0 lg:pt-24"
    >
      {/* Subtle scroll-linked architectural blueprint grid */}
      <motion.div
        aria-hidden="true"
        style={{
          y: prefersReducedMotion ? 0 : bgGridY,
          backgroundImage:
            'linear-gradient(rgba(182,255,0,0.038) 1px, transparent 1px), linear-gradient(90deg, rgba(182,255,0,0.038) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          maskImage: 'linear-gradient(to bottom, black, transparent 84%)',
        }}
        className="pointer-events-none absolute -inset-y-8 inset-x-0 opacity-45 will-change-transform"
      />

      {/* Subtle scroll-linked ambient lighting */}
      <motion.div
        aria-hidden="true"
        style={{
          y: prefersReducedMotion ? 0 : ambientGlowY,
          opacity: prefersReducedMotion ? 0.65 : ambientGlowOpacity,
        }}
        className="pointer-events-none absolute -right-40 top-10 h-[30rem] w-[30rem] rounded-full bg-[#7DCC00]/10 blur-[110px] will-change-transform"
      />

      {/* Precision top-right geometric accent nodes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-12 hidden items-center gap-2 lg:flex"
      >
        <motion.span
          {...scrollTrigger}
          variants={{
            hidden: { scaleX: 0, opacity: 0 },
            visible: {
              scaleX: 1,
              opacity: 1,
              transition: { duration: MOTION_DURATION.slow, ease: MOTION_EASING.out },
            },
          }}
          className="h-px w-16 origin-right bg-gradient-to-l from-[#B6FF00]/50 to-transparent"
        />
        <motion.span
          {...scrollTrigger}
          variants={{
            hidden: { scale: 0, opacity: 0 },
            visible: {
              scale: 1,
              opacity: 1,
              transition: { delay: 0.15, ...MOTION_SPRING.snappy },
            },
          }}
          className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]/70"
        />
      </div>

      {/* Main Editorial Grid */}
      <div className="relative mx-auto grid max-w-7xl items-start gap-12 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:gap-16 lg:px-8">
        {/* Left Column — Editorial Storytelling */}
        <div className="lg:pt-2">
          <EditorialEyebrow className="mb-7">
            The Origin Story
          </EditorialEyebrow>

          <EditorialHeading
            as="h2"
            variant="lines"
            segments={[
              { text: 'Built from a simple belief' },
              {
                text: 'technology should create capacity.',
                accent: true,
                newLine: true,
              },
            ]}
            className="max-w-xl text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl lg:max-w-none"
          />

          {/* Animated editorial hairline accent */}
          {shouldDisableMotion ? (
            <div
              aria-hidden="true"
              className="mt-7 h-px w-24 bg-gradient-to-r from-[#B6FF00]/70 to-transparent"
            />
          ) : (
            <motion.div
              aria-hidden="true"
              initial={{ scaleX: 0, opacity: 0 }}
              whileInView={{ scaleX: 1, opacity: 1 }}
              viewport={MOTION_VIEWPORT_EARLY}
              transition={{
                delay: 0.14,
                duration: MOTION_DURATION.slow,
                ease: MOTION_EASING.out,
              }}
              className="mt-7 h-px w-28 origin-left bg-gradient-to-r from-[#B6FF00]/80 via-[#B6FF00]/30 to-transparent"
            />
          )}

          {/* Staggered Narrative Text Line Blocks */}
          <div className="relative mt-7 sm:pl-5">
            {shouldDisableMotion ? (
              <span
                aria-hidden="true"
                className="absolute bottom-1 left-0 top-1 hidden w-[2px] bg-gradient-to-b from-[#B6FF00]/55 via-[#B6FF00]/20 to-transparent sm:block"
              />
            ) : (
              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0, opacity: 0 }}
                whileInView={{ scaleY: 1, opacity: 1 }}
                viewport={MOTION_VIEWPORT_EARLY}
                transition={{
                  delay: 0.18,
                  duration: MOTION_DURATION.dramatic,
                  ease: MOTION_EASING.out,
                }}
                className="absolute bottom-1 left-0 top-1 hidden w-[2px] origin-top bg-gradient-to-b from-[#B6FF00]/65 via-[#B6FF00]/25 to-transparent sm:block"
              />
            )}

            <EditorialSubtext
              delay={0.12}
              className="max-w-lg text-lg leading-8 text-white/65 sm:text-xl"
            >
              Velnix Solutions began at the intersection of ambitious businesses and the operational weight holding them back. We saw teams spending their best hours moving data between tools, repeating decisions, and managing work software should have handled.
            </EditorialSubtext>

            <EditorialSubtext
              delay={0.22}
              className="mt-5 max-w-lg text-lg leading-8 text-white/65 sm:text-xl"
            >
              So we built a different kind of AI partner: close to the business, rigorous about engineering, and focused on systems that make people faster without making their work feel less human.
            </EditorialSubtext>
          </div>

          {/* Staggered Engineering Focus Markers */}
          <StaggerContainer
            as="ul"
            staggerDelay={MOTION_STAGGER.tight}
            delayChildren={0.2}
            aria-label="Core engineering disciplines"
            className="mt-7 flex flex-wrap items-center gap-2"
          >
            {PRACTICES.map((practice) => (
              <StaggerItem
                key={practice}
                as="li"
                direction="up"
                distance={MOTION_DISTANCE.xs}
                className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-[#0A0A0A] px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/75"
              >
                <span
                  aria-hidden="true"
                  className="h-1.5 w-1.5 rounded-full bg-[#B6FF00]"
                />
                {practice}
              </StaggerItem>
            ))}
          </StaggerContainer>

          {/* CTA Button */}
          <Reveal
            direction="up"
            distance={MOTION_DISTANCE.xs}
            delay={0.26}
            className="mt-8"
          >
            <motion.div
              className="inline-block"
              whileHover={
                canHover && !prefersReducedMotion ? { y: -2 } : undefined
              }
              whileTap={!prefersReducedMotion ? { scale: 0.985 } : undefined}
              transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }}
            >
              <Link
                to="/about"
                className="group inline-flex min-h-12 items-center gap-3 rounded-full border border-[#B6FF00] bg-[#B6FF00] px-6 py-4 text-sm font-bold text-[#050505] transition-colors duration-200 hover:bg-transparent hover:text-[#B6FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111111]"
              >
                Meet Velnix
                <ArrowRight
                  size={17}
                  className="transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </Reveal>
        </div>

        {/* Right Column — Staggered Impact Metrics with Scroll-Linked Drift */}
        <motion.div
          style={{ y: prefersReducedMotion ? 0 : statsColumnY }}
          className="relative lg:ml-auto lg:mt-4 lg:w-full lg:max-w-md will-change-transform"
        >
          <StaggerContainer
            staggerDelay={MOTION_STAGGER.base}
            delayChildren={0.1}
            className="relative grid grid-cols-2 content-center gap-4 sm:gap-5 lg:grid-cols-1 lg:gap-4"
            aria-label="Velnix company impact"
          >
            {IMPACT_STATS.map(({ number, label }, index) => (
              <ImpactMetricRow
                key={label}
                number={number}
                label={label}
                index={index}
                canHover={canHover}
                shouldDisableMotion={shouldDisableMotion}
                prefersReducedMotion={prefersReducedMotion}
              />
            ))}
          </StaggerContainer>
        </motion.div>
      </div>

      <IndustryProof
        canHover={canHover}
        shouldDisableMotion={shouldDisableMotion}
        prefersReducedMotion={prefersReducedMotion}
      />
    </section>
  );
};

interface ImpactMetricRowProps {
  number: string;
  label: string;
  index: number;
  canHover: boolean;
  shouldDisableMotion: boolean;
  prefersReducedMotion: boolean;
}

const ImpactMetricRow = ({
  number,
  label,
  index,
  canHover,
  shouldDisableMotion,
  prefersReducedMotion,
}: ImpactMetricRowProps) => {
  const [isHovered, setIsHovered] = useState(false);
  const active = canHover && isHovered;

  return (
    <StaggerItem
      direction="left"
      distance={MOTION_DISTANCE.sm}
      className="relative"
    >
      <motion.div
        onHoverStart={() => {
          if (canHover) setIsHovered(true);
        }}
        onHoverEnd={() => setIsHovered(false)}
        animate={
          prefersReducedMotion
            ? undefined
            : active
              ? { x: 4 }
              : { x: 0 }
        }
        transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }}
        className="relative overflow-hidden rounded-xl border px-4 py-4 transition-colors duration-300 sm:px-5 sm:py-5"
        style={{
          backgroundColor: active ? '#171717' : 'rgba(5, 5, 5, 0.45)',
          borderColor: active
            ? 'rgba(182, 255, 0, 0.38)'
            : 'rgba(255, 255, 255, 0.08)',
        }}
      >
        {/* Animated vertical lime accent rule */}
        {shouldDisableMotion ? (
          <span
            aria-hidden="true"
            className="absolute inset-y-3 left-0 w-[2px] bg-[#B6FF00]/60"
          />
        ) : (
          <motion.span
            aria-hidden="true"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={MOTION_VIEWPORT_EARLY}
            transition={{
              delay: 0.14 + index * 0.07,
              duration: MOTION_DURATION.base,
              ease: MOTION_EASING.out,
            }}
            className="absolute inset-y-3 left-0 w-[2px] origin-top"
            style={{
              backgroundColor: active
                ? MOTION_COLORS.lime
                : 'rgba(182, 255, 0, 0.5)',
            }}
          />
        )}

        <div className="flex items-baseline justify-between gap-3 pl-2">
          <p className="text-3xl font-black leading-none text-[#B6FF00] sm:text-4xl lg:text-[2.75rem]">
            <AnimatedNumber number={number} delay={index * 0.08} />
          </p>
          <span
            aria-hidden="true"
            className="font-mono text-[11px] tracking-[0.18em] transition-colors duration-200"
            style={{
              color: active
                ? 'rgba(182, 255, 0, 0.7)'
                : 'rgba(255, 255, 255, 0.25)',
            }}
          >
            {String(index + 1).padStart(2, '0')}
          </span>
        </div>

        <p className="mt-2 max-w-[26ch] pl-2 text-xs leading-5 text-white/65 sm:text-sm sm:leading-6">
          {label}
        </p>
      </motion.div>
    </StaggerItem>
  );
};

interface IndustryProofProps {
  canHover: boolean;
  shouldDisableMotion: boolean;
  prefersReducedMotion: boolean;
}

const IndustryProof = ({
  canHover,
  shouldDisableMotion,
  prefersReducedMotion,
}: IndustryProofProps) => {
  return (
    <div className="relative mt-14 overflow-hidden border-t border-black/10 bg-[#B6FF00] text-[#050505] sm:mt-16 lg:mt-20">
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        aria-hidden="true"
        style={{
          backgroundImage:
            'linear-gradient(rgba(5,5,5,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(5,5,5,0.08) 1px, transparent 1px)',
          backgroundSize: '56px 56px',
          maskImage: 'linear-gradient(to bottom, black, transparent 82%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 py-9 text-center sm:px-6 sm:py-10 lg:px-8 lg:py-11">
        <EditorialHeading
          as="h3"
          variant="words"
          text="Recognized across leading industry platforms."
          className="mx-auto max-w-2xl text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl"
        />

        <StaggerContainer
          as="ul"
          staggerDelay={MOTION_STAGGER.tight}
          className="mt-7 grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-5 lg:gap-3"
        >
          {PLATFORMS.map(({ name, Icon }) => (
            <StaggerItem
              key={name}
              as="li"
              direction="up"
              distance={MOTION_DISTANCE.xs}
            >
              <motion.div
                whileHover={
                  canHover && !prefersReducedMotion ? { y: -2 } : undefined
                }
                transition={{
                  duration: MOTION_DURATION.fast,
                  ease: MOTION_EASING.out,
                }}
                className="flex min-h-12 items-center justify-center gap-2 rounded-md border border-black/15 bg-black/[0.04] px-2.5 py-2 text-[10px] font-bold uppercase tracking-[0.08em] text-black/85 transition-colors duration-200 hover:border-black/35 hover:bg-black/[0.08] sm:min-h-14 sm:gap-2.5 sm:px-3 sm:text-xs"
              >
                <Icon
                  className="h-4 w-4 shrink-0 text-black/75 sm:h-[18px] sm:w-[18px]"
                  aria-hidden="true"
                />
                <span>{name}</span>
              </motion.div>
            </StaggerItem>
          ))}
        </StaggerContainer>

        <Reveal direction="up" distance={MOTION_DISTANCE.xs} delay={0.1}>
          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-extrabold uppercase tracking-[0.1em] text-black/90 sm:text-sm">
            {PRACTICES.map((practice, index) => (
              <span key={practice} className="inline-flex items-center gap-3">
                {index > 0 && (
                  <span className="text-black/60" aria-hidden="true">
                    ·
                  </span>
                )}
                {practice}
              </span>
            ))}
          </p>

          {shouldDisableMotion ? (
            <div className="mt-4 border-t border-black/20 pt-4 text-[11px] font-bold uppercase leading-6 tracking-[0.08em] text-black/80 sm:text-sm">
              Trusted technology partner{' '}
              <span className="mx-2 text-black/60">·</span> Global delivery{' '}
              <span className="mx-2 text-black/60">·</span> Enterprise-ready
              engineering
            </div>
          ) : (
            <div className="mt-4 pt-4">
              <motion.div
                aria-hidden="true"
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={MOTION_VIEWPORT_EARLY}
                transition={{
                  duration: MOTION_DURATION.slow,
                  ease: MOTION_EASING.out,
                }}
                className="mb-4 h-px w-full origin-center bg-black/20"
              />
              <p className="text-[11px] font-bold uppercase leading-6 tracking-[0.08em] text-black/80 sm:text-sm">
                Trusted technology partner{' '}
                <span className="mx-2 text-black/60">·</span> Global delivery{' '}
                <span className="mx-2 text-black/60">·</span> Enterprise-ready
                engineering
              </p>
            </div>
          )}
        </Reveal>
      </div>
    </div>
  );
};

export const ImpactStatsBanner = ({ flush = false }: { flush?: boolean }) => {
  return (
    <StaggerContainer
      staggerDelay={MOTION_STAGGER.base}
      className={
        flush
          ? 'relative w-full bg-[#B6FF00]'
          : 'relative mt-16 w-full bg-[#B6FF00] sm:mt-20 lg:mt-24'
      }
      aria-label="Company impact statistics"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px bg-[#050505]/15 sm:grid-cols-4">
        {IMPACT_STATS.map(({ number, label }, index) => (
          <StaggerItem
            key={label}
            direction="up"
            distance={MOTION_DISTANCE.sm}
            className="bg-[#B6FF00] px-5 py-8 text-center sm:px-6 sm:py-10"
          >
            <p className="text-4xl font-black leading-none tracking-[-0.06em] text-black sm:text-5xl">
              <AnimatedCounter value={number} delay={index * 0.08} />
            </p>
            <p className="mx-auto mt-3 max-w-[16ch] text-[0.62rem] font-bold uppercase leading-5 tracking-[0.16em] text-black sm:text-[0.7rem]">
              {label}
            </p>
          </StaggerItem>
        ))}
      </div>
    </StaggerContainer>
  );
};

export default OriginStory;