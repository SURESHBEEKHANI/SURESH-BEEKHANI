import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  BarChart3,
  ChevronDown,
  Crosshair,
  Database,
  FileCheck2,
  LineChart,
  Map,
  Search,
  Workflow,
} from 'lucide-react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '@/hooks/useAnimations';
import { fadeInUp, heroVariants, scrollAnimationConfig, staggerContainer, staggerItem } from '@/lib/animations';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import CTA from '@/components/ui/CTA';
import ServiceBreadcrumb from '@/components/ServiceBreadcrumb';
import Approach from '../components/Approach';

const lime = '#B6FF00';
const black = '#050505';
const scrollViewport = { once: scrollAnimationConfig.triggerOnce, amount: scrollAnimationConfig.threshold };

const strategySteps = [
  { number: '01', title: 'Discover', text: 'Map business processes, teams, systems, and friction points to surface AI opportunities.', icon: Search },
  { number: '02', title: 'Assess', text: 'Evaluate data, technology, operating readiness, and governance requirements.', icon: Database },
  { number: '03', title: 'Analyze', text: 'Connect process analysis and AI opportunity discovery to measurable outcomes.', icon: BarChart3 },
  { number: '04', title: 'Prioritize', text: 'Rank AI use cases by value, feasibility, data readiness, and delivery risk.', icon: Crosshair },
  { number: '05', title: 'Plan', text: 'Shape an AI strategy, transformation roadmap, and practical implementation plan.', icon: Workflow },
];

const strategyOfferings: [string, string, React.ElementType][] = [
  ["AI Readiness Assessment", "Review data, systems, skills, and governance to establish where AI is practical and which gaps should be addressed before investment.", Database],
  ["AI Opportunity Discovery", "Identify high-value applications across business workflows, linking operational pain points to measurable efficiency, quality, or customer outcomes.", Search],
  ["Business Process Analysis", "Map tasks, handoffs, decisions, and systems to pinpoint process bottlenecks and determine where redesign or AI can improve delivery.", Workflow],
  ["AI Strategy & Roadmap", "Translate business priorities into a sequenced AI plan with target outcomes, architecture considerations, dependencies, and delivery milestones.", Map],
  ["AI Use Case Prioritization", "Compare candidate use cases by value, feasibility, data readiness, risk, and effort so teams can fund the right initiatives first.", Crosshair],
  ["AI Implementation Planning", "Define solution architecture, delivery phases, team needs, integration dependencies, success measures, and operational safeguards for a viable rollout.", FileCheck2]
];

const faqs = [
  ['What is included in AI Strategy & Consulting?', 'We assess readiness, discover AI opportunities, analyze business processes, prioritize use cases, and deliver an actionable strategy and implementation roadmap.'],
  ['How long does the engagement take?', 'Most strategy engagements take 7–14 days, depending on operational complexity and the number of workflows in scope.'],
  ['How much does AI Strategy & Consulting cost?', 'The fixed fee is $1,000–$1,500. We confirm the scope and fee before work begins.'],
  ['Do we need to have an AI use case selected?', 'No. Opportunity discovery and prioritization are part of the engagement. We start with your business goals and operating reality.'],
  ['Will the recommendations work with our existing systems?', 'We assess your current tools, data access, security requirements, and integration constraints before recommending an implementation plan.'],
];

const AIStrategy: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
  <div
    className="min-h-screen flex flex-col antialiased font-sans selection:bg-[#B6FF00] selection:text-black"
    style={{ background: black, color: 'white' }}
  >
    <Navbar isDark={true} />
    <style>{`@keyframes velnix-shimmer { from { transform: translateX(-50%); } to { transform: translateX(50%); } }`}</style>

    <main>
      <section
        id="hero"
        className="relative isolate w-full overflow-hidden"
        style={{ background: black }}
        aria-label="Velnix AI Strategy and Consulting hero section"
      >
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden="true"
          style={{
            background:
              'radial-gradient(ellipse 52% 74% at 4% 44%, rgba(125,204,0,0.22) 0%, rgba(125,204,0,0.07) 40%, transparent 76%), radial-gradient(ellipse 46% 60% at 94% 84%, rgba(182,255,0,0.12) 0%, rgba(125,204,0,0.035) 42%, transparent 76%)',
            filter: 'blur(10px)',
          }}
        />
        <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-24 sm:px-6 sm:pb-16 sm:pt-28 lg:px-8 lg:pb-20 lg:pt-32">
          <motion.div
            variants={heroVariants}
            initial={prefersReducedMotion ? false : 'hidden'}
            animate={prefersReducedMotion ? undefined : 'visible'}
          >
            <ServiceBreadcrumb label="AI Strategy" />
            <div className="mb-5 flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.25em]" style={{ color: lime }}>
              <span className="h-px w-6" style={{ background: lime }} aria-hidden="true" />
              AI Strategy &amp; Consulting
            </div>
            <motion.h1
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.65 }}
              className="mb-5 max-w-4xl text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-4xl text-balance"
            >
              Turn AI Into <span style={{ color: lime }}>Business Advantage.</span>
            </motion.h1>
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.65 }}
              className="mb-10 max-w-xl text-[clamp(0.95rem,1.4vw,1.1rem)] leading-[1.75] font-normal"
              style={{ color: 'rgba(255,255,255,0.72)' }}
            >
              Build a clear AI strategy around your goals, opportunities, and business priorities.
            </motion.p>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.55 }}
              className="mb-6 flex flex-wrap items-center gap-4"
            >
              <Link to="/contact" className="group velnix-focus-ring relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-[6px] px-5 py-3.5 font-inter text-[13px] font-semibold transition-all duration-300" style={{ background: lime, color: black, fontSize: '13px', padding: '0.875rem 1.25rem', textDecoration: 'none', border: `1px solid ${lime}`, boxShadow: `0 0 0 0 ${lime}00, 0 8px 28px ${lime}59`, lineHeight: 1 }} onMouseEnter={event => { event.currentTarget.style.background = '#7DCC00'; event.currentTarget.style.boxShadow = `0 0 0 3px ${lime}33, 0 12px 36px ${lime}88`; }} onMouseLeave={event => { event.currentTarget.style.background = lime; event.currentTarget.style.boxShadow = `0 0 0 0 ${lime}00, 0 8px 28px ${lime}59`; }}>
                <span aria-hidden="true" className="pointer-events-none absolute inset-0" style={{ width: '200%', left: '-50%', background: 'linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.28) 50%, transparent 60%)', animation: 'velnix-shimmer 2.8s linear infinite', willChange: 'transform' }} />
                <span className="relative z-10">Let's Talk</span>
                <ArrowRight size={16} strokeWidth={2.5} className="relative z-10 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <a href="#capabilities" className="group velnix-focus-ring inline-flex min-h-12 items-center gap-2.5 rounded-[6px] border px-5 py-3.5 font-inter text-[13px] font-semibold transition-colors duration-200 hover:border-[#B6FF00] hover:text-[#B6FF00]" style={{ fontSize: '13px', fontWeight: 600, color: 'white', borderColor: 'rgba(255,255,255,0.25)', background: 'rgba(255,255,255,0.04)', textDecoration: 'none' }} onMouseEnter={event => { event.currentTarget.style.borderColor = lime; event.currentTarget.style.color = lime; event.currentTarget.style.background = 'rgba(182,255,0,0.08)'; }} onMouseLeave={event => { event.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)'; event.currentTarget.style.color = 'white'; event.currentTarget.style.background = 'rgba(255,255,255,0.04)'; }}>Explore Our Capabilities <ChevronDown size={15} /></a>
            </motion.div>
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.55 }}
              className="flex w-full items-center gap-6 pt-6 sm:gap-10"
              style={{ borderTop: '1px solid rgba(255,255,255,0.08)' }}
            >
              <div className="flex flex-col items-start"><span style={{ fontSize: '1.75rem', fontWeight: 800, color: lime, lineHeight: 1 }}>7–14</span><span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.55)', marginTop: 4, textTransform: 'uppercase', fontWeight: 500 }}>Days</span></div>
              <div style={{ width: 1, height: 36, background: 'rgba(255,255,255,0.1)' }} />
              <div className="flex flex-col items-start"><span style={{ fontSize: '1.75rem', fontWeight: 800, color: lime, lineHeight: 1 }}>Fixed</span><span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.55)', marginTop: 4, textTransform: 'uppercase', fontWeight: 500 }}>scope</span></div>
              <div style={{ width: 1, height: 36, background: 'rgba(255,255,255,0.1)' }} />
              <div className="flex flex-col items-start"><span style={{ fontSize: '1.75rem', fontWeight: 800, color: lime, lineHeight: 1 }}>Ready</span><span style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.55)', marginTop: 4, textTransform: 'uppercase', fontWeight: 500 }}>for decisions</span></div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <section className="border-b border-[#B6FF00] bg-[#B6FF00] px-5 py-4 text-center text-[#050505] sm:px-8 sm:py-5 lg:px-12">
        <p className="mx-auto max-w-[1320px] text-xs font-bold uppercase tracking-[0.12em] sm:text-sm sm:tracking-[0.16em]">
        Supporting ambitious businesses across Australia, Europe, North America, and global markets.

        </p>
      </section>

      <section id="capabilities" className="border-y border-white/10 bg-[#050505] py-12 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: lime }}>
              <span className="h-px w-8" style={{ background: lime }} aria-hidden="true" />
              <span>What you leave with</span>
            </div>
            <h2 className="mt-5 text-2xl font-black tracking-[-0.04em] sm:text-3xl">
              A practical AI strategy you can put into action.
            </h2>
            <p className="mt-6 max-w-2xl leading-7 text-white/55">
              From readiness assessment to transformation consulting, get the analysis and next steps to make a confident investment decision.
            </p>
          </div>
          <motion.div
            className="grid w-full grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3"
            variants={prefersReducedMotion ? undefined : staggerContainer}
            initial={prefersReducedMotion ? false : 'hidden'}
            whileInView={prefersReducedMotion ? undefined : 'visible'}
            viewport={scrollViewport}
          >
            {strategyOfferings.map(([title, text, Icon], index) => (
              <motion.div
                key={title}
                variants={prefersReducedMotion ? undefined : staggerItem}
                className="group relative flex min-h-[220px] flex-col border-b border-r border-white/10 bg-[#050505] p-5 transition-colors duration-300 hover:border-[#B6FF00] hover:bg-[#B6FF00] sm:min-h-[240px] sm:p-6"
              >
                <div className="mb-5 flex items-start justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B6FF00] text-[#B6FF00] transition-colors group-hover:border-[#050505]/40 group-hover:bg-[#050505] group-hover:text-[#B6FF00]">
                    <Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                  </div>
                  <span className="font-mono text-xs font-semibold tracking-[0.16em] text-white/35 transition-colors group-hover:text-[#050505]/60" aria-hidden="true">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="mb-2 text-lg font-bold leading-tight text-white transition-colors group-hover:text-[#050505]">
                  {title}
                </h3>
                <p className="text-sm leading-6 text-white/60 transition-colors group-hover:text-[#050505]/80">{text}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <Approach
        id="how-it-works"
        eyebrow="THE STRATEGY PROCESS"
        title="Discover, Assess, and Prioritize."
        highlightedTitle="Then Plan to Implement."
        description="A structured process from readiness and opportunity discovery to a prioritized AI roadmap and implementation plan."
        steps={strategySteps.map(({ number, title, text }, index) => ({
          num: number,
          micro: ['DISCOVER', 'ASSESS', 'ANALYZE', 'PRIORITIZE', 'PLAN'][index],
          title,
          description: text,
        }))}
      />

      <section className="border-b border-white/10 py-12 sm:py-16 lg:py-20"><motion.div
        className="mx-auto grid max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1fr_0.9fr] lg:gap-24 lg:px-8"
        variants={prefersReducedMotion ? undefined : fadeInUp}
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView={prefersReducedMotion ? undefined : 'visible'}
        viewport={scrollViewport}
      ><div>
        <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: lime }}>
          <span className="h-px w-8" style={{ background: lime }} aria-hidden="true" />
          <span>The value case</span>
        </div>
        <h2 className="mt-5 text-2xl font-black tracking-[-0.04em] sm:text-3xl">Make the upside visible before you fund the build.</h2><p className="mt-6 max-w-xl leading-7 text-white/55">We frame each opportunity around the business metric it can move. That means your roadmap is easier to prioritize, explain, and measure after launch.</p><div className="mt-9 flex flex-wrap gap-3">{['Hours recovered', 'Cycle time', 'Error reduction', 'Revenue capacity'].map(label => <span key={label} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/70">{label}</span>)}</div></div>        <div className="border border-[#B6FF00]/20 bg-[#050505] p-7 sm:p-9"><div className="flex items-center justify-between text-xs font-bold uppercase tracking-[0.16em] text-white/45"><span>Illustrative value model</span><LineChart size={17} style={{ color: lime }} /></div><div className="mt-8 flex items-end gap-3"><span className="text-6xl font-black text-[#B6FF00]">3.4x</span><span className="pb-2 text-sm text-white/50">capacity upside</span></div><div className="mt-8 space-y-5">{[['Manual handling', '100%', 'bg-white/20'], ['Assisted workflow', '62%', 'bg-[#7DCC00]'], ['Automated path', '29%', 'bg-[#B6FF00]']].map(([label, width, color]) => <div key={label}><div className="mb-2 flex justify-between text-xs text-white/55"><span>{label}</span><span>{width}</span></div><div className="h-2 rounded-full bg-white/10"><div className={`h-2 rounded-full ${color}`} style={{ width }} /></div></div>)}</div><p className="mt-8 border-t border-white/10 pt-5 text-xs leading-5 text-white/40">The strategy replaces assumptions with a model tied to your workflow data.</p></div></motion.div></section>

      <section className="border-y border-white/10 bg-[#B6FF00] px-5 py-16 text-[#050505] sm:px-8 lg:px-12 lg:py-20"><motion.div
        className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 md:flex-row md:items-center lg:px-8"
        variants={prefersReducedMotion ? undefined : fadeInUp}
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView={prefersReducedMotion ? undefined : 'visible'}
        viewport={scrollViewport}
      ><div><p className="text-sm font-bold uppercase tracking-[0.2em] text-[#254832]">Two steps. One path forward.</p><h2 className="mt-3 max-w-3xl text-4xl font-black tracking-[-0.04em] sm:text-5xl">Prioritize the opportunity. Plan the transformation.</h2></div><div className="flex shrink-0 flex-col gap-3 text-sm font-bold sm:flex-row"><span className="rounded-full bg-[#050505] px-5 py-3 text-white">AI Strategy &amp; Consulting · $1,000–$1,500</span><span className="rounded-full border border-[#254832] px-5 py-3">Implementation planning included</span></div></motion.div></section>

      <section className="py-12 sm:py-16 lg:py-20"><div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24 lg:px-8"><motion.div
        variants={prefersReducedMotion ? undefined : fadeInUp}
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView={prefersReducedMotion ? undefined : 'visible'}
        viewport={scrollViewport}
      ><div>
        <div className="flex items-center gap-3 text-sm font-bold uppercase tracking-[0.2em]" style={{ color: lime }}>
          <span className="h-px w-8" style={{ background: lime }} aria-hidden="true" />
          <span>Common questions</span>
        </div>
        <h2 className="mt-5 text-2xl font-black tracking-[-0.04em] sm:text-3xl">Enough detail to make the <span style={{ color: lime }}>call.</span></h2>
        <p className="mt-5 max-w-md leading-7 text-white/55">Clear answers on the AI strategy process, pricing, and what to expect after your roadmap is ready.</p>
      </div></motion.div><motion.div
        className="divide-y divide-white/10 border-y border-white/10"
        variants={prefersReducedMotion ? undefined : staggerContainer}
        initial={prefersReducedMotion ? false : 'hidden'}
        whileInView={prefersReducedMotion ? undefined : 'visible'}
        viewport={scrollViewport}
      >{faqs.map(([question, answer]) => <motion.div key={question} variants={prefersReducedMotion ? undefined : staggerItem}><details className="group py-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg font-bold">{question}<ChevronDown size={18} className="shrink-0 text-[#B6FF00] transition-transform group-open:rotate-180" /></summary><p className="max-w-2xl pr-8 pt-4 leading-7 text-white/55">{answer}</p></details></motion.div>)}</motion.div></div></section>

      <CTA
        eyebrow="Let’s talk"
        title="Ready to plan your AI transformation?"
        description="Book a strategy conversation to assess readiness, identify high-value opportunities, and map the next steps for AI adoption."
        primaryLabel="Get in touch"
        primaryHref="/contact"
        secondaryLabel="See the method"
        secondaryHref="#how-it-works"
        variant="centered"
        background="gradient"
        size="md"
        buttonStyle="hero"
      />

    </main>

    <Footer />
  </div>
);
};

export default AIStrategy;