import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CTA from "@/components/ui/CTA";
import ServiceBreadcrumb from "@/components/ServiceBreadcrumb";
import {
  EditorialEyebrow,
  EditorialHeading,
  EditorialSubtext,
  HoverMotion,
} from "@/components/animations";

const SOLUTIONS = [
  {
    number: "01",
    title: "AI & LegalTech",
    description:
      "Intelligent technology for legal workflows, case management, document processing, and legal operations.",
    href: "/work?category=law-legal-tech",
  },
  {
    number: "02",
    title: "AI & Healthcare",
    description:
      "Digital healthcare solutions for patient information, clinical workflows, healthcare administration, and care coordination.",
    href: "/work?category=ai-healthcare",
  },
  {
    number: "03",
    title: "EdTech & Learning",
    description:
      "Learning platforms and educational technology that connect courses, assessments, instructors, and learner experiences.",
    href: "/work?category=education-lms",
  },
  {
    number: "04",
    title: "E-Commerce & Retail",
    description:
      "Digital commerce solutions for online stores, product management, inventory, orders, and customer experiences.",
    href: "/work?category=ecommerce-retail",
  },
  {
    number: "05",
    title: "FinTech & Mobile",
    description:
      "Digital financial experiences for personal finance management, budgeting, savings, and financial insights.",
    href: "/work?category=fintech-mobile",
  },
  {
    number: "06",
    title: "AI & Real Estate",
    description:
      "Intelligent real estate solutions for lead capture, qualification, agent assignment, and pipeline management.",
    href: "/work?category=ai-real-estate",
  },
];

const Solutions = () => (
  <div className="min-h-screen bg-[#050505] font-display text-white">
    <Navbar />

    <main>
      <section
        aria-labelledby="solutions-title"
        className="relative overflow-hidden border-b border-white/10 px-4 pb-20 pt-36 sm:px-6 sm:pb-28 sm:pt-40 lg:px-8"
        style={{
          background:
            "radial-gradient(ellipse 75% 90% at 82% 0%, rgba(125,204,0,0.12) 0%, rgba(17,17,17,0.38) 42%, transparent 76%), #050505",
        }}
      >
        <div className="mx-auto max-w-7xl">
          <div className="max-w-4xl lg:translate-x-[10%]">
            <ServiceBreadcrumb label="Solutions" />
            <EditorialEyebrow immediate className="mb-6">
              Solution Categories
            </EditorialEyebrow>
            <EditorialHeading
              as="h1"
              id="solutions-title"
              immediate
              variant="lines"
              segments={[
                { text: "AI Solutions for" },
                { text: "Every Industry.", accent: true, newLine: true },
              ]}
              className="max-w-[14ch] text-balance text-5xl font-black leading-[0.98] tracking-[-0.055em] sm:text-6xl lg:text-7xl"
              style={{ color: "#FFFFFF" }}
            />
            <EditorialSubtext
              immediate
              delay={0.12}
              className="mt-7 max-w-2xl text-base leading-7 sm:text-lg sm:leading-8"
              style={{ color: "rgba(255,255,255,0.66)" }}
            >
              Explore technology and AI solution categories designed to
              address industry-specific challenges and create meaningful
              business outcomes.
            </EditorialSubtext>

            <div className="mt-9 flex w-full flex-wrap items-center justify-start gap-3 sm:gap-4">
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
                    background: "#B6FF00",
                    color: "#050505",
                    lineHeight: 1,
                  }}
                  aria-label="Let's Talk"
                >
                  <span>Let&apos;s Talk</span>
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
                  to="/work"
                  className="group velnix-focus-ring inline-flex min-h-12 items-center gap-2.5 rounded-[6px] border px-5 py-3.5 font-inter text-[13px] font-semibold text-white transition-colors duration-200 hover:border-[#B6FF00] hover:text-[#B6FF00]"
                  style={{
                    background: "rgba(17, 17, 17, 0.85)",
                    borderColor: "rgba(182, 255, 0, 0.35)",
                    lineHeight: 1,
                  }}
                >
                  <span>Explore Our Work</span>
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-200 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </HoverMotion>
            </div>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="solution-categories-title"
        className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      >
        <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <EditorialEyebrow className="mb-6">
              Explore Our Solutions
            </EditorialEyebrow>
            <EditorialHeading
              as="h2"
              id="solution-categories-title"
              variant="words"
              text="Technology Designed Around Real-World Challenges."
              className="max-w-[15ch] text-3xl font-black leading-tight tracking-[-0.045em] sm:text-4xl"
              style={{ color: "#FFFFFF" }}
            />
            <EditorialSubtext
              className="mt-5 max-w-md text-base leading-7"
              style={{ color: "rgba(255,255,255,0.62)" }}
            >
              Discover our solution categories spanning AI, healthcare, legal
              technology, education, commerce, finance, and real estate.
            </EditorialSubtext>
          </div>

          <nav aria-label="Solution categories">
            <ol className="border-t border-white/15">
              {SOLUTIONS.map((solution) => (
                <li key={solution.number} className="border-b border-white/15">
                  <Link
                    to={solution.href}
                    className="group grid min-h-36 grid-cols-[2.5rem_1fr_2rem] items-center gap-4 py-7 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#B6FF00] sm:min-h-40 sm:grid-cols-[3.5rem_1fr_2.5rem] sm:gap-6 sm:py-8"
                  >
                    <span className="self-start pt-2 text-xs font-semibold tracking-[0.16em] text-[#B6FF00] sm:text-sm">
                      {solution.number}
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xl font-bold tracking-[-0.035em] text-white transition-colors duration-200 group-hover:text-[#B6FF00] sm:text-2xl lg:text-3xl">
                        {solution.title}
                      </span>
                      <span className="mt-3 block max-w-xl text-sm leading-6 text-white/55 sm:text-base sm:leading-7">
                        {solution.description}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="h-5 w-5 text-white/40 transition-all duration-200 group-hover:translate-x-1 group-hover:text-[#B6FF00] sm:h-6 sm:w-6"
                    />
                  </Link>
                </li>
              ))}
            </ol>
          </nav>
        </div>
      </section>

      <CTA
        eyebrow="Have a challenge to solve?"
        title="Let’s Build the Right Solution."
        description="Tell us what your business needs. We’ll help identify the right technology and engineering approach."
        primaryLabel="Let’s Talk"
        primaryHref="/contact"
        secondaryLabel="Explore Our Services"
        secondaryHref="/#services"
        variant="centered"
        background="gradient"
        size="lg"
      />
    </main>

    <Footer />
  </div>
);

export default Solutions;
