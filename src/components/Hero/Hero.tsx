import { useEffect, useRef } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

// ─────────────────────────────────────────────────────────────────────────────
// BRAND TOKENS  (Velnix Locked Color System)
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  black:     '#050505',
  graphite:  '#111111',
  white:     '#FFFFFF',
  lime:      '#B6FF00',
  green:     '#7DCC00',
  limeAlpha: (o: number) => `rgba(182,255,0,${o})`,
  greenAlpha: (o: number) => `rgba(125,204,0,${o})`,
  whiteAlpha: (o: number) => `rgba(255,255,255,${o})`,
};

// ─────────────────────────────────────────────────────────────────────────────
// ANIMATION PRESETS
// ─────────────────────────────────────────────────────────────────────────────
const fadeUp = {
  initial: { opacity: 0, y: 28 },
  animate: { opacity: 1, y: 0 },
};

const ease = [0.22, 1, 0.36, 1] as const;

interface HeroParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

const HeroParticleNetwork = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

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

    const draw = (delta = 0) => {
      context.clearRect(0, 0, width, height);

      for (const particle of particles) {
        particle.x += particle.vx * delta;
        particle.y += particle.vy * delta;

        if (particle.x < 0) particle.x = width;
        else if (particle.x > width) particle.x = 0;
        if (particle.y < 0) particle.y = height;
        else if (particle.y > height) particle.y = 0;
      }

      const maxLinkDistance = Math.min(150, Math.max(105, width * 0.1));
      for (let i = 0; i < particles.length; i += 1) {
        const particle = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const other = particles[j];
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.hypot(dx, dy);
          if (distance >= maxLinkDistance) continue;

          context.beginPath();
          context.moveTo(particle.x, particle.y);
          context.lineTo(other.x, other.y);
          context.strokeStyle = `rgba(182, 255, 0, ${(1 - distance / maxLinkDistance) * 0.12})`;
          context.lineWidth = 0.6;
          context.stroke();
        }

        context.beginPath();
        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        context.fillStyle = 'rgba(207, 255, 106, 0.42)';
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

      const particleCount = Math.min(56, Math.max(18, Math.round(width / 26)));
      particles = Array.from({ length: particleCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.12,
        vy: (Math.random() - 0.5) * 0.12,
        radius: 0.6 + Math.random() * 0.8,
      }));
      draw();
    };

    const render = (time: number) => {
      frameId = 0;
      if (!inViewport || document.hidden || prefersReducedMotion) return;

      if (time - lastFrame >= 33) {
        const delta = lastFrame ? Math.min((time - lastFrame) / 16.67, 2.5) : 1;
        draw(delta);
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

    const visibilityObserver = typeof IntersectionObserver === 'undefined'
      ? null
      : new IntersectionObserver(([entry]) => {
          inViewport = entry.isIntersecting;
          if (inViewport) start();
          else stop();
        }, { rootMargin: '120px' });
    visibilityObserver?.observe(canvas);

    const resizeObserver = typeof ResizeObserver === 'undefined'
      ? null
      : new ResizeObserver(resize);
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
  }, [prefersReducedMotion]);

  return <canvas ref={canvasRef} className="absolute inset-0 h-full w-full opacity-70" aria-hidden="true" />;
};

// ─────────────────────────────────────────────────────────────────────────────
// MAIN HERO
// ─────────────────────────────────────────────────────────────────────────────
const Hero = () => {
  const heroRef = useRef<HTMLElement>(null);
  const scanRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const entranceAnimation = prefersReducedMotion
    ? { initial: false, animate: { opacity: 1, y: 0 } }
    : fadeUp;

  useEffect(() => {
    let frame = 0;

    const updateScrollProgress = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      const traveled = Math.max(0, -bounds.top);
      const range = Math.max(1, bounds.height - window.innerHeight);
      scanRef.current?.style.setProperty('--hero-scan-progress', `${Math.min(1, traveled / range) * 500}%`);
    };

    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateScrollProgress();
      });
    };

    // Defer scroll listener initialization to avoid blocking initial render
    requestAnimationFrame(() => {
      updateScrollProgress();
      window.addEventListener('scroll', scheduleUpdate, { passive: true });
      window.addEventListener('resize', scheduleUpdate);
    });

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
    };
  }, []);

  return (
    <>
      {/* Keyframe injections */}
      <style>{`
        @keyframes velnix-shimmer {
          from { transform: translateX(-50%); }
          to   { transform: translateX(50%); }
        }
        @keyframes velnix-headline {
          from { transform: translateX(0); }
          to   { transform: translateX(-50%); }
        }
        @keyframes velnix-scroll-line {
          from { transform: translateY(-120%); }
          to   { transform: translateY(420%); }
        }
        @keyframes velnix-system-scan {
          from { opacity: 0; transform: translateX(-18%); }
          50% { opacity: 1; }
          to { opacity: 0; transform: translateX(18%); }
        }
        @keyframes velnix-image-scan {
          from { opacity: 0; top: 0%; }
          12% { opacity: 1; }
          88% { opacity: 1; }
          to { opacity: 0; top: 100%; }
        }
        @keyframes velnix-topic-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-5px); }
        }
        @keyframes velnix-orbit-spin {
          from { transform: rotateX(64deg) rotateZ(0deg); }
          to { transform: rotateX(64deg) rotateZ(360deg); }
        }
        @keyframes velnix-object-drift {
          0%, 100% { transform: translate(0, -8px); }
          25% { transform: translate(8px, 0); }
          50% { transform: translate(0, 8px); }
          75% { transform: translate(-8px, 0); }
        }
        @keyframes velnix-core-pulse {
          0%, 100% { opacity: .35; transform: scale(.92); }
          50% { opacity: .75; transform: scale(1); }
        }
        @keyframes hero-aurora-drift {
          from { transform: translate3d(-1.5%, -1%, 0) scale(.98); }
          to { transform: translate3d(1.5%, 1%, 0) scale(1.04); }
        }
        @keyframes hero-aurora-drift-reverse {
          from { transform: translate3d(1%, 1%, 0) scale(1.02); }
          to { transform: translate3d(-1%, -1%, 0) scale(.98); }
        }
        .hero-aurora {
          position: absolute;
          inset: -18%;
          filter: blur(42px);
          will-change: transform;
        }
        .hero-aurora-primary {
          background:
            radial-gradient(ellipse 42% 34% at 24% 32%, rgba(182,255,0,.14), transparent 76%),
            radial-gradient(ellipse 34% 30% at 72% 60%, rgba(125,204,0,.12), transparent 78%);
          animation: hero-aurora-drift 34s ease-in-out infinite alternate;
        }
        .hero-aurora-secondary {
          background:
            radial-gradient(ellipse 35% 30% at 78% 24%, rgba(182,255,0,.08), transparent 78%),
            radial-gradient(ellipse 38% 32% at 28% 78%, rgba(125,204,0,.08), transparent 80%);
          animation: hero-aurora-drift-reverse 46s ease-in-out infinite alternate;
        }
        .hero-light {
          position: absolute;
          inset: 0;
          background: radial-gradient(ellipse 68% 58% at 50% 40%, rgba(182,255,0,.055), transparent 72%);
        }
        .hero-grid {
          position: absolute;
          inset: 0;
          background-image:
            linear-gradient(rgba(255,255,255,.025) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,.025) 1px, transparent 1px);
          background-size: 72px 72px;
          mask-image: linear-gradient(to bottom, rgba(0,0,0,.72), transparent 86%);
        }
        .hero-noise {
          position: absolute;
          inset: 0;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 180 180' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)' opacity='.16'/%3E%3C/svg%3E");
          background-size: 180px 180px;
          opacity: .12;
        }
        @media (prefers-reduced-motion: reduce) {
          .hero-aurora {
            animation: none !important;
            will-change: auto;
          }
        }
      `}</style>

      <section
        id="hero"
        ref={heroRef}
        className="relative isolate w-full overflow-hidden font-display"
        style={{
          background: C.black,
        }}
        aria-label="Velnix Solutions hero section"
      >
        <div
          className="pointer-events-none absolute inset-0 z-0 overflow-hidden"
          aria-hidden="true"
        >
          <div className="hero-aurora hero-aurora-primary" />
          <div className="hero-aurora hero-aurora-secondary" />
          <div className="hero-light" />
          <div className="hero-grid" />
          <HeroParticleNetwork />
          <div className="hero-noise" />
          <div className="absolute bottom-0 left-0 right-0 h-px" style={{ background: `linear-gradient(90deg, transparent, ${C.limeAlpha(0.2)}, transparent)` }} />
        </div>

        {/* ── MAIN CONTENT ── */}
        <div
          className="relative z-10 mx-auto flex max-w-7xl justify-start px-6 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:px-8 lg:pt-28 lg:pb-20"
        >

          {/* ═══════════════════════════════════════════
              LEFT COLUMN — Messaging
          ═══════════════════════════════════════════ */}
          <div className="flex w-full max-w-4xl flex-col items-start text-left lg:ml-[20%]">

            <motion.div
              {...entranceAnimation}
              transition={{ delay: 0.05, duration: 0.55, ease }}
              className="mb-7 flex flex-wrap items-center justify-start gap-3 text-left text-[11px] font-bold uppercase tracking-[0.2em] sm:tracking-[0.24em]"
              style={{ color: C.lime }}
            >
              <span className="h-px w-8" style={{ background: C.lime }} aria-hidden="true" />
              AI Innovation · Product Engineering · Strategic Consulting
            </motion.div>

            {/* H1 */}
            <motion.h1
              {...entranceAnimation}
              transition={{ delay: 0.15, duration: 0.65, ease }}
              className="mb-6 max-w-[18ch] self-start text-left text-4xl font-black leading-[1.08] tracking-[-0.045em] sm:text-5xl lg:text-6xl"
              style={{ WebkitFontSmoothing: 'antialiased' }}
            >
              Building the{' '}
              <motion.span
                initial={prefersReducedMotion ? false : { y: 5 }}
                animate={prefersReducedMotion ? { y: 0 } : { y: [5, -1, 0] }}
                transition={{
                  duration: prefersReducedMotion ? 0 : 1.2,
                  delay: prefersReducedMotion ? 0 : 0.25,
                  ease: 'easeInOut',
                }}
                style={{ color: C.lime, display: 'inline-block' }}
              >
                future
              </motion.span>{' '}
              of intelligent business.
            </motion.h1>

            {/* Supporting copy */}
            <motion.p
              {...entranceAnimation}
              transition={{ delay: 0.25, duration: 0.65, ease }}
              className="mb-8 max-w-[42rem] space-y-3 text-base leading-7 sm:text-lg sm:leading-8"
              style={{ color: C.whiteAlpha(0.64) }}
            >
              <span className="block">
                Velnix Solutions is an AI-native technology company delivering AI-powered digital solutions,
                custom AI development, and intelligent workflow automation. We help businesses transform
                operations, improve productivity, and scale through practical technology.
              </span>
              <strong className="block font-bold text-[#B6FF00]">
                We don't just talk about AI. We build it into business.
              </strong>
            </motion.p>

            {/* CTA Row */}
            <motion.div
              {...entranceAnimation}
              transition={{ delay: 0.35, duration: 0.55, ease }}
              className="mb-8 flex flex-wrap items-center justify-start gap-4"
            >
              <a
                href="/contact"
                className="group inline-flex min-h-12 items-center gap-3 rounded-md text-[13px] font-semibold font-inter"
                style={{
                  background: C.lime,
                  color: C.black,
                  padding: '0.75rem 1rem',
                  textDecoration: 'none',
                  borderRadius: 6,
                  transition: 'background 0.2s',
                  lineHeight: 1,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = C.green; }}
                onMouseLeave={e => { e.currentTarget.style.background = C.lime; }}
                aria-label="Find your AI opportunity with Velnix"
              >
                <span>Find Your AI Opportunity</span>
                <ArrowRight size={17} strokeWidth={2.5} className="group-hover:translate-x-0.5 transition-transform duration-200" />
              </a>

              <a
                href="/ai-audit"
                className="inline-flex min-h-12 items-center gap-2 rounded-md text-[13px] font-semibold font-inter"
                style={{
                  background: C.lime,
                  color: C.black,
                  padding: '0.75rem 1rem',
                  textDecoration: 'none',
                  borderRadius: 6,
                  transition: 'background 0.2s',
                  lineHeight: 1,
                }}
                onMouseEnter={e => { e.currentTarget.style.background = C.green; }}
                onMouseLeave={e => { e.currentTarget.style.background = C.lime; }}
              >
                Get the AI Audit — $1,000
                <ArrowRight size={16} />
              </a>

            </motion.div>

            <motion.a
              href="/contact"
              {...entranceAnimation}
              transition={{ delay: 0.43, duration: 0.5, ease }}
              className="mb-6 inline-flex items-center justify-start gap-2 text-left text-sm font-semibold transition-colors duration-200"
              style={{ color: C.whiteAlpha(0.52), textDecoration: 'none' }}
              onMouseEnter={e => { e.currentTarget.style.color = C.lime; }}
              onMouseLeave={e => { e.currentTarget.style.color = C.whiteAlpha(0.52); }}
            >
              Not sure where AI fits in your business? Talk to our team <ArrowRight size={13} />
            </motion.a>

          </div>

        </div>

        {/* ── BOTTOM FEATURED IN STRIP ── */}
        <FeaturedInStrip />
      </section>
    </>
  );
};

export default Hero;

// ─────────────────────────────────────────────────────────────────────────────
// PRIMARY BUTTON  (magnetic + shimmer)
// ─────────────────────────────────────────────────────────────────────────────
const PrimaryButton = () => {
  const ref = useRef<HTMLAnchorElement>(null);

  const handleMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
    const y = (e.clientY - rect.top - rect.height / 2) * 0.18;
    el.style.transform = `translate(${x}px, ${y}px)`;
  };

  const handleEnter = (e: React.MouseEvent) => {
    const el = e.currentTarget as HTMLElement;
    el.style.background = C.green;
    el.style.boxShadow = `0 0 0 3px ${C.limeAlpha(0.2)}, 0 12px 36px ${C.limeAlpha(0.5)}`;
  };

  const handleLeave = (e: React.MouseEvent) => {
    const el = e.currentTarget as HTMLElement;
    el.style.transform = 'translate(0,0)';
    el.style.background = C.lime;
    el.style.boxShadow = `0 0 0 0 ${C.limeAlpha(0)}, 0 8px 28px ${C.limeAlpha(0.35)}`;
  };

  return (
    <a
      ref={ref}
      href="https://calendar.app.google/F63aBoA5vxJdtihj7"
      target="_blank"
      rel="noopener noreferrer"
      onMouseMove={handleMove}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
      className="group relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-full text-sm font-bold transition-transform duration-200"
      style={{
        background: C.lime,
        color: C.black,
        padding: '1rem 1.5rem',
        textDecoration: 'none',
        border: `1px solid ${C.limeAlpha(0.5)}`,
        boxShadow: `0 0 0 0 ${C.limeAlpha(0)}, 0 8px 28px ${C.limeAlpha(0.35)}`,
        transition: 'box-shadow 0.3s ease, transform 0.2s ease',
        lineHeight: 1,
      }}
      aria-label="Identify what to automate — Book a strategy call with Velnix"
    >
      {/* Shimmer sweep */}
      <span
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          width: '200%',
          left: '-50%',
          right: 'auto',
          background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.28) 50%, transparent 60%)',
          animation: 'velnix-shimmer 2.8s linear infinite',
          willChange: 'transform',
        }}
      />

      <span className="relative z-10">Identify What to Automate</span>
      <ArrowRight
        size={17}
        strokeWidth={2.5}
        className="relative z-10 group-hover:translate-x-0.5 transition-transform duration-200"
      />
    </a>
  );
};

// ─────────────────────────────────────────────────────────────────────────────
// FEATURED IN STRIP
// ─────────────────────────────────────────────────────────────────────────────
const PUBLICATIONS = [
  { name: 'Business Insider', style: { fontWeight: 700, fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase' as const } },
  { name: 'Mashable',         style: { fontWeight: 900, fontSize: '1.05rem', letterSpacing: '-0.02em' } },
  { name: 'Khaleej Times',    style: { fontFamily: 'Georgia, serif', fontStyle: 'italic', fontWeight: 700, fontSize: '1rem' } },
  { name: 'yahoo! finance',   style: { fontWeight: 800, fontSize: '0.95rem', letterSpacing: '-0.01em' } },
  { name: 'New York Weekly',  style: { fontFamily: 'Times New Roman, serif', fontSize: '0.85rem', letterSpacing: '0.06em' } },
];

const FeaturedInStrip = () => {
  const shouldReduce = useReducedMotion();
  const publicationTrack = [...PUBLICATIONS, ...PUBLICATIONS];

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.8, duration: 0.6 }}
      className="relative z-10 w-full overflow-hidden border-t"
      style={{ borderColor: C.lime, background: C.lime }}
      aria-label="As featured in"
    >

          <div
            className="flex w-max items-center gap-6 py-3 pr-6 sm:gap-10 sm:py-4 sm:pr-10"
            style={{
              animation: shouldReduce ? 'none' : 'velnix-headline 24s linear infinite',
            }}
          >
            {publicationTrack.map((publication, index) => (
              <span
                key={`${publication.name}-${index}`}
                aria-hidden={index >= PUBLICATIONS.length}
                style={{
                  color: C.black,
                  ...publication.style,
                  transition: 'color 0.3s',
                  cursor: 'default',
                  whiteSpace: 'nowrap',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = C.black; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = C.black; }}
              >
                {publication.name}
              </span>
            ))}
          </div>
    </motion.div>
  );
};