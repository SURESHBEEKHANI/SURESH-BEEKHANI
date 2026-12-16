import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Building2,
  GraduationCap,
  HeartPulse,
  Landmark,
  Scale,
  ShoppingBag,
} from "lucide-react";
import {
  EditorialEyebrow,
  EditorialHeading,
  EditorialSubtext,
  MOTION_DISTANCE,
  MOTION_STAGGER,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from "@/components/animations";

const C = {
  black: "#050505",
  lime: "#B6FF00",
  white: "#FFFFFF",
};

const SOLUTIONS = [
  {
    number: "01",
    title: "AI & LegalTech",
    description: "Intelligent systems for legal workflows, document processing, case management, and legal operations.",
    href: "/work?category=law-legal-tech",
    icon: Scale,
  },
  {
    number: "02",
    title: "AI & Healthcare",
    description: "Connected healthcare solutions for patient information, clinical workflows, and care coordination.",
    href: "/work?category=ai-healthcare",
    icon: HeartPulse,
  },
  {
    number: "03",
    title: "EdTech & Learning",
    description: "Learning platforms that connect courses, assessments, instructors, and learner experiences.",
    href: "/work?category=education-lms",
    icon: GraduationCap,
  },
  {
    number: "04",
    title: "E-Commerce & Retail",
    description: "Digital commerce experiences for product management, inventory, orders, and customers.",
    href: "/work?category=ecommerce-retail",
    icon: ShoppingBag,
  },
  {
    number: "05",
    title: "FinTech & Mobile",
    description: "Digital financial products for budgeting, savings, financial insights, and personal finance.",
    href: "/work?category=fintech-mobile",
    icon: Landmark,
  },
  {
    number: "06",
    title: "AI & Real Estate",
    description: "Intelligent real estate systems for lead capture, qualification, assignment, and pipeline management.",
    href: "/work?category=ai-real-estate",
    icon: Building2,
  },
];

const SolutionsSection: React.FC = () => (
  <section
    id="solutions"
    aria-label="Industry solutions"
    className="relative overflow-hidden border-y border-white/10 bg-[#050505] py-16 font-display text-white sm:py-20 lg:py-24"
  >
    <div className="pointer-events-none absolute inset-0 opacity-40 [background:radial-gradient(circle_at_82%_10%,rgba(182,255,0,0.09),transparent_24%)]" />

    <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-col items-start sm:mb-12">
        <EditorialEyebrow className="mb-7">
          Industry Solutions
        </EditorialEyebrow>
        <EditorialHeading
          as="h2"
          variant="words"
          text="Technology Built Around"
          accentText="Real-World Problems."
          className="max-w-[18ch] text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl"
          style={{ color: C.white }}
        />
        <EditorialSubtext
          className="mt-4 max-w-2xl text-lg leading-8"
          style={{ color: "rgba(255, 255, 255, 0.64)" }}
        >
          Explore focused AI and software solutions designed for the operational realities of your industry.
        </EditorialSubtext>
      </div>

      <StaggerContainer
        staggerDelay={MOTION_STAGGER.base}
        delayChildren={0.05}
        className="grid grid-cols-1 border-t border-l border-white/10 md:grid-cols-2 lg:grid-cols-3"
      >
        {SOLUTIONS.map((solution) => {
          const Icon = solution.icon;

          return (
            <StaggerItem
              key={solution.number}
              as="article"
              direction="up"
              distance={MOTION_DISTANCE.sm}
              className="border-b border-r border-white/10"
            >
              <Link
                to={solution.href}
                className="group flex min-h-[230px] flex-col p-6 transition-colors duration-300 hover:bg-white/[0.035] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B6FF00] sm:p-8"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 items-center justify-center rounded-[6px] border border-[#B6FF00]/25 bg-[#B6FF00]/[0.06] text-[#B6FF00]">
                    <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
                  </span>
                  <span className="font-mono text-xs font-bold tracking-[0.16em] text-white/30">
                    {solution.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold tracking-[-0.035em] text-white transition-colors duration-300 group-hover:text-[#B6FF00] sm:text-2xl">
                  {solution.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-white/55 sm:text-base sm:leading-7">
                  {solution.description}
                </p>

                <span className="mt-auto flex items-center gap-2 pt-6 text-xs font-bold uppercase tracking-[0.16em] text-white/55 transition-colors duration-300 group-hover:text-[#B6FF00]">
                  View solution
                  <ArrowRight
                    size={15}
                    className="transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </StaggerItem>
          );
        })}
      </StaggerContainer>

      <Reveal
        direction="up"
        distance={MOTION_DISTANCE.xs}
        className="mt-10 flex justify-center"
      >
        <Link
          to="/solutions"
          className="group velnix-focus-ring inline-flex min-h-12 items-center gap-3 rounded-[6px] px-5 py-3.5 font-inter text-[13px] font-semibold"
          style={{
            background: C.lime,
            color: C.black,
            lineHeight: 1,
          }}
        >
          <span>Explore All Solutions</span>
          <ArrowRight
            size={17}
            strokeWidth={2.5}
            className="transition-transform duration-200 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Link>
      </Reveal>
    </div>
  </section>
);

export default SolutionsSection;
