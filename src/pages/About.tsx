import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  HeartHandshake, Users, Shield, CheckCircle2, Lightbulb, Globe2,
  ArrowRight
} from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import MeetFounder from '@/components/MeetFounder';
import AnimatedNumber from '@/components/AnimatedNumber';
import LatestBlogs from '@/components/LatestBlogs';
import CTA from '@/components/ui/CTA';
import VelnixAdvantage from '@/components/VelnixAdvantage';

// ─────────────────────────────────────────────────────────────────────────────
// BRAND TOKENS (Velnix Locked Color System)
// ─────────────────────────────────────────────────────────────────────────────
const C = {
  black:    '#050505',
  graphite: '#111111',
  white:    '#FFFFFF',
  lime:     '#B6FF00',
  green:    '#7DCC00',
  la: (o: number) => `rgba(182,255,0,${o})`,
  wa: (o: number) => `rgba(255,255,255,${o})`,
  ga: (o: number) => `rgba(125,204,0,${o})`,
};

const values = [
  {
    icon: HeartHandshake,
    title: 'Client Value First',
    desc: 'We focus on tangible business outcomes, exceeding expectations through high-impact technical execution.',
  },
  {
    icon: Users,
    title: 'People-Centric Technology',
    desc: 'We build intuitive systems that empower operational teams rather than creating friction or complexity.',
  },
  {
    icon: Shield,
    title: 'Engineering Integrity',
    desc: 'Honesty, data privacy, and transparent communication form the foundation of every client partnership.',
  },
  {
    icon: CheckCircle2,
    title: 'Operational Accountability',
    desc: 'We take direct responsibility for product quality, timeline adherence, and system stability.',
  },
  {
    icon: Lightbulb,
    title: 'Practical Innovation',
    desc: 'We adopt cutting-edge AI breakthroughs only when they deliver clear, measurable value to your business.',
  },
  {
    icon: Globe2,
    title: 'Collaborative Growth',
    desc: 'By combining domain expertise with system architecture, we solve complex business challenges together.',
  },
];

const impactStats = [
  { number: '7+', label: 'Years of engineering experience' },
  { number: '50+', label: 'Enterprise clients' },
  { number: '45+', label: 'Intelligent systems deployed' },
  { number: '95%', label: 'Client satisfaction rate' },
];

const AboutPage = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="min-h-screen flex flex-col antialiased" style={{ background: C.black, color: C.white }}>
      <Navbar />

      <main className="relative z-10">
        
        {/* ══════════════════════════════════════════════════════
            1. HERO SECTION
        ══════════════════════════════════════════════════════ */}
        <section
          aria-labelledby="about-hero-heading"
          className="relative isolate overflow-hidden border-y border-white/10 font-display"
        >
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <div
              className="absolute inset-0"
              style={{
                background: 'radial-gradient(ellipse 52% 72% at 12% 32%, rgba(125,204,0,0.17), transparent 70%), radial-gradient(ellipse 40% 58% at 88% 66%, rgba(182,255,0,0.08), transparent 72%)',
              }}
            />
            <div
              className="absolute inset-0 opacity-30"
              style={{
                backgroundImage: 'linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)',
                backgroundSize: '72px 72px',
                maskImage: 'linear-gradient(to bottom, black, transparent 92%)',
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-5 py-14 sm:px-8 sm:py-18 lg:px-10 lg:py-24">
            <div className="max-w-5xl lg:translate-x-[10%]">
              <motion.nav
                aria-label="Breadcrumb"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
                className="mb-6"
              >
                <ol className="flex flex-wrap items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40 [&>li+li]:before:content-['/'] [&>li+li]:before:mr-3 [&>li+li]:before:text-white/20">
                  <li>
                    <Link to="/" className="transition-colors hover:text-white/75">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/about"
                      aria-current="page"
                      className="text-white/75 transition-colors hover:text-[#B6FF00]"
                    >
                      About
                    </Link>
                  </li>
                </ol>
              </motion.nav>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
                className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.2em] text-[#B6FF00] sm:tracking-[0.24em]"
              >
                <span className="h-px w-8 bg-[#B6FF00]" aria-hidden="true" />
                About Velnix · AI-native engineering
              </motion.p>

              <motion.h1
                id="about-hero-heading"
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.08, duration: prefersReducedMotion ? 0 : 0.55 }}
                className="mb-6 text-[clamp(2.6rem,5.2vw,4.6rem)] font-black leading-[1.04] tracking-[-0.05em] text-white"
              >
                <span className="block">We turn complex work</span>
                <span className="block">
                  into <span style={{ color: C.lime }}>intelligent systems.</span>
                </span>
              </motion.h1>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.16, duration: prefersReducedMotion ? 0 : 0.5 }}
                className="max-w-[42rem] text-pretty text-base leading-7 text-white/70 sm:text-lg sm:leading-8"
              >
                Velnix partners with growing businesses to design, build, and integrate practical AI,
                automation, and software—reducing manual effort and creating a clearer path to scale.
              </motion.p>

              <motion.div
                initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: prefersReducedMotion ? 0 : 0.24, duration: prefersReducedMotion ? 0 : 0.45 }}
                className="mt-8 flex w-full flex-wrap items-center justify-start gap-3 sm:gap-4"
              >
                <a
                  href="/contact"
                  className="group velnix-focus-ring inline-flex min-h-12 items-center justify-center gap-3 rounded-[6px] border border-[#B6FF00] bg-[#B6FF00] px-5 py-3.5 font-inter text-[13px] font-semibold text-[#050505] transition-colors duration-200 hover:bg-[#7DCC00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                  style={{ lineHeight: 1 }}
                >
                  Talk to our team
                  <ArrowRight
                    size={17}
                    strokeWidth={2.5}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
                <a
                  href="#founder"
                  className="group velnix-focus-ring inline-flex min-h-12 items-center justify-center gap-2.5 rounded-[6px] border px-5 py-3.5 font-inter text-[13px] font-semibold text-white transition-colors duration-200 hover:border-[#B6FF00] hover:text-[#B6FF00] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
                  style={{
                    background: 'rgba(17, 17, 17, 0.85)',
                    borderColor: 'rgba(182, 255, 0, 0.35)',
                    lineHeight: 1,
                  }}
                >
                  Meet our founder
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </a>
              </motion.div>
            </div>

          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            2. VISION & MISSION
        ══════════════════════════════════════════════════════ */}
        <section className="w-full bg-[#050505] py-16 font-display text-white sm:py-20 lg:py-24" aria-labelledby="about-principles-heading">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
            <div className="mb-8 sm:mb-10">
              <p className="mb-4 flex items-center gap-3 font-mono text-[11px] font-medium uppercase tracking-[0.24em] text-[#B6FF00]">
                <span className="h-px w-8 bg-[#B6FF00]" aria-hidden="true" />
                Who we are
              </p>
              <h2
                id="about-principles-heading"
                className="text-[clamp(2rem,4.5vw,3.25rem)] font-black leading-tight tracking-[-0.05em] text-white"
              >
                Mission, vision and <span className="text-[#B6FF00]">philosophy.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
                The purpose, direction, and principles that shape how Velnix creates meaningful technology.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
              {[
                {
                  label: 'Our Mission',
                  text: 'To help growing businesses work smarter through intelligent AI systems, custom software, and workflow automation. We eliminate repetitive administrative work, connect fragmented tools, and transform inefficient processes into streamlined workflows. We combine practical engineering with AI to create measurable business impact, reduce operational friction, and help teams focus on work that drives growth.',
                },
                {
                  label: 'Our Vision',
                  text: 'To become the trusted AI and technology partner for businesses worldwide, helping organizations transition from manual, disconnected operations to intelligent, connected systems that scale efficiently and continuously create more capacity for growth.',
                },
                {
                  label: 'Our Philosophy',
                  text: "At Velnix Solutions, we believe technology should solve real problems, simplify business operations, and create measurable value. We combine practical AI, intelligent automation, and thoughtful engineering to help businesses work smarter, operate efficiently, and grow with confidence.",
                },
              ].map(({ label, text }, index) => (
                <motion.article
                  key={label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{ delay: index * 0.08, duration: 0.55 }}
                  className="group min-h-[19rem] border border-white/[0.08] bg-[#050505] p-6 transition-[border-color,background-color] duration-300 hover:border-[#B6FF00]/30 hover:bg-[#B6FF00]/[0.03] sm:p-8"
                >
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-[#B6FF00]">
                    {label}
                  </p>
                  <p className="mt-6 max-w-[38ch] text-pretty font-sans text-[0.95rem] leading-7 text-white/65 sm:text-base sm:leading-8">
                    {text}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </section>

        <MeetFounder />

        <section className="w-full bg-[#B6FF00] text-[#050505]" aria-label="Velnix impact">
          <div className="mx-auto grid max-w-7xl grid-cols-2 lg:grid-cols-4">
            {impactStats.map(({ number, label }, index) => (
              <motion.div
                key={label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ delay: index * 0.08, duration: 0.45 }}
                className={`flex min-h-36 flex-col items-center justify-center px-4 py-7 text-center sm:min-h-44 sm:px-6 sm:py-9 ${index % 2 === 1 ? 'border-l border-black/10' : ''} ${index >= 2 ? 'border-t border-black/10 lg:border-t-0' : ''} ${index === 2 ? 'lg:border-l' : ''}`}
              >
                <p className="text-4xl font-black leading-none tracking-tight text-[#050505] sm:text-5xl">
                  <AnimatedNumber number={number} />
                </p>
                <p className="mx-auto mt-4 max-w-[20ch] text-[0.65rem] font-bold uppercase leading-5 tracking-[0.18em] text-black/85 sm:text-xs sm:leading-6">
                  {label}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ══════════════════════════════════════════════════════
            3. CORE VALUES
        ══════════════════════════════════════════════════════ */}
        <section className="relative w-full overflow-hidden border-t border-white/[0.08] bg-[#050505] py-12 font-inter text-white sm:py-16 lg:py-20">
          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-4 sm:mb-6 lg:mb-8">
              <div className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.20em] text-[#B6FF00]">
                <span className="h-px w-8 bg-[#B6FF00]" aria-hidden="true" />
                Our Foundation
              </div>
              <h2 className="text-[clamp(1.8rem,4.5vw,2.25rem)] font-black leading-tight tracking-[-0.05em] text-white">
                Values That Drive Our <span className="text-[#B6FF00]">Engineering.</span>
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
                The principles that guide how we design, build, and deliver technology.
              </p>
            </div>

            <div className="grid grid-cols-1 gap-px border border-white/[0.08] bg-white/[0.08] sm:grid-cols-2 lg:grid-cols-3">
            {values.map(({ icon: Icon, title, desc }, i) => (
              <motion.div
                key={title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="group relative min-h-[250px] bg-[#050505] p-6 transition-colors duration-300 hover:bg-[#B6FF00]/[0.03] sm:min-h-[270px] sm:p-7 lg:p-8"
              >
                <span className="absolute right-6 top-7 font-mono text-xs tracking-[0.12em] text-white/25 transition-colors duration-300 group-hover:text-[#B6FF00] sm:right-7 lg:right-8" aria-hidden="true">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div className="mb-7 flex h-[50px] w-[50px] items-center justify-center border border-[#B6FF00]/30 text-[#B6FF00] transition-colors duration-300 group-hover:border-[#B6FF00]/60 group-hover:bg-[#B6FF00]/10">
                  <Icon size={22} color={C.lime} />
                </div>
                <h3 className="mb-3 pr-4 text-lg font-semibold leading-tight tracking-[-0.02em] text-white transition-colors duration-300 group-hover:text-[#B6FF00] sm:text-xl">{title}</h3>
                <p className="max-w-[38ch] text-sm leading-6 text-white/60">{desc}</p>
              </motion.div>
            ))}
            </div>
          </div>
        </section>

        <VelnixAdvantage />

        <LatestBlogs />

        <CTA
          eyebrow="Building What Comes Next"
          title="We turn ambitious ideas into intelligent technology—designed, built, and scaled to create real-world impact."
          description="From startups to enterprises, we partner with those ready to solve bigger problems and build what's next."
          closingText="Let's build the future together."
          primaryLabel="Start a Conversation"
          primaryHref="/contact"
          secondaryLabel="Explore Our Work"
          secondaryHref="/portfolio"
          variant="centered"
          background="gradient"
          size="md"
        />

      </main>

      <Footer />
    </div>
  );
};

export default AboutPage;
