import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Brain, Clock3, Globe2, Star, TrendingUp, Users } from "lucide-react";

const WHY_US = [
  {
    icon: TrendingUp,
    title: "Proven Track Record",
    desc: "Consistently delivering software systems that automate manual overhead and accelerate growth.",
  },
  {
    icon: Brain,
    title: "AI & Domain Expertise",
    desc: "Deep knowledge of AI architectures, system integration standards, and business operational requirements.",
  },
  {
    icon: Users,
    title: "Dedicated Engineering Team",
    desc: "Specialized engineers and architects committed to project speed, precision, and ongoing support.",
  },
  {
    icon: Globe2,
    title: "Global Delivery Standard",
    desc: "Serving businesses across North America, Europe, and the Middle East with agile precision.",
  },
  {
    icon: Clock3,
    title: "Predictable Timelines",
    desc: "Strict milestone commitments and transparent progress reporting from discovery to deployment.",
  },
  {
    icon: Star,
    title: "Flexible Business Models",
    desc: "Tailored engagement options—dedicated team or fixed-scope projects—designed around your ROI goals.",
  },
];

const VelnixAdvantage = () => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      aria-labelledby="velnix-advantage-title"
      className="relative w-full overflow-hidden bg-[#050505] py-12 font-display text-white sm:py-16 lg:py-20"
    >
      <div
        className="pointer-events-none absolute inset-0"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 52% 74% at 4% 44%, rgba(125,204,0,0.16) 0%, rgba(125,204,0,0.05) 40%, transparent 76%), radial-gradient(ellipse 46% 60% at 94% 84%, rgba(182,255,0,0.1) 0%, rgba(125,204,0,0.025) 42%, transparent 76%)",
          filter: "blur(10px)",
        }}
      />
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 sm:mb-10">
          <div className="mb-6 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#B6FF00]">
            <span className="h-px w-8 bg-[#B6FF00]" aria-hidden="true" />
            The Velnix Advantage
          </div>
          <h2
            id="velnix-advantage-title"
            className="whitespace-nowrap text-[clamp(0.875rem,4.2vw,2.25rem)] font-black leading-tight tracking-[-0.05em] text-white"
          >
            Why Decision-Makers Choose <span className="text-[#B6FF00]">Velnix.</span>
          </h2>
          <p className="mt-4 max-w-xl text-sm leading-6 text-white/60 sm:text-base sm:leading-7">
            Why growing businesses trust Velnix for practical, measurable technology.
          </p>
        </div>

        <div className="border-t border-white/[0.14]">
          {WHY_US.map(({ title, desc }, index) => (
            <motion.article
              key={title}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08, duration: 0.5 }}
              className="group grid grid-cols-[2rem_minmax(0,1fr)_1.5rem] items-center gap-x-4 gap-y-2 border-b border-white/[0.14] px-1 py-6 transition-colors duration-300 hover:bg-[#B6FF00]/[0.035] sm:grid-cols-[3rem_minmax(0,1fr)_2rem] sm:gap-x-6 sm:py-8 lg:grid-cols-[4rem_minmax(0,0.95fr)_minmax(0,1.2fr)_2rem] lg:gap-x-6 lg:py-9"
            >
              <span className="row-span-2 font-mono text-xs tracking-[0.12em] text-[#B6FF00] lg:row-span-1">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="min-w-0 text-xl font-black leading-tight tracking-[-0.04em] text-white transition-colors duration-300 group-hover:text-[#B6FF00] sm:text-2xl lg:text-[2rem]">
                {title}
              </h3>
              <p className="col-start-2 row-start-2 max-w-[64ch] text-sm leading-relaxed text-white/60 sm:text-base sm:leading-7 lg:col-start-3 lg:row-start-1">
                {desc}
              </p>
              <ArrowRight
                className="col-start-3 row-span-2 h-4 w-4 text-white/30 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#B6FF00] lg:col-start-4 lg:row-span-1"
                aria-hidden="true"
              />
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default VelnixAdvantage;
