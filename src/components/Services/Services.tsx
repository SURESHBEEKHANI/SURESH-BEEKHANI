import React, { useEffect, useState } from 'react';
import {
  Sparkles, Zap, Shield, Target,
  Smartphone, Cloud, Server, Database, Bot, ArrowRight,
  Brain, MessageSquare, Workflow
} from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  EditorialEyebrow,
  EditorialHeading,
  EditorialSubtext,
  MOTION_DISTANCE,
  MOTION_DURATION,
  MOTION_EASING,
  MOTION_SPRING,
  MOTION_STAGGER,
  Reveal,
  StaggerContainer,
  StaggerItem,
} from '@/components/animations';

/* ─────────────────────────────────────────────────────────────
   VELNIX COLOR SYSTEM — LOCKED
───────────────────────────────────────────────────────────── */
const C = {
  BLACK: '#050505',
  LIME: '#B6FF00',
  WHITE: '#FFFFFF',
  GRAPHITE: '#111111',
  DEEP_GREEN: '#7DCC00',
} as const;

/* ─────────────────────────────────────────────────────────────
   DATA — 12 CORE SERVICES WITH CAPABILITIES
───────────────────────────────────────────────────────────── */
interface Capability {
  name: string;
  route?: string;
}

interface CoreService {
  id: string;
  num: string;
  title: string;
  description: string;
  tag: string;
  icon: React.ElementType;
  capabilities: Capability[];
  featured?: boolean;
}

const CORE_SERVICES: CoreService[] = [
  {
    id: 'ai-audit',
    num: '01',
    title: 'AI Audit',
    tag: 'Assessment',
    description: 'Assess, audit, and improve your AI systems for safety and performance. Comprehensive evaluation of AI implementations with actionable recommendations.',
    icon: Shield,
    featured: true,
    capabilities: [
      { name: 'AI System Assessment', route: '/ai-audit' },
      { name: 'Performance Optimization' },
      { name: 'Safety & Compliance' },
      { name: 'Risk Analysis' },
      { name: 'Quality Assurance' },
    ],
  },
  {
    id: 'agentic-ai',
    num: '02',
    title: 'Agentic AI',
    tag: 'Autonomous',
    description: 'Deploy autonomous AI agents that plan, reason, and act. Build intelligent systems that operate independently and make decisions without constant supervision.',
    icon: Bot,
    capabilities: [
      { name: 'Autonomous AI Agents', route: '/agentic-ai' },
      { name: 'Decision Making Systems' },
      { name: 'Multi-Agent Systems' },
      { name: 'Task Automation' },
      { name: 'Intelligent Planning' },
    ],
  },
  {
    id: 'ai-automation',
    num: '03',
    title: 'AI Automation',
    tag: 'Efficiency',
    description: 'Turn repetitive workflows into automated systems. Build intelligent autonomous agents that think, learn, and act independently to drive efficiency and innovation.',
    icon: Zap,
    capabilities: [
      { name: 'Workflow Automation', route: '/ai-automation' },
      { name: 'Process Intelligence' },
      { name: 'Business Process Automation' },
      { name: 'AI-Powered Operations' },
      { name: 'System Integrations' },
    ],
  },
  {
    id: 'ai-development',
    num: '04',
    title: 'AI Development',
    tag: 'Core AI',
    description: 'Build intelligent software around your business. Leverage cutting-edge AI technologies to create tailored solutions that transform operations and drive measurable growth.',
    icon: Sparkles,
    capabilities: [
      { name: 'Generative AI', route: '/ai-development' },
      { name: 'LLM Applications' },
      { name: 'AI Integrations' },
      { name: 'RAG Systems' },
      { name: 'AI APIs' },
    ],
  },
  {
    id: 'conversational-ai',
    num: '05',
    title: 'Conversational AI',
    tag: 'Communication',
    description: 'Create AI systems that communicate with customers and teams. Transform interactions with intelligent systems that understand, learn, and respond naturally.',
    icon: MessageSquare,
    capabilities: [
      { name: 'AI Chatbots', route: '/ai-chatbot-development' },
      { name: 'AI Assistants' },
      { name: 'Voice AI' },
      { name: 'Customer Support AI' },
      { name: 'WhatsApp / Web AI' },
    ],
  },
  {
    id: 'ai-native-mvp',
    num: '06',
    title: 'AI-Native MVP Development',
    tag: 'AI Product Engineering',
    description: 'Turn a validated product opportunity into a focused AI-native MVP, built to test with real users and evolve from evidence.',
    icon: Brain,
    capabilities: [
      { name: 'Product Discovery', route: '/ai-native-mvp' },
      { name: 'AI Product Prototyping', route: '/ai-native-mvp' },
      { name: 'AI-Native Architecture', route: '/ai-native-mvp' },
      { name: 'MVP Engineering', route: '/ai-native-mvp' },
      { name: 'Launch & Iteration', route: '/ai-native-mvp' },
    ],
  },
  {
    id: 'data-science-intelligence',
    num: '07',
    title: 'Data Science & Intelligence',
    tag: 'Analytics & Intelligence',
    description: 'Connect business data to clear insights with data engineering, analytics, predictive modeling, and AI-powered intelligence.',
    icon: Database,
    capabilities: [
      { name: 'Data Engineering', route: '/data-science-intelligence' },
      { name: 'Predictive Analytics', route: '/data-science-intelligence' },
      { name: 'Business Intelligence', route: '/data-science-intelligence' },
      { name: 'Document & Text Intelligence', route: '/data-science-intelligence' },
      { name: 'Computer Vision', route: '/data-science-intelligence' },
    ],
  },
  {
    id: 'custom-software',
    num: '08',
    title: 'Custom Software',
    tag: 'Development',
    description: 'Build the software infrastructure your business needs. Engineer precision-crafted, scalable software solutions built from the ground up to solve your unique business challenges.',
    icon: Server,
    capabilities: [
      { name: 'Web Applications', route: '/web-development' },
      { name: 'Mobile Applications', route: '/app-development' },
      { name: 'Custom Software', route: '/custom-software-development' },
      { name: 'APIs & Backend Systems' },
      { name: 'System Integration' },
    ],
  },
  {
    id: 'cloud-infrastructure',
    num: '09',
    title: 'Cloud Infrastructure',
    tag: 'Infrastructure',
    description: 'Design, modernize, and operate cloud environments with repeatable infrastructure, secure delivery workflows, and clear operational visibility.',
    icon: Cloud,
    capabilities: [
      { name: 'Cloud Infrastructure Engineering', route: '/cloud-infrastructure' },
      { name: 'CI/CD Pipelines' },
      { name: 'Infrastructure as Code' },
      { name: 'Cloud Migration' },
      { name: 'Container Orchestration' },
    ],
  },
  {
    id: 'web-mobile-development',
    num: '10',
    title: 'Web & Mobile Development',
    tag: 'Digital Platforms',
    description: 'Build fast, scalable web and mobile applications. Create responsive, user-friendly applications that deliver exceptional experiences across all devices.',
    icon: Smartphone,
    capabilities: [
      { name: 'Web Development', route: '/web-development' },
      { name: 'Mobile Apps', route: '/app-development' },
      { name: 'Progressive Web Apps' },
      { name: 'E-commerce Platforms' },
      { name: 'API Development' },
    ],
  },
  {
    id: 'ui-ux-design',
    num: '11',
    title: 'UI/UX & Product Design',
    tag: 'Design',
    description: 'Design intuitive interfaces and seamless user experiences. Create beautiful, functional designs that engage users and drive business results.',
    icon: Target,
    capabilities: [
      { name: 'UI/UX Design', route: '/ui-ux-design' },
      { name: 'Product Design' },
      { name: 'User Research' },
      { name: 'Prototyping' },
      { name: 'Design Systems' },
    ],
  },
  {
    id: 'software-modernization',
    num: '12',
    title: 'Software Modernization',
    tag: 'Transformation',
    description: 'Refactor legacy systems into scalable cloud-native microservices. Transform outdated systems into modern, efficient, and maintainable solutions.',
    icon: Workflow,
    capabilities: [
      { name: 'Legacy System Migration', route: '/software-modernization' },
      { name: 'Cloud Migration' },
      { name: 'Microservices Architecture' },
      { name: 'Performance Optimization' },
      { name: 'Code Refactoring' },
    ],
  },
];

/* ─────────────────────────────────────────────────────────────
   SERVICE CARD — Dark Graphite Editorial Card Motion
───────────────────────────────────────────────────────────── */
const ServiceCard: React.FC<{
  service: CoreService;
  index: number;
  isExpandedCard: boolean;
  canHover: boolean;
}> = ({ service, index, isExpandedCard, canHover }) => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const isActive = (canHover && isHovered) || isFocused;
  const primaryRoute = service.capabilities.find((cap) => cap.route)?.route ?? '/contact';
  const ServiceIcon = service.icon;
  const previewCapabilities = service.capabilities.slice(0, 3);

  const cardInner = (
    <motion.div
      className="relative h-full"
      animate={
        prefersReducedMotion
          ? undefined
          : isActive
            ? { y: -4, scale: 1.01 }
            : { y: 0, scale: 1 }
      }
      whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
      transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }}
      onHoverStart={() => {
        if (canHover) setIsHovered(true);
      }}
      onHoverEnd={() => setIsHovered(false)}
    >
      <Link
        to={primaryRoute}
        aria-label={`${service.title} — ${service.tag}`}
        onFocus={() => setIsFocused(true)}
        onBlur={() => setIsFocused(false)}
        className="group relative flex h-full flex-col overflow-hidden rounded-xl border p-6 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505] sm:p-7"
        style={{
          backgroundColor: isActive ? '#151515' : C.GRAPHITE,
          borderColor: isActive ? 'rgba(182, 255, 0, 0.45)' : 'rgba(255, 255, 255, 0.09)',
        }}
      >
        {/* Subtle controlled ambient surface wash */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          initial={false}
          animate={{ opacity: isActive ? 1 : 0 }}
          transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }}
          style={{
            background:
              'radial-gradient(120% 90% at 0% 0%, rgba(182, 255, 0, 0.065) 0%, rgba(182, 255, 0, 0.015) 45%, transparent 72%)',
          }}
        />

        {/* Animated lime top hairline border */}
        <motion.span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left"
          initial={false}
          animate={{
            scaleX: isActive ? 1 : 0,
            opacity: isActive ? 1 : 0,
          }}
          transition={
            prefersReducedMotion
              ? { duration: 0.01 }
              : { duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }
          }
          style={{ backgroundColor: C.LIME }}
        />

        {/* Card Top Row: Number + Animated Icon */}
        <div className="relative z-10 mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <span
              className="font-mono text-xs font-semibold tracking-[0.16em] transition-colors duration-200"
              style={{ color: isActive ? C.LIME : 'rgba(255, 255, 255, 0.42)' }}
            >
              {service.num}
            </span>
            <span
              className="text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-200"
              style={{ color: isActive ? 'rgba(182, 255, 0, 0.9)' : 'rgba(255, 255, 255, 0.48)' }}
            >
              {service.tag}
            </span>
          </div>

          <motion.div
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : isActive
                  ? { y: -2, scale: 1.06 }
                  : { y: 0, scale: 1 }
            }
            transition={MOTION_SPRING.snappy}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border transition-colors duration-200"
            style={{
              backgroundColor: isActive ? 'rgba(182, 255, 0, 0.12)' : '#0A0A0A',
              borderColor: isActive ? 'rgba(182, 255, 0, 0.45)' : 'rgba(255, 255, 255, 0.1)',
              color: isActive ? C.LIME : 'rgba(255, 255, 255, 0.78)',
            }}
          >
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : isActive
                    ? { rotate: -6 }
                    : { rotate: 0 }
              }
              transition={MOTION_SPRING.snappy}
              className="inline-flex items-center justify-center"
            >
              <ServiceIcon size={18} strokeWidth={1.8} />
            </motion.span>
          </motion.div>
        </div>

        {/* Title & Description */}
        <div className="relative z-10 flex-1">
          <h3
            className="mb-3 text-xl font-black leading-snug tracking-[-0.03em] transition-colors duration-200 sm:text-[22px]"
            style={{ color: isActive ? C.LIME : C.WHITE }}
          >
            {service.title}
          </h3>

          <p
            className="text-sm leading-relaxed transition-colors duration-200"
            style={{ color: isActive ? 'rgba(255, 255, 255, 0.78)' : 'rgba(255, 255, 255, 0.58)' }}
          >
            {service.description}
          </p>

          {/* Subtle Capability Tags Reveal */}
          <div className="mt-5 flex flex-wrap gap-1.5">
            {previewCapabilities.map((cap) => (
              <span
                key={cap.name}
                className="rounded border px-2.5 py-1 text-[11px] font-medium transition-colors duration-200"
                style={{
                  borderColor: isActive ? 'rgba(182, 255, 0, 0.24)' : 'rgba(255, 255, 255, 0.08)',
                  backgroundColor: isActive ? 'rgba(182, 255, 0, 0.06)' : 'rgba(255, 255, 255, 0.025)',
                  color: isActive ? 'rgba(255, 255, 255, 0.9)' : 'rgba(255, 255, 255, 0.58)',
                }}
              >
                {cap.name}
              </span>
            ))}
          </div>
        </div>

        {/* Footer Action Row — Aligned across cards */}
        <div
          className="relative z-10 mt-6 flex items-center justify-between border-t pt-4 transition-colors duration-200"
          style={{
            borderColor: isActive ? 'rgba(182, 255, 0, 0.22)' : 'rgba(255, 255, 255, 0.08)',
          }}
        >
          <motion.span
            initial={false}
            animate={
              prefersReducedMotion
                ? undefined
                : canHover
                  ? { opacity: isActive ? 1 : 0.7, x: isActive ? 2 : 0 }
                  : { opacity: 0.9, x: 0 }
            }
            transition={{ duration: MOTION_DURATION.fast, ease: MOTION_EASING.out }}
            className="text-xs font-bold uppercase tracking-[0.16em] transition-colors duration-200"
            style={{ color: isActive ? C.LIME : 'rgba(255, 255, 255, 0.65)' }}
          >
            Explore Service
          </motion.span>

          <motion.span
            aria-hidden="true"
            animate={
              prefersReducedMotion
                ? undefined
                : isActive
                  ? { scale: 1.05 }
                  : { scale: 1 }
            }
            transition={MOTION_SPRING.snappy}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors duration-200"
            style={{
              backgroundColor: isActive ? C.LIME : 'rgba(255, 255, 255, 0.04)',
              borderColor: isActive ? C.LIME : 'rgba(255, 255, 255, 0.14)',
              color: isActive ? C.BLACK : C.LIME,
            }}
          >
            <motion.span
              animate={
                prefersReducedMotion
                  ? undefined
                  : isActive
                    ? { x: 2 }
                    : { x: 0 }
              }
              transition={MOTION_SPRING.snappy}
              className="inline-flex items-center justify-center"
            >
              <ArrowRight size={15} strokeWidth={2.2} />
            </motion.span>
          </motion.span>
        </div>
      </Link>
    </motion.div>
  );

  if (isExpandedCard) {
    return (
      <Reveal
        as="article"
        immediate
        direction="up"
        distance={MOTION_DISTANCE.sm}
        delay={Math.max(0, index - 6) * MOTION_STAGGER.tight}
        className="h-full"
      >
        {cardInner}
      </Reveal>
    );
  }

  return (
    <StaggerItem
      as="article"
      direction="up"
      distance={MOTION_DISTANCE.sm}
      className="h-full"
    >
      {cardInner}
    </StaggerItem>
  );
};

/* ─────────────────────────────────────────────────────────────
   MAIN SERVICES COMPONENT
───────────────────────────────────────────────────────────── */
const Services = () => {
  const [showAll, setShowAll] = useState(false);
  const [canHover, setCanHover] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setCanHover(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const displayedServices = showAll ? CORE_SERVICES : CORE_SERVICES.slice(0, 6);
  const hasMore = CORE_SERVICES.length > 6;

  return (
    <section
      id="services"
      className="relative overflow-hidden py-16 font-display scroll-mt-20 sm:py-20 lg:py-24"
      style={{ background: C.BLACK }}
      aria-label="Services We Offer"
    >
      {/* Background textures */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 74% at 4% 44%, rgba(125,204,0,0.16) 0%, rgba(125,204,0,0.05) 40%, transparent 76%), radial-gradient(ellipse 46% 60% at 94% 84%, rgba(182,255,0,0.08) 0%, rgba(125,204,0,0.025) 42%, transparent 76%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 grid gap-x-8 gap-y-2 pb-0 sm:mb-12 sm:gap-y-3 lg:mb-14 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-x-16 lg:gap-y-3">
          <EditorialEyebrow className="mb-5 lg:col-span-2">
            Our Services
          </EditorialEyebrow>

          <EditorialHeading
            as="h2"
            variant="chars"
            text="Services"
            accentText="We Offer."
            className="max-w-[18ch] text-3xl font-black leading-tight tracking-[-0.04em] sm:text-4xl"
            style={{ color: C.WHITE }}
          />

          <div className="lg:col-start-1">
            <EditorialSubtext
              className="max-w-xl text-left text-lg leading-8 sm:text-xl"
              style={{ color: 'rgba(255, 255, 255, 0.64)' }}
            >
              From intelligence to automation. Systems that scale.
            </EditorialSubtext>
          </div>
        </div>

        {/* Aligned Dark Graphite Service Cards Grid */}
        <StaggerContainer
          staggerDelay={MOTION_STAGGER.tight}
          delayChildren={0.06}
          className="grid grid-cols-1 items-stretch gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence initial={false}>
            {displayedServices.map((service, index) => (
              <ServiceCard
                key={service.id}
                service={service}
                index={index}
                isExpandedCard={index >= 6}
                canHover={canHover}
              />
            ))}
          </AnimatePresence>
        </StaggerContainer>

        {/* See More Button */}
        {hasMore && (
          <Reveal direction="up" distance={MOTION_DISTANCE.sm} delay={0.1} className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="group inline-flex items-center gap-2.5 rounded-full border-2 px-7 py-3.5 text-sm font-extrabold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              style={{
                borderColor: showAll ? 'rgba(255,255,255,0.2)' : C.LIME,
                background: showAll ? C.BLACK : C.LIME,
                color: showAll ? C.WHITE : C.BLACK,
              }}
              onMouseEnter={(e) => {
                if (showAll) {
                  e.currentTarget.style.borderColor = C.LIME;
                  e.currentTarget.style.color = C.LIME;
                }
              }}
              onMouseLeave={(e) => {
                if (showAll) {
                  e.currentTarget.style.borderColor = 'rgba(255,255,255,0.2)';
                  e.currentTarget.style.color = C.WHITE;
                }
              }}
            >
              {showAll ? 'Show Less' : 'See More Services'}
              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
                style={{ transform: showAll ? 'rotate(180deg)' : 'rotate(0deg)' }}
              />
            </button>
          </Reveal>
        )}
      </div>
    </section>
  );
};

export default Services;