import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

// ─── VELNIX COLOR SYSTEM — LOCKED ─────────────────────────────────────────
const C = {
  BLACK: '#050505',
  LIME: '#B6FF00',
  WHITE: '#FFFFFF',
} as const;

// ─── PROJECTS ────────────────────────────────────────────────────────────────
const PROJECTS = [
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
    image: "/image/Portfolio/Velnora.svg",
    link: "/portfolio/velnora",
  },
];

// ─── COMPONENT ───────────────────────────────────────────────────────────────
interface PortfolioSectionProps {
  excludeProjectIds?: string[];
}

const PortfolioSection: React.FC<PortfolioSectionProps> = ({ excludeProjectIds = [] }) => {
  const visibleProjects = PROJECTS.filter(
    (project) => !excludeProjectIds.includes(project.id),
  ).slice(0, 6);

  return (
    <section
      className="relative w-full overflow-hidden pb-8 pt-12 font-display md:pb-10 md:pt-16 lg:pb-12 lg:pt-20"
      style={{ background: C.BLACK }}
      aria-label="Selected Work"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-8 flex flex-col items-start text-left sm:mb-10"
        >
          <div className="mb-7 flex items-center justify-start gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#B6FF00]">
            <span className="h-px w-8 bg-[#B6FF00]" aria-hidden="true" />
            Selected Work
          </div>

          <h2
            className="max-w-[18ch] text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl"
            style={{ color: C.WHITE }}
          >
            Work{' '}
            <span style={{ color: C.LIME }}>We Have Shipped.</span>
          </h2>

          <p
            className="mt-3 w-full max-w-xl text-lg leading-8 sm:text-xl"
            style={{ color: 'rgba(255, 255, 255, 0.64)' }}
          >
            From intelligence to operations. Outcomes you can measure.
          </p>
        </motion.div>

        {/* Card Grid */}
        <div className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: Math.min(i * 0.05, 0.3), duration: 0.35 }}
              className="group overflow-hidden rounded-xl border border-white/10 bg-[#050505] transition-colors duration-200 hover:border-[#B6FF00]/40"
              style={{
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.22)",
              }}
            >
              <Link
                to={project.link}
                aria-label={`View ${project.title} case study`}
                className="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B6FF00]"
              >
                <div className="aspect-[16/9] overflow-hidden bg-[radial-gradient(ellipse_at_top_left,_rgba(182,255,0,0.18),_transparent_60%)]">
                  <img
                    src={project.image}
                    alt=""
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-4">
                  <h3 className="text-base font-semibold leading-snug text-white">
                    {project.title}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-2">
                    <span className="w-fit rounded-full border border-[#B6FF00]/25 bg-[#B6FF00]/10 px-2 py-0.5 text-[10px] font-medium text-[#B6FF00]">
                      {project.category}
                    </span>
                    <span className="text-[10px] font-medium text-white">
                      • {project.featureCount} Features
                    </span>
                  </div>

                  <p className="mt-2 flex-1 text-xs leading-relaxed text-white">
                    {project.problem}
                  </p>

                  <span className="mt-3 inline-flex w-fit self-end rounded-md p-1.5 text-white/50 transition-colors group-hover:bg-white/5 group-hover:text-[#B6FF00]">
                    <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
                  </span>
                </div>
              </Link>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex justify-center"
        >
          <Link
            to="/portfolio"
            className="inline-flex items-center gap-2.5 rounded-full px-7 py-3.5 text-sm font-extrabold text-black transition-all duration-300 hover:-translate-y-0.5"
            style={{ background: C.LIME, boxShadow: '0 0 30px rgba(182,255,0,0.25)' }}
          >
            See More Work
            <span aria-hidden="true">→</span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PortfolioSection;
