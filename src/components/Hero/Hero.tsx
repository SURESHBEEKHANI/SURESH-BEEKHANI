import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  HoverMotion,
  MOTION_COLORS,
  MOTION_DURATION,
  MOTION_EASING,
} from '@/components/animations';

// ─────────────────────────────────────────────────────────────────────────────
// BRAND TOKENS (Velnix Locked Color System)
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  black: MOTION_COLORS.richBlack,
  graphite: MOTION_COLORS.graphite,
  white: MOTION_COLORS.white,
  lime: MOTION_COLORS.lime,
  secondary: MOTION_COLORS.secondaryText,
  green: '#7DCC00',
  limeAlpha: (o: number) => `rgba(182, 255, 0, ${o})`,
  whiteAlpha: (o: number) => `rgba(255, 255, 255, ${o})`,
};

const HEADLINE_LINES = [
  { id: 'line-1', text: 'Building the', accent: 'future', suffix: ' ' },
  { id: 'line-2', text: 'of intelligent', accent: '', suffix: 'business.' },
] as const;

// ─────────────────────────────────────────────────────────────────────────────
// SUBTLE AMBIENT PARTICLE NETWORK (CANVAS, GPU-FRIENDLY, PAUSES OFF-SCREEN)
// ─────────────────────────────────────────────────────────────────────────────
interface HeroParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  isHub: boolean;
  phase: number;
}

interface PointerCoords {
  x: number;
  y: number;
  active: boolean;
}

const HeroParticleNetwork = ({
  pointerRef,
}: {
  pointerRef: React.MutableRefObject<PointerCoords>;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d', { alpha: true });
    if (!canvas || !context) return;

    let width = 0;
    let height = 0;
    let particles: HeroParticle[] = [];
    let frameId = 0;
    let lastFrame = 0;
    let inViewport = typeof IntersectionObserver === 'undefined';
    const pixelRatio = Math.min(window.devicePixelRatio || 1, 1.5);

    const draw = (delta = 0, timeMs = 0) => {
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        if (delta > 0) {
          particle.x += particle.vx * delta;
          particle.y += particle.vy * delta;

          if (particle.x < -12) particle.x = width + 12;
          else if (particle.x > width + 12) particle.x = -12;
          if (particle.y < -12) particle.y = height + 12;
          else if (particle.y > height + 12) particle.y = -12;
        }
      }

      const pointer = pointerRef.current;
      const pointerRadius = 175;
      const maxLinkDistance = Math.min(175, Math.max(115, width * 0.125));

      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];

        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance >= maxLinkDistance) continue;

          const baseAlpha = (1 - distance / maxLinkDistance) * 0.22;
          let boostAlpha = 0;

          if (pointer.active) {
            const midX = (particle.x + other.x) * 0.5;
            const midY = (particle.y + other.y) * 0.5;
            const ptrDist = Math.hypot(midX - pointer.x, midY - pointer.y);
            if (ptrDist < pointerRadius) {
              boostAlpha = (1 - ptrDist / pointerRadius) * 0.22;
            }
          }

          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle =
            particle.isHub || other.isHub
              ? `rgba(182, 255, 0, ${Math.min(0.45, baseAlpha * 1.2 + boostAlpha)})`
              : `rgba(125, 204, 0, ${Math.min(0.38, baseAlpha + boostAlpha)})`;
          context.lineWidth = particle.isHub && other.isHub ? 0.9 : 0.7;
          context.stroke();
        }

        const pulse = prefersReducedMotion
          ? 0
          : Math.sin(timeMs * 0.0014 + particle.phase) * 0.12;

        let pointerBoost = 0;
        if (pointer.active) {
          const ptrDist = Math.hypot(particle.x - pointer.x, particle.y - pointer.y);
          if (ptrDist < pointerRadius) {
            pointerBoost = (1 - ptrDist / pointerRadius) * 0.35;
          }
        }

        const nodeAlpha = Math.max(
          0.2,
          Math.min(0.95, particle.alpha + pulse + pointerBoost)
        );

        if (particle.isHub || pointerBoost > 0.12) {
          context.beginPath();
          context.arc(
            particle.x,
            particle.y,
            particle.radius * (particle.isHub ? 2.7 : 2.2),
            0,
            Math.PI * 2
          );
          context.fillStyle = `rgba(182, 255, 0, ${nodeAlpha * 0.14})`;
          context.fill();
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = `rgba(182, 255, 0, ${nodeAlpha})`;
        context.fill();
      }
    };

    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width;
      height = bounds.height;
      canvas.width = Math.round(width * pixelRatio);
      canvas.height = Math.round(height * pixelRatio);
      context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);

      const particleCount = Math.min(72, Math.max(24, Math.round(width / 22)));
      particles = Array.from({ length: particleCount }, (_, idx) => {
        const isHub = idx % 5 === 0;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.16,
          vy: (Math.random() - 0.5) * 0.16,
          radius: isHub ? 1.85 + Math.random() * 0.65 : 0.9 + Math.random() * 0.8,
          alpha: isHub ? 0.66 + Math.random() * 0.18 : 0.36 + Math.random() * 0.22,
          isHub,
          phase: Math.random() * Math.PI * 2,
        };
      });
      draw(0, performance.now());
    };

    const render = (time: number) => {
      frameId = 0;
      if (!inViewport || document.hidden || prefersReducedMotion) return;

      if (time - lastFrame >= 33) {
        const delta = lastFrame ? Math.min((time - lastFrame) / 16.67, 2.5) : 1;
        draw(delta, time);
        lastFrame = time;
      }
      frameId = window.requestAnimationFrame(render);
    };

    const start = () => {
      if (!frameId && inViewport && !document.hidden && !prefersReducedMotion) {
        frameId = window.requestAnimationFrame(render);
      }
    };

    const stop = () => {
      if (frameId) window.cancelAnimationFrame(frameId);
      frameId = 0;
      lastFrame = 0;
    };

    const visibilityObserver =
      typeof IntersectionObserver === 'undefined'
        ? null
        : new IntersectionObserver(
            ([entry]) => {
              inViewport = entry.isIntersecting;
              if (inViewport) start();
              else stop();
            },
            { rootMargin: '120px' }
          );
    visibilityObserver?.observe(canvas);

    const resizeObserver =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(resize);
    resizeObserver?.observe(canvas);
    window.addEventListener('resize', resize, { passive: true });

    const handleVisibilityChange = () => {
      if (document.hidden) stop();
      else start();
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);

    resize();
    start();

    return () => {
      stop();
      visibilityObserver?.disconnect();
      resizeObserver?.disconnect();
      window.removeEventListener('resize', resize);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [prefersReducedMotion, pointerRef]);

  return (
    <canvas
      ref={canvasRef}
      data-testid="hero-particle-network"
      className="absolute inset-0 h-full w-full opacity-85"
      aria-hidden="true"
    />
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// FEATURED IN STRIP
// ─────────────────────────────────────────────────────────────────────────────
const PUBLICATIONS = [
  {
    name: 'Business Insider',
    style: {
      fontWeight: 700,
      fontSize: '0.7rem',
      letterSpacing: '0.12em',
      textTransform: 'uppercase' as const,
    },
  },
  {
    name: 'Mashable',
    style: { fontWeight: 900, fontSize: '1.05rem', letterSpacing: '-0.02em' },
  },
  {
    name: 'Khaleej Times',
    style: {
      fontFamily: 'Georgia, serif',
      fontStyle: 'italic',
      fontWeight: 700,
      fontSize: '1rem',
    },
  },
  {
    name: 'yahoo! finance',
    style: { fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.01em' },
  },
  {
    name: 'New York Weekly',
    style: {
      fontFamily: 'Times New Roman, serif',
      fontSize: '0.85rem',
      letterSpacing: '0.06em',
    },
  },
];

const FeaturedInStrip = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const publicationTrack = [...PUBLICATIONS, ...PUBLICATIONS];

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: prefersReducedMotion ? 0 : 0.48,
        duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.base,
        ease: MOTION_EASING.out,
      }}
      className="relative z-10 w-full overflow-hidden border-t"
      style={{ borderColor: C.lime, background: C.lime }}
      aria-label="As featured in"
    >
      <div
        className="flex w-max items-center gap-6 py-2.5 pr-6 sm:gap-10 sm:py-3.5 sm:pr-10"
        style={{
          animation: prefersReducedMotion
            ? 'none'
            : 'velnix-marquee 26s linear infinite',
        }}
      >
        {publicationTrack.map((publication, index) => (
          <span
            key={`${publication.name}-${index}`}
            aria-hidden={index >= PUBLICATIONS.length}
            style={{
              color: C.black,
              ...publication.style,
              cursor: 'default',
              whiteSpace: 'nowrap',
            }}
          >
            {publication.name}
          </span>
        ))}
      </div>
    </motion.div>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN CINEMATIC HERO
// ─────────────────────────────────────────────────────────────────────────────
const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [enablePointerFx, setEnablePointerFx] = useState(false);

  // Motion values for zero-rerender pointer-reactive ambient light (desktop fine pointer only)
  const pointerCoordsRef = useRef<PointerCoords>({ x: 0, y: 0, active: false });
  const pointerX = useMotionValue(50);
  const pointerY = useMotionValue(36);
  const smoothX = useSpring(pointerX, { stiffness: 90, damping: 24, mass: 0.8 });
  const smoothY = useSpring(pointerY, { stiffness: 90, damping: 24, mass: 0.8 });

  const ambientSpotlight = useMotionTemplate`radial-gradient(620px circle at ${smoothX}% ${smoothY}%, rgba(182, 255, 0, 0.085), rgba(125, 204, 0, 0.03) 38%, transparent 72%)`;

  useEffect(() => {
    if (prefersReducedMotion || typeof window === 'undefined') {
      setEnablePointerFx(false);
      pointerCoordsRef.current.active = false;
      return;
    }

    const finePointerQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updatePointerCapability = () => {
      setEnablePointerFx(finePointerQuery.matches);
      if (!finePointerQuery.matches) {
        pointerCoordsRef.current.active = false;
      }
    };

    updatePointerCapability();
    finePointerQuery.addEventListener('change', updatePointerCapability);
    return () => {
      finePointerQuery.removeEventListener('change', updatePointerCapability);
    };
  }, [prefersReducedMotion]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (!enablePointerFx || event.pointerType !== 'mouse' || !heroRef.current) {
      return;
    }
    const rect = heroRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const localX = event.clientX - rect.left;
    const localY = event.clientY - rect.top;
    pointerCoordsRef.current = { x: localX, y: localY, active: true };
    const xPct = Math.max(0, Math.min(100, (localX / rect.width) * 100));
    const yPct = Math.max(0, Math.min(100, (localY / rect.height) * 100));
    pointerX.set(xPct);
    pointerY.set(yPct);
  };

  const handlePointerLeave = () => {
    pointerCoordsRef.current.active = false;
    if (!enablePointerFx) return;
    pointerX.set(50);
    pointerY.set(36);
  };

  const handleScrollToServices = (event: React.MouseEvent<HTMLAnchorElement>) => {
    const target = document.getElementById('services');
    if (!target) return;
    event.preventDefault();
    target.scrollIntoView({
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
      block: 'start',
    });
  };

  return (
    <>
      <style>{`
        @keyframes velnix-marquee {
          from { transform: translate3d(0, 0, 0); }
          to   { transform: translate3d(-50%, 0, 0); }
        }
        .velnix-hero-grid {
          background-image:
            linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
          background-size: 72px 72px;
          mask-image: radial-gradient(ellipse 85% 75% at 50% 42%, rgba(0, 0, 0, 0.88), transparent 95%);
        }
        .velnix-hero-grain {
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='2' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.12'/%3E%3C/svg%3E");
          background-size: 180px 180px;
          opacity: 0.09;
        }
      `}</style>

      <section
        id="hero"
        ref={heroRef}
        onPointerMove={enablePointerFx ? handlePointerMove : undefined}
        onPointerLeave={enablePointerFx ? handlePointerLeave : undefined}
        className="relative isolate flex min-h-[100svh] w-full flex-col justify-between overflow-x-clip overflow-y-hidden font-display"
        style={{ background: C.black }}
        aria-label="Velnix Solutions hero section"
      >
        {/* ── 1. HERO BACKGROUND REVEAL & AMBIENT LIGHTING ── */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.base,
            ease: MOTION_EASING.out,
          }}
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          {/* Base ambient studio radial illumination (no heavy CSS blur filters) */}
          <div
            className="absolute inset-0"
            style={{
              background:
                'radial-gradient(ellipse 64% 48% at 24% 26%, rgba(182, 255, 0, 0.08), transparent 72%), radial-gradient(ellipse 52% 46% at 78% 68%, rgba(125, 204, 0, 0.055), transparent 76%)',
            }}
          />

          {/* Pointer-reactive spotlight on desktop fine-pointer devices */}
          {enablePointerFx && (
            <motion.div
              className="absolute inset-0"
              style={{ background: ambientSpotlight }}
            />
          )}

          {/* Architectural hairline grid */}
          <div className="velnix-hero-grid absolute inset-0" />

          {/* ── 6. DECORATIVE GEOMETRIC ELEMENTS & PARTICLE NETWORK ── */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              delay: prefersReducedMotion ? 0 : 0.34,
              duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.slow,
              ease: MOTION_EASING.out,
            }}
            className="absolute inset-0"
          >
            <HeroParticleNetwork pointerRef={pointerCoordsRef} />

            <div
              className="absolute inset-x-0 top-0 h-px"
              style={{
                background: `linear-gradient(90deg, transparent, ${C.limeAlpha(0.14)}, transparent)`,
              }}
            />
          </motion.div>

          {/* Subtle surface grain */}
          <div className="velnix-hero-grain absolute inset-0" />
        </motion.div>

        {/* ── MAIN HERO CONTENT (STRONG NEGATIVE SPACE) ── */}
        <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 items-center px-5 pb-4 pt-20 sm:px-8 sm:pb-12 sm:pt-28 lg:px-10 lg:pb-14 lg:pt-32">
          <div className="flex w-full max-w-4xl flex-col items-start text-left lg:ml-[14%]">
            {/* ── 2. EYEBROW LABEL ── */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: prefersReducedMotion ? 0 : 0.06,
                duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.base,
                ease: MOTION_EASING.out,
              }}
              className="mb-3.5 flex flex-wrap items-center justify-start gap-3 text-left text-[10.5px] font-bold uppercase tracking-[0.18em] sm:mb-7 sm:text-[11px] sm:tracking-[0.24em]"
              style={{ color: C.lime }}
            >
              <motion.span
                initial={prefersReducedMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  delay: prefersReducedMotion ? 0 : 0.08,
                  duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.base,
                  ease: MOTION_EASING.out,
                }}
                className="h-px w-8 origin-left"
                style={{ background: C.lime }}
                aria-hidden="true"
              />
              <span>AI Innovation · Product Engineering · Strategic Consulting</span>
            </motion.div>

            {/* ── 3. STAGGERED MAIN HEADLINE (EXISTING APPROVED COPY) ── */}
            <h1
              className="mb-4 max-w-[16ch] self-start text-left text-[2.15rem] font-black leading-[1.06] tracking-[-0.045em] text-white sm:mb-6 sm:text-5xl sm:leading-[1.04] md:text-6xl lg:text-[4.25rem]"
              style={{ WebkitFontSmoothing: 'antialiased' }}
            >
              {HEADLINE_LINES.map((line, index) => (
                <span key={line.id} className="block overflow-hidden pb-[0.06em]">
                  <motion.span
                    className="block will-change-transform"
                    initial={prefersReducedMotion ? false : { opacity: 0, y: '100%' }}
                    animate={{ opacity: 1, y: '0%' }}
                    transition={{
                      delay: prefersReducedMotion ? 0 : 0.1 + index * 0.08,
                      duration: prefersReducedMotion ? 0.01 : 0.55,
                      ease: MOTION_EASING.out,
                    }}
                  >
                    {line.text}
                    {line.accent && (
                      <>
                        {' '}
                        <span style={{ color: C.lime }}>{line.accent}</span>
                      </>
                    )}
                    {line.suffix === ' ' ? ' ' : line.suffix ? ` ${line.suffix}` : ''}
                  </motion.span>
                </span>
              ))}
            </h1>

            {/* ── 4. SUPPORTING DESCRIPTION (EXISTING APPROVED COPY) ── */}
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: prefersReducedMotion ? 0 : 0.22,
                duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.base,
                ease: MOTION_EASING.out,
              }}
              className="mb-6 max-w-[40rem] space-y-2.5 text-[15px] leading-6 sm:mb-8 sm:space-y-3 sm:text-lg sm:leading-8"
              style={{ color: C.secondary }}
            >
              <span className="block">
                Velnix Solutions is an AI-native technology company delivering
                AI-powered digital solutions, custom AI development, and
                intelligent workflow automation. We help businesses transform
                operations, improve productivity, and scale through practical
                technology.
              </span>
              <strong className="block font-bold" style={{ color: C.lime }}>
                We don&apos;t just talk about AI. We build it into business.
              </strong>
            </motion.p>

            {/* ── 5. CTA BUTTONS (PRESERVED LINKS & ACCESSIBLE INTERACTION) ── */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: prefersReducedMotion ? 0 : 0.29,
                duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.base,
                ease: MOTION_EASING.out,
              }}
              className="mb-4 flex w-full flex-wrap items-center justify-start gap-3 sm:mb-6 sm:gap-4"
            >
              <HoverMotion
                preset="glow"
                liftY={-2}
                tapScale={0.98}
                className="inline-block"
              >
                <Link
                  to="/contact"
                  className="group velnix-focus-ring inline-flex min-h-12 items-center gap-3 rounded-[6px] px-5 py-3.5 font-inter text-[13px] font-semibold transition-colors duration-200 hover:bg-[#7DCC00]"
                  style={{
                    background: C.lime,
                    color: C.black,
                    lineHeight: 1,
                  }}
                  aria-label="Find your AI opportunity with Velnix"
                >
                  <span>Find Your AI Opportunity</span>
                  <ArrowRight
                    size={17}
                    strokeWidth={2.5}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </HoverMotion>

              <HoverMotion
                preset="subtle"
                liftY={-2}
                tapScale={0.98}
                className="inline-block"
              >
                <Link
                  to="/ai-audit"
                  className="group velnix-focus-ring inline-flex min-h-12 items-center gap-2.5 rounded-[6px] border px-5 py-3.5 font-inter text-[13px] font-semibold text-white transition-colors duration-200 hover:border-[#B6FF00] hover:text-[#B6FF00]"
                  style={{
                    background: 'rgba(17, 17, 17, 0.85)',
                    borderColor: C.limeAlpha(0.35),
                    lineHeight: 1,
                  }}
                >
                  <span>Get the AI Audit — $1,000</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </HoverMotion>
            </motion.div>

            {/* Secondary text link */}
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                delay: prefersReducedMotion ? 0 : 0.36,
                duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.base,
                ease: MOTION_EASING.out,
              }}
            >
              <Link
                to="/contact"
                className="group velnix-focus-ring inline-flex items-center justify-start gap-2 text-left text-sm font-semibold transition-colors duration-200 hover:text-[#B6FF00]"
                style={{ color: C.secondary }}
              >
                <span>Not sure where AI fits in your business? Talk to our team</span>
                <ArrowRight
                  size={13}
                  className="transition-transform duration-200 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </motion.div>
          </div>
        </div>

        {/* ── 7. BOTTOM SCROLL INDICATOR + FEATURED IN STRIP ── */}
        <div className="relative z-10 w-full">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: prefersReducedMotion ? 0 : 0.42,
              duration: prefersReducedMotion ? 0.01 : MOTION_DURATION.base,
              ease: MOTION_EASING.out,
            }}
            className="mx-auto flex max-w-7xl items-center justify-between px-5 pb-4 sm:px-8 lg:px-10"
          >
            <a
              href="#services"
              onClick={handleScrollToServices}
              aria-label="Scroll down to explore services"
              className="group velnix-focus-ring inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] transition-colors duration-200 hover:text-[#B6FF00]"
              style={{ color: C.secondary }}
            >
              <span
                className="relative flex h-7 w-7 items-center justify-center overflow-hidden rounded-[6px] border"
                style={{
                  borderColor: C.limeAlpha(0.28),
                  background: C.graphite,
                }}
              >
                <motion.span
                  aria-hidden="true"
                  animate={
                    prefersReducedMotion
                      ? undefined
                      : { y: [-2, 2, -2] }
                  }
                  transition={
                    prefersReducedMotion
                      ? undefined
                      : {
                          duration: 2.2,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }
                  }
                  className="inline-flex"
                >
                  <ArrowDown size={13} style={{ color: C.lime }} />
                </motion.span>
              </span>
              <span>Scroll to explore</span>
            </a>

            <span
              className="hidden font-mono text-[11px] uppercase tracking-[0.2em] sm:inline-block"
              style={{ color: C.whiteAlpha(0.36) }}
            >
              AI-Native Engineering
            </span>
          </motion.div>

          <FeaturedInStrip />
        </div>
      </section>
    </>
  );
};

export default Hero;