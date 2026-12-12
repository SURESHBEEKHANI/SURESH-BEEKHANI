import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  ImageReveal,
  MOTION_COLORS,
  MOTION_DISTANCE,
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_SPRING,
  StaggerItem,
  supportsScrollObserver,
} from '@/components/animations';

export interface PortfolioShowcaseProject {
  id: string;
  title: string;
  category: string;
  problem: string;
  featureCount?: number;
  image: string;
  link: string;
}

export interface PortfolioShowcaseCardProps {
  project: PortfolioShowcaseProject;
  index: number;
  canHover: boolean;
  immediate?: boolean;
  headingTag?: 'h2' | 'h3';
}

/**
 * PortfolioShowcaseCard
 * Uniform dark case-study card with image reveal, subtle hover scale,
 * masked title entrance, animated category label, and tactile case-study navigation feedback.
 */
export const PortfolioShowcaseCard: React.FC<PortfolioShowcaseCardProps> = ({
  project,
  index,
  canHover,
  immediate = false,
  headingTag = 'h3',
}) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion =
    prefersReducedMotion || (!immediate && !supportsScrollObserver());

  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isActive = (canHover && isHovered) || isFocused;
  const HeadingTag = headingTag;
  const titleDelay = Math.min(index * 0.05, 0.2) + 0.08;
  const categoryDelay = titleDelay + 0.06;

  const viewportTrigger = immediate
    ? { initial: 'hidden' as const, animate: 'visible' as const }
    : {
        initial: 'hidden' as const,
        whileInView: 'visible' as const,
        viewport: { once: true, amount: 'some' as const },
      };

  return (
    <StaggerItem
      as="article"
      direction="up"
      distance={MOTION_DISTANCE.sm}
      className="h-full"
    >
      <motion.div
        className="relative h-full"
        animate={
          prefersReducedMotion
            ? undefined
            : isActive
              ? { y: -4 }
              : { y: 0 }
        }
        whileTap={prefersReducedMotion ? undefined : { scale: 0.992 }}
        transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }}
        onHoverStart={() => {
          if (canHover) setIsHovered(true);
        }}
        onHoverEnd={() => setIsHovered(false)}
      >
        <Link
          to={project.link}
          aria-label={`View ${project.title} case study`}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className="group relative flex h-full flex-col overflow-hidden rounded-xl border transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
          style={{
            backgroundColor: isActive ? '#141414' : MOTION_COLORS.graphite,
            borderColor: isActive
              ? 'rgba(182, 255, 0, 0.45)'
              : 'rgba(255, 255, 255, 0.09)',
          }}
        >
          {/* Animated lime hairline accent border */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[2px] origin-left"
            initial={false}
            animate={{
              scaleX: isActive ? 1 : 0,
              opacity: isActive ? 1 : 0,
            }}
            transition={
              prefersReducedMotion
                ? { duration: 0.01 }
                : { duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }
            }
            style={{ backgroundColor: MOTION_COLORS.lime }}
          />

          {/* Project Screenshot with Reveal + Subtle Hover Scale (full image, no crop) */}
          <div className="relative aspect-video overflow-hidden bg-[#080808]">
            <ImageReveal
              immediate={immediate}
              delay={Math.min(index * 0.05, 0.2)}
              duration={MOTION_DURATION.slow}
              initialScale={1.04}
              containerClassName="h-full w-full"
            >
              <motion.img
                src={project.image}
                alt={`${project.title} — ${project.category} showcase`}
                loading="lazy"
                decoding="async"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : { scale: isActive ? 1.035 : 1 }
                }
                transition={{
                  duration: MOTION_DURATION.slow,
                  ease: MOTION_EASING.out,
                }}
                className="h-full w-full object-contain will-change-transform"
              />
            </ImageReveal>

            {/* Subtle dark vignette at bottom frame edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0"
              style={{
                background:
                  'linear-gradient(180deg, transparent 60%, rgba(5,5,5,0.28) 100%)',
              }}
            />
          </div>

          {/* Card Content Body */}
          <div className="relative flex flex-1 flex-col justify-between p-5 sm:p-6">
            <div>
              {/* Animated Category Label + Feature Count */}
              {shouldDisableMotion ? (
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em]"
                    style={{
                      borderColor: 'rgba(182, 255, 0, 0.3)',
                      backgroundColor: 'rgba(182, 255, 0, 0.08)',
                      color: MOTION_COLORS.lime,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: MOTION_COLORS.lime }}
                      aria-hidden="true"
                    />
                    {project.category}
                  </span>
                  {project.featureCount != null && (
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
                      {project.featureCount} Features
                    </span>
                  )}
                </div>
              ) : (
                <motion.div
                  {...viewportTrigger}
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    visible: {
                      opacity: 1,
                      x: 0,
                      transition: {
                        delay: categoryDelay,
                        duration: MOTION_DURATION.base,
                        ease: MOTION_EASING.out,
                      },
                    },
                  }}
                  className="mb-3 flex flex-wrap items-center gap-2"
                >
                  <span
                    className="inline-flex items-center gap-2 rounded-full border px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors duration-200"
                    style={{
                      borderColor: isActive
                        ? 'rgba(182, 255, 0, 0.5)'
                        : 'rgba(182, 255, 0, 0.25)',
                      backgroundColor: isActive
                        ? 'rgba(182, 255, 0, 0.14)'
                        : 'rgba(182, 255, 0, 0.07)',
                      color: MOTION_COLORS.lime,
                    }}
                  >
                    <motion.span
                      aria-hidden="true"
                      animate={
                        isActive ? { scale: 1.35 } : { scale: 1 }
                      }
                      transition={MOTION_SPRING.snappy}
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: MOTION_COLORS.lime }}
                    />
                    {project.category}
                  </span>
                  {project.featureCount != null && (
                    <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-white/50">
                      {project.featureCount} Features
                    </span>
                  )}
                </motion.div>
              )}

              {/* Masked Project Title Reveal */}
              {shouldDisableMotion ? (
                <HeadingTag
                  className="text-lg font-black leading-tight tracking-[-0.03em] transition-colors duration-200 sm:text-xl"
                  style={{ color: isActive ? MOTION_COLORS.lime : MOTION_COLORS.white }}
                >
                  {project.title}
                </HeadingTag>
              ) : (
                <div className="overflow-hidden pb-0.5">
                  <motion.div
                    {...viewportTrigger}
                    variants={{
                      hidden: { opacity: 0, y: '85%' },
                      visible: {
                        opacity: 1,
                        y: '0%',
                        transition: {
                          delay: titleDelay,
                          duration: MOTION_DURATION.base,
                          ease: MOTION_EASING.out,
                        },
                      },
                    }}
                  >
                    <HeadingTag
                      className="text-lg font-black leading-tight tracking-[-0.03em] transition-colors duration-200 sm:text-xl"
                      style={{ color: isActive ? MOTION_COLORS.lime : MOTION_COLORS.white }}
                    >
                      {project.title}
                    </HeadingTag>
                  </motion.div>
                </div>
              )}

              {/* Existing description */}
              <p
                className="mt-2.5 text-sm leading-relaxed transition-colors duration-200"
                style={{
                  color: isActive
                    ? 'rgba(255, 255, 255, 0.78)'
                    : 'rgba(255, 255, 255, 0.58)',
                }}
              >
                {project.problem}
              </p>
            </div>

            {/* Case-Study Navigation Row */}
            <div
              className="mt-5 flex items-center justify-between border-t pt-4 transition-colors duration-200"
              style={{
                borderColor: isActive
                  ? 'rgba(182, 255, 0, 0.22)'
                  : 'rgba(255, 255, 255, 0.08)',
              }}
            >
              <motion.span
                initial={false}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : canHover
                      ? { opacity: isActive ? 1 : 0.7, x: isActive ? 2 : 0 }
                      : { opacity: 0.9, x: 0 }
                }
                transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }}
                className="text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-200"
                style={{
                  color: isActive
                    ? MOTION_COLORS.lime
                    : 'rgba(255, 255, 255, 0.65)',
                }}
              >
                View Case Study
              </motion.span>

              <motion.span
                aria-hidden="true"
                animate={
                  prefersReducedMotion
                    ? undefined
                    : isActive
                      ? { scale: 1.06 }
                      : { scale: 1 }
                }
                transition={MOTION_SPRING.snappy}
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200"
                style={{
                  backgroundColor: isActive
                    ? MOTION_COLORS.lime
                    : 'rgba(255, 255, 255, 0.04)',
                  borderColor: isActive
                    ? MOTION_COLORS.lime
                    : 'rgba(255, 255, 255, 0.14)',
                  color: isActive ? MOTION_COLORS.richBlack : MOTION_COLORS.lime,
                }}
              >
                <motion.span
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : isActive
                        ? { x: 2, y: -2 }
                        : { x: 0, y: 0 }
                  }
                  transition={MOTION_SPRING.snappy}
                  className="inline-flex items-center justify-center"
                >
                  <ArrowUpRight size={15} strokeWidth={2.2} />
                </motion.span>
              </motion.span>
            </div>
          </div>
        </Link>
      </motion.div>
    </StaggerItem>
  );
};

export default PortfolioShowcaseCard;
