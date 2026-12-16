import React, { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { animate, motion, useInView, useMotionValue, useReducedMotion as useFramerReducedMotion, useTransform } from "framer-motion";
import { ArrowRight, Brain, FileText, GitBranch, LineChart, Server, Workflow } from "lucide-react";
import Navbar from "../components/Navbar";
import ServiceBreadcrumb from "@/components/ServiceBreadcrumb";
import Footer from "../components/Footer";
import CTAExamples from "../components/CTAExamples";
import FAQ from "../components/FAQ";
import { IMPACT_STATS } from "../components/OriginStory";
import { useReducedMotion } from "@/hooks/useAnimations";
import EngagementModels from "../components/EngagementModels";
import Testimonials from "../components/Testimonials";
import PortfolioSection from "../components/PortfolioSection";

const C = {
  black: "#050505",
  graphite: "#111111",
  graphiteLight: "#181818",
  white: "#FFFFFF",
  lime: "#B6FF00",
  green: "#7DCC00",
  la: (opacity: number) => `rgba(182, 255, 0, ${opacity})`,
  wa: (opacity: number) => `rgba(255, 255, 255, ${opacity})`,
};

const ease = [0.22, 1, 0.36, 1] as const;

const AnimatedImpactNumber = ({ number }: { number: string }) => {
  const reduceMotion = useFramerReducedMotion();
  const target = Number.parseInt(number, 10);
  const suffix = number.slice(String(target).length);
  const count = useMotionValue(reduceMotion ? target : 0);
  const display = useTransform(count, value => `${Math.round(value)}${suffix}`);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });

  useEffect(() => {
    if (!isInView) return;
    if (reduceMotion) {
      count.set(target);
      return;
    }
    const controls = animate(count, target, { duration: 1.8, ease: "easeOut" });
    return () => controls.stop();
  }, [count, isInView, reduceMotion, target]);

  return <motion.span ref={ref} aria-label={number}>{display}</motion.span>;
};

const automationCapabilities = [
  { id: "workflow", num: "01", title: "Business Process Automation", description: "Automate repeatable business processes across teams and systems, reducing manual handoffs while retaining clear exception and approval paths.", icon: Workflow },
  { id: "agents", num: "02", title: "AI-Powered Workflow Automation", description: "Combine rules and AI to classify requests, prepare actions, and move work through existing tools with review for uncertain cases.", icon: Brain },
  { id: "documents", num: "03", title: "Document Processing Automation", description: "Extract, validate, and route information from invoices, forms, and contracts to reduce manual entry and processing delays.", icon: FileText },
  { id: "crm-sales", num: "04", title: "CRM & Sales Automation", description: "Automate lead capture, record updates, follow-up tasks, and sales handoffs so teams spend less time on repetitive administration.", icon: GitBranch },
  { id: "finance-operations", num: "05", title: "Finance & Operations Automation", description: "Streamline reconciliations, approvals, reporting, and operational updates while preserving audit trails and human control over exceptions.", icon: LineChart },
  { id: "api-integration", num: "06", title: "API & System Integration", description: "Connect business applications through reliable APIs and data flows, reducing duplicate entry and keeping critical records synchronized.", icon: Server }
];


const deliveryStages = [
  { num: "01", title: "Discover", description: "Map the current workflow, handoffs, repetitive work, exceptions, and the outcome that matters." },
  { num: "02", title: "Design", description: "Choose automation rules, AI tasks, system connections, approvals, and safe failure paths." },
  { num: "03", title: "Build & Integrate", description: "Connect business apps and data, then validate the workflow with real-world scenarios." },
  { num: "04", title: "Deploy & Improve", description: "Launch with monitoring, measure time and error reduction, and refine as operations evolve." },
];

const benefits = [
  { num: "01", metric: "Less", metricLabel: "repetitive admin", title: "More Employee Capacity", description: "Automate recurring data entry, follow-ups, routing, and coordination so teams can focus on higher-value work." },
  { num: "02", metric: "Faster", metricLabel: "process completion", title: "Quicker Operations", description: "Move information between people and systems without waiting on manual handoffs and rekeying." },
  { num: "03", metric: "Fewer", metricLabel: "manual errors", title: "Consistent Processing", description: "Validate inputs and apply repeatable steps to reduce avoidable mistakes in routine business processes." },
  { num: "04", metric: "Visible", metricLabel: "workflow status", title: "Clear Ownership", description: "Track progress, exceptions, approvals, and outcomes across automated processes in one traceable flow." },
  { num: "05", metric: "Connected", metricLabel: "business systems", title: "Joined-Up Operations", description: "Coordinate CRM, ERP, email, documents, and reporting tools while preserving the systems teams rely on." },
  { num: "06", metric: "Human-led", metricLabel: "critical decisions", title: "Practical AI Oversight", description: "Route uncertain or sensitive decisions for review, with clear checkpoints before consequential actions." },
];

const faqData = [
  { q: "What is AI automation?", a: "AI automation combines workflow logic, AI capabilities, and software integrations to handle repeatable business processes. It can interpret emails and documents, classify requests, move data between systems, and route exceptions for human review." },
  { q: "What workflows can Velnix automate for a small business?", a: "Common starting points include lead and customer intake, CRM updates, invoice and document handling, email triage, appointment or task routing, spreadsheet consolidation, reporting, and internal approvals. We prioritize workflows based on effort, volume, risk, and measurable value." },
  { q: "Can automation connect our CRM, ERP, email, and spreadsheets?", a: "Yes. We connect the systems your workflow depends on using available APIs and integration methods. We map the data flow, permissions, and error handling so updates are traceable and failures can be reviewed." },
  { q: "Where does AI fit, and when does a person approve the work?", a: "AI is useful for tasks such as extracting information, classifying requests, summarizing context, and preparing a recommended action. Approval gates can be added for uncertain cases, financial actions, customer commitments, or any step your team wants to control." },
  { q: "How do you monitor automation reliability?", a: "We build in run status, error logging, alerts, exception queues, and reviewable activity records. Workflows are tested against routine and edge cases, then monitored after launch so failures are visible and improvements can be made." },
  { q: "How long does AI automation implementation take?", a: "A focused workflow can often be mapped and prototyped within a few weeks. Delivery time depends on system access, data quality, workflow complexity, approval needs, and the number of integrations involved." },
];

const IntelligentAutomation: React.FC = () => {
  const shouldReduce = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    let frame = 0;
    const updateScrollProgress = () => {
      const hero = heroRef.current;
      if (!hero) return;
      const bounds = hero.getBoundingClientRect();
      const traveled = Math.max(0, -bounds.top);
      const range = Math.max(1, bounds.height - window.innerHeight);
      hero.style.setProperty("--hero-scan-progress", `${Math.min(1, traveled / range) * 500}%`);
    };
    const scheduleUpdate = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        updateScrollProgress();
      });
    };
    updateScrollProgress();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  return (
    <div className="min-h-screen flex flex-col antialiased font-sans selection:bg-[#B6FF00] selection:text-black" style={{ background: C.black, color: C.white }}>
      <Navbar isDark={true} />
      <style>{`@keyframes velnix-shimmer { from { transform: translateX(-50%); } to { transform: translateX(50%); } }`}</style>

      <section id="hero" ref={heroRef} className="relative isolate w-full overflow-hidden" style={{ background: C.black }} aria-label="Velnix Intelligent Automation hero section">
        <div className="pointer-events-none absolute inset-0" aria-hidden="true" style={{ background: "radial-gradient(ellipse 52% 74% at 4% 44%, rgba(125,204,0,0.22) 0%, rgba(125,204,0,0.07) 40%, transparent 76%), radial-gradient(ellipse 46% 60% at 94% 84%, rgba(182,255,0,0.12) 0%, rgba(125,204,0,0.035) 42%, transparent 76%)", filter: "blur(10px)" }} />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24 pb-12 sm:pt-28 sm:pb-16 lg:pt-32 lg:pb-20">
          <ServiceBreadcrumb label="Intelligent Automation" />
          <div className="grid grid-cols-1 items-center">
            <div className="w-full flex flex-col items-start text-left">
              <motion.div initial={shouldReduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.6, ease }} className="mb-5 flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.25em]" style={{ color: C.lime }}><span className="h-px w-6" style={{ background: C.lime }} aria-hidden="true" />Intelligent Automation for businesses</motion.div>
              <motion.h1 initial={shouldReduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.65, ease }} className="mb-5 text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-4xl text-balance">Automate Work. <span style={{ color: C.lime }}>Accelerate Growth.</span></motion.h1>
              <motion.p initial={shouldReduce ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.65, ease }} style={{ fontSize: "clamp(0.95rem, 1.4vw, 1.1rem)", color: C.wa(0.72), lineHeight: 1.75, maxWidth: "56ch", marginBottom: "2.5rem", fontWeight: 400 }}>Transform repetitive processes into intelligent, connected business workflows.</motion.p>
              <motion.div initial={shouldReduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.55, ease }} className="flex flex-wrap items-center gap-4 mb-6">
                <Link to="/contact" className="group velnix-focus-ring relative inline-flex min-h-12 items-center gap-3 overflow-hidden rounded-[6px] px-5 py-3.5 font-inter text-[13px] font-semibold transition-all duration-300" style={{ background: C.lime, color: C.black, fontSize: "13px", padding: "0.875rem 1.25rem", textDecoration: "none", border: `1px solid ${C.la(0.5)}`, boxShadow: `0 0 0 0 ${C.la(0)}, 0 8px 28px ${C.la(0.35)}`, lineHeight: 1 }} onMouseEnter={event => { event.currentTarget.style.background = C.green; event.currentTarget.style.boxShadow = `0 0 0 3px ${C.la(0.2)}, 0 12px 36px ${C.la(0.5)}`; }} onMouseLeave={event => { event.currentTarget.style.background = C.lime; event.currentTarget.style.boxShadow = `0 0 0 0 ${C.la(0)}, 0 8px 28px ${C.la(0.35)}`; }}>
                  <span aria-hidden="true" className="absolute inset-0 pointer-events-none" style={{ width: "200%", left: "-50%", background: "linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.28) 50%, transparent 60%)", animation: "velnix-shimmer 2.8s linear infinite", willChange: "transform" }} /><span className="relative z-10">Let's Talk</span><ArrowRight size={16} strokeWidth={2.5} className="relative z-10 group-hover:translate-x-0.5 transition-transform duration-200" />
                </Link>
                <a href="#capabilities" className="group velnix-focus-ring inline-flex min-h-12 items-center gap-2.5 rounded-[6px] border px-5 py-3.5 font-inter text-[13px] font-semibold transition-colors duration-200 hover:border-[#B6FF00] hover:text-[#B6FF00]" style={{ fontSize: "13px", fontWeight: 600, color: C.white, borderColor: C.wa(0.25), background: C.wa(0.04), textDecoration: "none" }} onMouseEnter={event => { event.currentTarget.style.borderColor = C.lime; event.currentTarget.style.color = C.lime; event.currentTarget.style.background = C.la(0.08); }} onMouseLeave={event => { event.currentTarget.style.borderColor = C.wa(0.25); event.currentTarget.style.color = C.white; event.currentTarget.style.background = C.wa(0.04); }}>Explore Our Capabilities<ArrowRight size={15} /></a>
              </motion.div>
              <motion.div initial={shouldReduce ? false : { opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.55, ease }} className="w-full flex items-center gap-6 sm:gap-10 pt-6" style={{ borderTop: `1px solid ${C.wa(0.08)}` }}>
                <div className="flex flex-col items-start"><span style={{ fontSize: "1.75rem", fontWeight: 800, color: C.lime, lineHeight: 1 }}>Less</span><span style={{ fontSize: "0.7rem", color: C.wa(0.55), marginTop: 4, textTransform: "uppercase", fontWeight: 500 }}>Repetitive Admin</span></div><div style={{ width: 1, height: 36, background: C.wa(0.1) }} /><div className="flex flex-col items-start"><span style={{ fontSize: "1.75rem", fontWeight: 800, color: C.lime, lineHeight: 1 }}>Fewer</span><span style={{ fontSize: "0.7rem", color: C.wa(0.55), marginTop: 4, textTransform: "uppercase", fontWeight: 500 }}>Manual Errors</span></div><div style={{ width: 1, height: 36, background: C.wa(0.1) }} /><div className="flex flex-col items-start"><span style={{ fontSize: "1.75rem", fontWeight: 800, color: C.lime, lineHeight: 1 }}>More</span><span style={{ fontSize: "0.7rem", color: C.wa(0.55), marginTop: 4, textTransform: "uppercase", fontWeight: 500 }}>Team Capacity</span></div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      <motion.div initial={shouldReduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.65, delay: 0.15, ease }} className="relative mx-auto w-full border-y border-[#050505]/20 bg-[#B6FF00] px-6 py-10 text-[#050505] sm:px-10 sm:py-12 lg:px-16">
        <div className="relative w-full grid grid-cols-2 gap-y-10 sm:grid-cols-4 sm:gap-y-0 max-w-7xl mx-auto">{IMPACT_STATS.map(({ number, label }, index) => <div key={label} className="relative flex flex-col items-center px-3 text-center sm:px-5">{index > 0 && <div className="absolute left-0 top-1/2 hidden h-9 w-px -translate-y-1/2 bg-[#050505]/20 sm:block" />}<div className="text-3xl font-black leading-none tracking-[-0.04em] text-[#050505] sm:text-4xl"><AnimatedImpactNumber number={number} /></div><p className="mx-auto mt-4 max-w-[15ch] text-xs font-bold uppercase leading-5 tracking-[0.14em] text-[#050505]/65">{label}</p></div>)}</div>
      </motion.div>

      <main className="flex-grow relative z-10 pt-14 pb-0 sm:pt-18">
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

          <section id="capabilities" className="mb-6 sm:mb-12 scroll-mt-28">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-6"><div><div className="mb-5 flex items-center gap-3 text-[0.65rem] font-bold uppercase tracking-[0.25em]" style={{ color: C.lime }}><span className="h-px w-6" style={{ background: C.lime }} aria-hidden="true" />WHAT WE AUTOMATE</div><h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-[-0.04em] leading-tight mb-4">Intelligent Workflows for <span style={{ color: C.lime }}>Everyday Operations.</span></h2><p className="max-w-[62ch] text-sm font-light leading-relaxed text-white/60 sm:text-base">Practical AI automation for business teams: remove manual handoffs, connect core tools, and keep people in control of important decisions.</p></div></div>
            <div className="mx-auto grid w-full max-w-[1360px] grid-cols-1 border-l border-t border-white/10 sm:grid-cols-2 lg:grid-cols-3">{automationCapabilities.map((capability, index) => { const Icon = capability.icon; return <motion.div key={capability.id} initial={shouldReduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.6, delay: index * 0.08, ease }} className="group relative flex min-h-[230px] flex-col border-b border-r border-white/10 bg-[#050505] p-5 transition-colors duration-300 hover:border-[#B6FF00] hover:bg-[#B6FF00] sm:min-h-[250px] sm:p-6"><div className="mb-5 flex items-start justify-between"><div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#B6FF00] text-[#B6FF00] transition-colors group-hover:border-[#050505]/40 group-hover:bg-[#050505] group-hover:text-[#B6FF00]"><Icon className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" /></div><span className="font-mono text-xs font-semibold tracking-[0.16em] text-white/35 transition-colors group-hover:text-[#050505]/60">{capability.num}</span></div><h3 className="mb-2 font-display text-xl font-bold leading-tight text-white transition-colors group-hover:text-[#050505] sm:text-2xl">{capability.title}</h3><p className="text-sm leading-6 text-white/60 transition-colors group-hover:text-[#050505]/80">{capability.description}</p></motion.div>; })}</div>
          </section>
          <section className="mb-8 sm:mb-20"><EngagementModels /></section>

          <section className="relative mb-12 overflow-hidden bg-[#050505] py-12 font-display sm:mb-16 sm:py-16 lg:mb-20 lg:py-20"><div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8"><div className="mb-6 text-left lg:mb-8"><div className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.24em] text-[#B6FF00]"><span className="h-px w-8 bg-[#B6FF00]" aria-hidden="true" />PROCESS</div><h2 className="text-3xl font-black leading-tight tracking-[-0.04em] text-white sm:text-4xl">Our Automation <span className="text-[#B6FF00]">Delivery Steps.</span></h2><p className="mt-4 max-w-xl text-left text-lg leading-8 text-white/65 sm:text-xl">From workflow discovery to monitored operations, each stage targets a practical outcome and a reliable handoff.</p></div><div>{deliveryStages.map((step, index) => <motion.div key={step.num} initial={shouldReduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.08, ease }} className="group border-b border-white/10 py-7 transition-colors duration-300 hover:bg-white/[0.02] sm:py-9"><div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-[3rem_1fr] sm:gap-6 lg:grid-cols-[4rem_minmax(0,1fr)_minmax(0,1.2fr)_2rem] lg:items-center lg:gap-8"><span className="font-mono text-lg font-bold text-[#B6FF00]">{step.num}</span><h3 className="text-xl font-bold text-white transition-colors group-hover:text-[#B6FF00] sm:text-2xl">{step.title}</h3><p className="max-w-2xl text-sm leading-6 text-white/65 sm:text-base lg:text-left">{step.description}</p><div className="hidden items-center justify-end lg:flex"><ArrowRight className="h-5 w-5 text-[#B6FF00] transition-transform duration-300 group-hover:translate-x-1" strokeWidth={1.8} aria-hidden="true" /></div></div></motion.div>)}</div></div></section>
        </div>

        <PortfolioSection />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <section className="mb-8 sm:mb-20"><Testimonials /></section>
          <FAQ items={faqData.map(({ q, a }, index) => ({ id: `intelligent-automation-faq-${index + 1}`, question: q, answer: a }))} />
        </div>
        <CTAExamples className="!pb-8 sm:!pb-10" />
      </main>
      <Footer />
    </div>
  );
};

export default IntelligentAutomation;