import { ArrowRight } from 'lucide-react';
import {
  EditorialEyebrow,
  EditorialHeading,
  EditorialSubtext,
  MOTION_DISTANCE,
  MOTION_STAGGER,
  StaggerContainer,
  StaggerItem,
} from '@/components/animations';


// ─── Brand Tokens ──────────────────────────────────────────────────────────────
const C = {
  black:    '#050505',
  graphite: '#111111',
  white:    '#FFFFFF',
  lime:     '#B6FF00',
  green:    '#7DCC00',
  la: (o: number) => `rgba(182,255,0,${o})`,
  ga: (o: number) => `rgba(125,204,0,${o})`,
  wa: (o: number) => `rgba(255,255,255,${o})`,
};

// ─── Data ──────────────────────────────────────────────────────────────────────
const engagementModels = [
  {
    num: '01',
    label: 'Consulting & Discovery',
    description:
      'Define the right strategy, architecture, AI opportunities, and implementation roadmap before a single line of code is written.',
  },
  {
    num: '02',
    label: 'Fixed Price',
    description:
      'A clearly scoped project with defined deliverables, timeline, and budget — suited for well-established requirements and predictable outcomes.',
  },
  {
    num: '03',
    label: 'Time & Material',
    description:
      'Flexible development for evolving requirements, shifting priorities, and projects that require continuous iteration over a sustained period.',
  },
  {
    num: '04',
    label: 'Milestone-Based',
    description:
      'Break complex projects into measurable phases — each with defined deliverables, acceptance criteria, and a corresponding payment milestone.',
  },
  {
    num: '05',
    label: 'Maintenance & Support',
    description:
      'Keep your systems reliable and optimized with ongoing monitoring, technical maintenance, iterative improvements, and dedicated support coverage.',
  },
];

// ─── Component ─────────────────────────────────────────────────────────────────
const EngagementModels = () => (
  <section className="font-display py-16 sm:py-20 lg:py-24 relative overflow-hidden bg-[#050505]">
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

      {/* ── Header ── */}
      <div className="max-w-2xl mb-12 sm:mb-16">
        <EditorialEyebrow className="mb-5">
          How We Engage
        </EditorialEyebrow>

        <EditorialHeading
          as="h2"
          variant="chars"
          text="Engagement"
          accentText="Models ."
          className="max-w-[18ch] text-3xl font-black text-white tracking-tight leading-tight mb-4 sm:text-4xl"
        />

        <EditorialSubtext
          className="text-base sm:text-lg leading-relaxed"
          style={{ color: C.wa(0.55) }}
        >
          Flexible engagement models for projects of every scope and timeline.
        </EditorialSubtext>
      </div>



      {/* ── Cards grid (5 models + 1 CTA = 6 cells → 2×3) ── */}
      <StaggerContainer
        staggerDelay={MOTION_STAGGER.tight}
        className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.06]"
      >

        {/* Model cards */}
        {engagementModels.map((model, i) => (
          <StaggerItem
            key={i}
            direction="up"
            distance={MOTION_DISTANCE.sm}
            className="h-full"
          >
            <a
              href="/contact"
              className="group relative flex h-full flex-col gap-5 p-7 sm:p-8 bg-[#050505] transition-all duration-300 hover:bg-[#0d0d0d] overflow-hidden cursor-pointer"
              style={{ textDecoration: 'none', color: 'inherit' }}
            >
            {/* Left lime bar — slides in on hover */}
            <div
              className="absolute left-0 top-0 bottom-0 w-[3px] transition-all duration-300 opacity-0 group-hover:opacity-100"
              style={{
                background: `linear-gradient(180deg, ${C.lime} 0%, ${C.green} 100%)`,
              }}
            />

            {/* Number */}
            <div>
              <span
                className="text-[11px] font-black uppercase tracking-[0.22em] tabular-nums"
                style={{ color: C.lime }}
              >
                {model.num}
              </span>
            </div>

            {/* Label */}
            <h3
              className="text-base sm:text-lg font-bold tracking-tight leading-snug transition-colors duration-200 group-hover:text-[#B6FF00]"
              style={{ color: C.white }}
            >
              {model.label}
            </h3>

            {/* Description */}
            <p className="text-sm leading-relaxed flex-1" style={{ color: C.wa(0.5) }}>
              {model.description}
            </p>

            {/* Arrow — slides in on hover */}
            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
              <ArrowRight className="w-4 h-4" style={{ color: C.lime }} />
              <span
                className="text-[11px] font-bold uppercase tracking-[0.18em]"
                style={{ color: C.lime }}
              >
                Learn more
              </span>
            </div>
          </a>
          </StaggerItem>
        ))}

        {/* ── CTA tile — fills the 6th cell ── */}
        <StaggerItem
          direction="up"
          distance={MOTION_DISTANCE.sm}
          className="h-full"
        >
          <a
            href="/contact"
            className="group relative flex h-full flex-col gap-5 p-7 sm:p-8 bg-[#050505] transition-all duration-300 hover:bg-[#0d0d0d] overflow-hidden cursor-pointer"
            style={{ textDecoration: 'none', color: 'inherit' }}
          >
          <div
            className="absolute left-0 top-0 bottom-0 w-[3px] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            style={{
              background: `linear-gradient(180deg, ${C.lime} 0%, ${C.green} 100%)`,
            }}
          />

          {/* Number */}
          <div>
            <span
              className="text-[11px] font-black uppercase tracking-[0.22em] tabular-nums"
              style={{ color: C.lime }}
            >
              06
            </span>
          </div>

          {/* Label */}
          <h3
            className="text-base sm:text-lg font-bold tracking-tight leading-snug transition-colors duration-200 group-hover:text-[#B6FF00]"
            style={{ color: C.white }}
          >
            Not Sure Which Model Fits?
          </h3>

          {/* Description */}
          <p className="text-sm leading-relaxed flex-1" style={{ color: C.wa(0.5) }}>
            We scope the engagement model after understanding your requirements — no commitment required.
          </p>

          {/* Arrow — slides in on hover */}
          <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-2 group-hover:translate-x-0">
            <ArrowRight className="w-4 h-4" style={{ color: C.lime }} />
            <span
              className="text-[11px] font-bold uppercase tracking-[0.18em]"
              style={{ color: C.lime }}
            >
              Let's Talk
            </span>
          </div>
        </a>
        </StaggerItem>

      </StaggerContainer>
    </div>
  </section>
);

export default EngagementModels;
