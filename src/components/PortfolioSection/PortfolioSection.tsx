import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  EditorialEyebrow,
  EditorialHeading,
  EditorialSubtext,
  HoverMotion,
  MOTION_DISTANCE,
  MOTION_STAGGER,
  Reveal,
  StaggerContainer,
} from "@/components/animations";
import PortfolioShowcaseCard, {
  type PortfolioShowcaseProject,
} from "./PortfolioShowcaseCard";

// ─── VELNIX COLOR SYSTEM — LOCKED ─────────────────────────────────────────
const C = {
  BLACK: '#050505',
  LIME: '#B6FF00',
  WHITE: '#FFFFFF',
} as const;

// ─── PROJECTS ────────────────────────────────────────────────────────────────
const PROJECTS: PortfolioShowcaseProject[] = [
  {
    id: "jurivex-ai-legal-platform",
    title: "JURIVEX",
    category: "AI & LegalTech",
    problem: "Legal teams often manage matters, documents, research, and deadlines across disconnected tools.",
    featureCount: 9,
    image: "/image/Portfolio/Jurivex AI.avif",
    link: "/portfolio/jurivex",
  },
  {
    id: "ai-healthcare-management-system",
    title: "MEDVEX",
    category: "AI & Healthcare",
    problem: "Patient information and administrative workflows were spread across disconnected systems.",
    featureCount: 12,
    image: "/image/Portfolio/MEDVEX.avif",
    link: "/portfolio/medvex",
  },
  {
    id: "edvoskill-learning-platform",
    title: "EDVOSKILL",
    category: "EdTech & Learning",
    problem: "Learning resources, course activity, and learner progress can be spread across disconnected tools.",
    featureCount: 12,
    image: "/image/Portfolio/EdvoSkill.avif",
    link: "/portfolio/edvoskill",
  },
  {
    id: "matjarix-commerce-platform",
    title: "MATJARIX",
    category: "E-commerce & Retail",
    problem: "Customers need a clear, responsive way to browse products and shop online.",
    featureCount: 15,
    image: "/image/Portfolio/Matjarix_ Thumbnail.avif",
    link: "/portfolio/matjarix",
  },
  {
    id: "velnora-personal-finance-app",
    title: "VELNORA",
    category: "FinTech & Mobile",
    problem: "Money information, bills, budgets, savings goals, and spending reports can be difficult to review together.",
    featureCount: 12,
    image: "/image/Portfolio/VELNORA AI Fintech.avif",
    link: "/portfolio/velnora",
  },
  {
    id: "omraya-ai-real-estate-crm",
    title: "OMRAYA",
    category: "AI & Real Estate",
    problem: "Dubai brokerages need a faster, consistent way to qualify buyer inquiries, assign leads, manage follow-ups, and govern agency operations.",
    featureCount: 9,
    image: "/image/Portfolio/Omraya AI Real Estate Leads.avif",
    link: "/portfolio/omraya",
  },
];

// ─── COMPONENT ───────────────────────────────────────────────────────────────
interface PortfolioSectionProps {
  excludeProjectIds?: string[];
}

const PortfolioSection: React.FC<PortfolioSectionProps> = ({ excludeProjectIds = [] }) => {
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const visibleProjects = PROJECTS.filter(
    (project) => !excludeProjectIds.includes(project.id),
  ).slice(0, 6);

  return (
    <section
      id="portfolio"
      className="relative w-full overflow-hidden py-16 font-display sm:py-20 lg:py-24"
      style={{ background: C.BLACK }}
      aria-label="Selected Work"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="mb-10 flex flex-col items-start text-left sm:mb-12">
          <EditorialEyebrow className="mb-7">
            Selected Work
          </EditorialEyebrow>

          <EditorialHeading
            as="h2"
            variant="words"
            text="Work"
            accentText="We Have Shipped."
            className="max-w-[18ch] text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl"
            style={{ color: C.WHITE }}
          />

          <EditorialSubtext
            className="mt-3 w-full max-w-xl text-lg leading-8 sm:text-xl"
            style={{ color: 'rgba(255, 255, 255, 0.64)' }}
          >
            From intelligence to operations. Outcomes you can measure.
          </EditorialSubtext>
        </div>

        {/* Portfolio Grid */}
        <StaggerContainer
          staggerDelay={MOTION_STAGGER.base}
          delayChildren={0.05}
          className="mb-12 grid grid-cols-1 items-stretch gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          {visibleProjects.map((project, i) => (
            <PortfolioShowcaseCard
              key={project.id}
              project={project}
              index={i}
              canHover={canHover}
            />
          ))}
        </StaggerContainer>

        {/* Bottom CTA */}
        <Reveal direction="up" distance={MOTION_DISTANCE.sm} className="flex justify-center">
          <HoverMotion
            preset="glow"
            liftY={-2}
            tapScale={0.98}
            className="inline-block"
          >
            <Link
              to="/portfolio"
              className="group velnix-focus-ring inline-flex min-h-12 items-center gap-3 rounded-[6px] px-5 py-3.5 font-inter text-[13px] font-semibold text-[#050505] transition-colors duration-200 hover:bg-[#7DCC00]"
              style={{ background: C.LIME, lineHeight: 1 }}
            >
              <span>See More Work</span>
              <ArrowRight
                size={17}
                strokeWidth={2.5}
                className="transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </HoverMotion>
        </Reveal>
      </div>
    </section>
  );
};

export default PortfolioSection;
