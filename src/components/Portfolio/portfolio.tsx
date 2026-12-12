import React from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowUpRight, Search } from "lucide-react";
import Navbar from "@/components/Navbar";
import Testimonials from "@/components/Testimonials";
import Footer from "@/components/Footer";
import CTA from "@/components/ui/CTA";

// ─────────────────────────────────────────────────────────────────────────────
// VELNIX BRAND TOKENS
// ─────────────────────────────────────────────────────────────────────────────

const C = {
  black: "#050505",
  graphite: "#111111",
  white: "#FFFFFF",
  lime: "#B6FF00",
  green: "#7DCC00",

  la: (opacity: number) => `rgba(182,255,0,${opacity})`,
  wa: (opacity: number) => `rgba(255,255,255,${opacity})`,
  ga: (opacity: number) => `rgba(125,204,0,${opacity})`,
};

// ─────────────────────────────────────────────────────────────────────────────
// TYPES
// ─────────────────────────────────────────────────────────────────────────────

interface Project {
  id: string;
  title: string;
  category: string;
  industry: string;
  problem: string;
  solution: string;
  outcome: string;
  metrics?: {
    stat: string;
    label: string;
  }[];
  tags: string[];
  featureCount?: number;
  image: string;
  link: string;
  featured?: boolean;
}

// ─────────────────────────────────────────────────────────────────────────────
// PROJECTS
// Add your remaining case studies here.
// ─────────────────────────────────────────────────────────────────────────────

const PROJECTS: Project[] = [
  {
    id: "jurivex-ai-legal-platform",
    title: "JURIVEX",
    category: "AI & LegalTech",
    industry: "Legal Technology",
    problem:
      "Legal teams often manage cases, documents, research, deadlines, and client information across disconnected tools.",
    solution:
      "An AI-assisted legal workspace for case operations, document intelligence, research, and human-controlled workflows.",
    outcome:
      "A unified product concept for faster information discovery and clearer matter visibility.",
    metrics: [],
    tags: ["LegalTech", "AI", "Document Intelligence", "Case Management"],
    featureCount: 9,
    image: "/image/Portfolio/Jurivex AI.avif",
    link: "/portfolio/jurivex",
  },
  {
    id: "ai-healthcare-management-system",
    title: "MEDVEX",
    category: "AI & Healthcare",
    industry: "Health Technology",
    problem:
      "Patient information and administrative workflows were spread across disconnected systems.",
    solution:
      "A connected healthcare workspace for patient access, care coordination, and operational intelligence.",
    outcome:
      "Faster coordination and clearer visibility across the patient journey.",
    metrics: [
      { stat: "40%", label: "Faster Coordination" },
      { stat: "24/7", label: "Patient Access" },
      { stat: "1 View", label: "Care Operations" },
    ],
    tags: ["React", "Python", "FastAPI", "AWS", "AI", "Supabase"],
    featureCount: 12,
    image: "/image/Portfolio/MEDVEX.avif",
    link: "/portfolio/medvex",
  },
  {
    id: "edvoskill-learning-platform",
    title: "EDVOSKILL",
    category: "EdTech & Learning",
    industry: "Education Technology",
    problem:
      "Learning resources, course activity, and learner progress can be spread across disconnected tools.",
    solution:
      "A connected learning experience for course discovery, structured learning paths, and progress visibility.",
    outcome:
      "A cohesive product concept for learners and educators to manage learning in one place.",
    metrics: [],
    tags: ["Online Learning", "Skill Development", "Learning Management"],
    featureCount: 12,
    image: "/image/Portfolio/EdvoSkill.avif",
    link: "/portfolio/edvoskill",
  },
  {
    id: "matjarix-commerce-platform",
    title: "MATJARIX",
    category: "E-commerce & Retail",
    industry: "Digital Commerce",
    problem:
      "Customers need a clear, responsive way to browse products and shop online.",
    solution:
      "A digital storefront experience centered on product discovery and a guided shopping journey.",
    outcome:
      "A customer-focused commerce concept for presenting products across screen sizes.",
    metrics: [],
    tags: ["E-commerce", "Digital Commerce", "Retail", "Responsive Design"],
    featureCount: 15,
    image: "/image/Portfolio/Matjarix_ Thumbnail.avif",
    link: "/portfolio/matjarix",
  },
  {
    id: "velnora-personal-finance-app",
    title: "VELNORA",
    category: "FinTech & Mobile",
    industry: "Personal Finance",
    problem:
      "Personal finance information, upcoming bills, budgets, savings goals, and spending reports are often fragmented across tools.",
    solution:
      "A prototype Flutter experience that brings monthly summaries, transactions, budgets, bills, savings goals, reports, and preview interactions together.",
    outcome:
      "A cohesive Android-focused product concept for exploring everyday money-management activities using local sample data.",
    metrics: [],
    tags: ["Flutter", "Dart", "Android", "Personal Finance", "UI Prototype"],
    featureCount: 12,
    image: "/image/Portfolio/VELNORA AI Fintech.avif",
    link: "/portfolio/velnora",
  },
];

// ─────────────────────────────────────────────────────────────────────────────
// PORTFOLIO
// ─────────────────────────────────────────────────────────────────────────────

const INDUSTRIES = [
  "All",
  ...Array.from(new Set(PROJECTS.map((project) => project.industry))),
];

const Portfolio: React.FC = () => {
  const [searchQuery, setSearchQuery] = React.useState("");
  const [selectedIndustry, setSelectedIndustry] = React.useState("All");

  const visibleProjects = PROJECTS.filter((project) => {
    const matchesIndustry =
      selectedIndustry === "All" || project.industry === selectedIndustry;

    const queryTokens = searchQuery
      .trim()
      .toLowerCase()
      .split(/\s+/)
      .filter(Boolean);

    if (queryTokens.length === 0) {
      return matchesIndustry;
    }

    const searchableText = [
      project.title,
      project.industry,
      project.category,
      ...project.tags,
    ]
      .join(" ")
      .toLowerCase();

    const matchesQuery = queryTokens.every((token) =>
      searchableText.includes(token),
    );

    return matchesIndustry && matchesQuery;
  });

  return (
    <div
      className="relative flex min-h-screen flex-col font-display antialiased"
      style={{
        background: C.black,
        color: C.white,
      }}
    >
      <Navbar />

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* AMBIENT BACKGROUND */}
      {/* ─────────────────────────────────────────────────────────────────── */}

      <div
        className="pointer-events-none select-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div
          className="absolute top-0 left-1/3 w-64 h-64 sm:w-80 sm:h-80 rounded-full blur-[140px]"
          style={{
            background: C.la(0.04),
          }}
        />

        <div
          className="absolute bottom-1/3 right-1/4 w-56 h-56 sm:w-72 sm:h-72 rounded-full blur-[140px]"
          style={{
            background: C.ga(0.03),
          }}
        />
      </div>

      {/* ─────────────────────────────────────────────────────────────────── */}
      {/* MAIN */}
      {/* ─────────────────────────────────────────────────────────────────── */}

      <main className="flex-grow relative z-10">
        {/* HERO BANNER - PROFESSIONAL 3D CURVED EMERALD DESIGN */}
        <section
          className="relative w-full overflow-hidden border-b border-white/10 pt-28 pb-12 sm:pt-32 sm:pb-16"
          aria-label="Selected work"
        >
          {/* Subtle brand-green glow to frame the portfolio introduction */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden select-none" aria-hidden="true">
            <div
              className="absolute inset-0"
              style={{
                background:
                  "radial-gradient(ellipse 95% 120% at 85% 0%, rgba(125,204,0,0.15) 0%, rgba(17,17,17,0.9) 42%, #080808 76%, #050505 100%)",
              }}
            />

            <div
              className="absolute -top-32 right-0 h-96 w-96 rounded-full blur-[120px] pointer-events-none"
              style={{
                background: `radial-gradient(circle, ${C.la(0.14)} 0%, ${C.ga(0.08)} 58%, transparent 80%)`,
              }}
            />

            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#050505]/70 to-transparent" />
          </div>

          <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col items-start text-left"
            >
              <nav aria-label="Breadcrumb" className="mb-7 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/40">
                <Link to="/" className="transition-colors hover:text-white/75">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Work</span>
              </nav>

              <div className="mb-5 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#B6FF00]">
                <span className="h-px w-7 bg-[#B6FF00]" aria-hidden="true" />
                Client Success Stories
              </div>

              <h1
                className="max-w-none text-balance font-black leading-[1.05] tracking-[-0.045em]"
                style={{
                  color: C.white,
                  fontSize: "clamp(2.25rem, calc(1.1rem + 4vw), 3.75rem)",
                }}
              >
                Better Business Outcomes.
                <span className="block bg-gradient-to-r from-[#7DCC00] to-[#B6FF00] bg-clip-text text-transparent lg:whitespace-nowrap">
                  Powered by Intelligent Technology.
                </span>
              </h1>

              <p
                className="mt-5 max-w-[700px] text-base leading-7 sm:text-lg sm:leading-[1.7]"
                style={{ color: "rgba(190, 188, 208, 0.72)" }}
              >
                We help businesses reduce operational costs, eliminate repetitive work, improve efficiency, and scale with confidence through AI-powered solutions and custom software.
              </p>
              <p
                className="mt-4 max-w-[700px] text-base leading-7 sm:text-lg sm:leading-[1.7]"
                style={{ color: "rgba(190, 188, 208, 0.72)" }}
              >
                Explore how we've transformed business challenges into practical solutions that deliver measurable results and lasting value.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.5 }}
              className="mt-10 flex justify-start"
            >
              <div className="flex flex-wrap items-start gap-x-10 gap-y-5 sm:gap-x-12">
                <div className="flex flex-col">
                  <strong className="text-3xl font-black leading-none tracking-[-0.04em] text-white sm:text-4xl">7+</strong>
                  <span className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">Years</span>
                </div>
                <div className="flex flex-col">
                  <strong className="text-3xl font-black leading-none tracking-[-0.04em] text-white sm:text-4xl">10+</strong>
                  <span className="mt-4 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/45">Industries</span>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        <div className="mx-auto w-full max-w-7xl px-4 pb-24 pt-8 sm:px-6 lg:px-8">
          <div className="mb-6 space-y-4">
            <label className="relative block w-full">
              <span className="sr-only">
                Search projects by name, industry, or category
              </span>
              <Search
                aria-hidden="true"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-white/45"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search projects by name or industry (e.g. Health Tech, FinTech, Legal Tech)..."
                className="w-full rounded-xl border border-white/10 bg-[#111111] py-3.5 pl-12 pr-5 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-[#B6FF00]/60 sm:text-base"
              />
            </label>

            <div
              role="group"
              aria-label="Filter projects by industry"
              className="flex flex-wrap items-center gap-2"
            >
              {INDUSTRIES.map((industry) => {
                const isActive = selectedIndustry === industry;
                return (
                  <button
                    key={industry}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedIndustry(industry)}
                    className={`rounded-full border px-3.5 py-1.5 text-xs font-semibold transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B6FF00] sm:text-sm ${
                      isActive
                        ? "border-[#B6FF00] bg-[#B6FF00] text-[#050505]"
                        : "border-white/10 bg-[#111111] text-white/75 hover:border-[#B6FF00]/40 hover:text-white"
                    }`}
                  >
                    {industry}
                  </button>
                );
              })}
            </div>
          </div>

          <section
            aria-label="Portfolio projects"
            className="mb-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {visibleProjects.map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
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
                    <h2 className="text-base font-semibold leading-snug text-white">
                      {project.title}
                    </h2>

                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      <span className="w-fit rounded-full border border-[#B6FF00]/25 bg-[#B6FF00]/10 px-2 py-0.5 text-[10px] font-medium text-[#B6FF00]">
                        {project.category}
                      </span>
                      {project.featureCount != null && (
                        <span className="text-[10px] font-medium text-white">
                          • {project.featureCount} Features
                        </span>
                      )}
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
          </section>

          {visibleProjects.length === 0 && (
            <div
              className="rounded-xl py-16 text-center"
              style={{
                border: `1px solid ${C.wa(0.08)}`,
                background: C.graphite,
              }}
            >
              <p className="text-base leading-[1.5rem] text-white/64">
                No projects match your current search or industry filter.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedIndustry("All");
                }}
                className="mt-4 rounded-full border border-[#B6FF00]/30 bg-[#B6FF00]/10 px-4 py-1.5 text-xs font-semibold text-[#B6FF00] transition hover:bg-[#B6FF00]/20"
              >
                Reset filters
              </button>
            </div>
          )}
        </div>

        {/* TESTIMONIALS SECTION */}
        <Testimonials />

        {/* LAST CTA */}
        <CTA
          eyebrow="Ready to build your next win?"
          title="Let’s turn your next idea into a measurable business advantage."
          description="From strategy to delivery, we design and build AI systems that reduce friction, unlock growth, and scale with your operations."
          primaryLabel="Start a Project"
          primaryHref="/contact"
          variant="centered"
          background="gradient"
          size="lg"
        />
      </main>

      <Footer />
    </div>
  );
};

export default Portfolio;