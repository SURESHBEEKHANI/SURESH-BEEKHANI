import React, { useState } from 'react';
import {
  Sparkles, Zap, Shield, Target,
  Smartphone, Cloud, Server, Database, Bot, ArrowRight,
  Brain, MessageSquare, Workflow
} from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { Link } from 'react-router-dom';
import {
  EditorialEyebrow,
  EditorialHeading,
  EditorialSubtext,
  MOTION_EASING,
  supportsScrollObserver,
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
   SERVICE ROW - Direct Navigation (No Expansion)
───────────────────────────────────────────────────────────── */
const ServiceRow: React.FC<{
  service: CoreService;
  index: number;
  shouldDisableMotion: boolean;
}> = ({ service, index, shouldDisableMotion }) => {
  const targetRoute = service.capabilities.find((cap) => cap.route)?.route ?? '/contact';
  const isExpandedRow = index >= 5;
  const rowDelay = shouldDisableMotion
    ? 0
    : isExpandedRow
      ? Math.max(0, index - 5) * 0.045
      : 0.1 + index * 0.045;

  const rowTriggerProps = shouldDisableMotion
    ? {}
    : isExpandedRow
      ? { initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 'some' as const },
        };

  const textTriggerProps = (offset: number, yFrom: number | string) =>
    shouldDisableMotion
      ? {}
      : isExpandedRow
        ? {
            initial: { opacity: 0, y: yFrom },
            animate: { opacity: 1, y: typeof yFrom === 'string' ? '0%' : 0 },
            transition: {
              duration: 0.46,
              delay: rowDelay + offset,
              ease: MOTION_EASING.out,
            },
          }
        : {
            initial: { opacity: 0, y: yFrom },
            whileInView: { opacity: 1, y: typeof yFrom === 'string' ? '0%' : 0 },
            viewport: { once: true, amount: 'some' as const },
            transition: {
              duration: 0.46,
              delay: rowDelay + offset,
              ease: MOTION_EASING.out,
            },
          };

  return (
    <motion.article
      {...rowTriggerProps}
      transition={{
        duration: shouldDisableMotion ? 0.01 : 0.45,
        delay: rowDelay,
        ease: MOTION_EASING.out,
      }}
      className="group w-full border-t last:border-b transition-all duration-300 hover:border-[#B6FF00]/40 hover:bg-[#B6FF00]/5"
      style={{
        borderColor: 'rgba(255, 255, 255, 0.14)',
      }}
    >
      <Link
        to={targetRoute}
        className="flex w-full items-center gap-4 px-4 py-6 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#B6FF00] sm:gap-8 sm:px-6 sm:py-8 lg:gap-12 lg:px-[max(2.5rem,calc((100vw-1320px)/2+2.5rem))] lg:py-9"
      >
        <motion.span
          {...textTriggerProps(0.03, 8)}
          className="w-8 shrink-0 font-mono text-xs tracking-[0.12em] transition-colors duration-300 group-hover:text-[#B6FF00] group-focus-visible:text-[#B6FF00] sm:w-10 sm:text-xs"
          style={{ color: 'rgba(255,255,255,0.38)' }}
        >
          {service.num}
        </motion.span>
        <span className="min-w-0 flex-1">
          <span className="mb-1 block overflow-hidden">
            <motion.span
              {...textTriggerProps(0.05, '100%')}
              className="block text-[10px] font-bold uppercase tracking-[0.24em] transition-colors duration-300 group-hover:text-[#B6FF00] group-focus-visible:text-[#B6FF00]"
              style={{ color: 'rgba(255,255,255,0.38)' }}
            >
              {service.tag}
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-[0.06em] -mb-[0.06em]">
            <motion.span
              {...textTriggerProps(0.09, '100%')}
              className="block text-lg font-black leading-tight tracking-[-0.04em] text-white transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#B6FF00] group-focus-visible:translate-x-1 group-focus-visible:text-[#B6FF00] sm:text-xl lg:text-2xl will-change-transform"
            >
              {service.title}
            </motion.span>
          </span>
        </span>
        <span className="hidden md:block min-w-0 flex-1 max-w-md">
          <motion.p
            {...textTriggerProps(0.13, 10)}
            className="text-sm leading-relaxed transition-colors duration-300 group-hover:text-white/85"
            style={{ color: 'rgba(255,255,255,0.65)' }}
          >
            {service.description}
          </motion.p>
        </span>
        <span
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full transition-all duration-300 group-hover:bg-[#B6FF00] group-hover:text-[#050505] group-focus-visible:bg-[#B6FF00] group-focus-visible:text-[#050505] sm:h-10 sm:w-10"
          style={{ borderColor: C.DEEP_GREEN, background: C.DEEP_GREEN, color: C.BLACK }}
        >
          <ArrowRight
            size={16}
            className="transition-transform duration-300 group-hover:translate-x-0.5 group-focus-visible:translate-x-0.5"
          />
        </span>
      </Link>
    </motion.article>
  );
};

/* ─────────────────────────────────────────────────────────────
   MAIN SERVICES COMPONENT
───────────────────────────────────────────────────────────── */
const Services = () => {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const shouldDisableMotion = prefersReducedMotion || !supportsScrollObserver();
  const [showAll, setShowAll] = useState(false);

  const displayedServices = showAll ? CORE_SERVICES : CORE_SERVICES.slice(0, 5);
  const hasMore = CORE_SERVICES.length > 5;

  return (
    <section
      id="services"
      className="relative overflow-hidden pb-8 pt-12 font-display scroll-mt-20 md:pb-10 md:pt-16 lg:pb-12 lg:pt-20"
      style={{ background: C.BLACK }}
      aria-label="Services We Offer"
    >
      {/* Background textures */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 52% 74% at 4% 44%, rgba(125,204,0,0.22) 0%, rgba(125,204,0,0.07) 40%, transparent 76%), radial-gradient(ellipse 46% 60% at 94% 84%, rgba(182,255,0,0.12) 0%, rgba(125,204,0,0.035) 42%, transparent 76%)',
          filter: 'blur(10px)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
        {/* Section Header */}
        <div className="mb-4 grid gap-x-8 gap-y-2 pb-0 sm:mb-6 sm:gap-y-3 sm:pb-0 lg:mb-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end lg:gap-x-16 lg:gap-y-3 lg:pb-0">
          <EditorialEyebrow className="mb-7 lg:col-span-2">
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
              delay={0.18}
              className="max-w-xl text-left text-lg leading-8 sm:text-xl"
              style={{ color: 'rgba(255, 255, 255, 0.64)' }}
            >
              {shouldDisableMotion ? (
                'From intelligence to automation. Systems that scale.'
              ) : (
                <>
                  <span className="inline-block overflow-hidden align-bottom">
                    <motion.span
                      className="inline-block will-change-transform"
                      initial={{ opacity: 0, y: '100%' }}
                      whileInView={{ opacity: 1, y: '0%' }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        delay: 0.16,
                        duration: 0.48,
                        ease: MOTION_EASING.out,
                      }}
                    >
                      From intelligence to automation.
                    </motion.span>
                  </span>{' '}
                  <span className="inline-block overflow-hidden align-bottom">
                    <motion.span
                      className="inline-block will-change-transform"
                      initial={{ opacity: 0, y: '100%' }}
                      whileInView={{ opacity: 1, y: '0%' }}
                      viewport={{ once: true, amount: 'some' }}
                      transition={{
                        delay: 0.25,
                        duration: 0.48,
                        ease: MOTION_EASING.out,
                      }}
                    >
                      Systems that scale.
                    </motion.span>
                  </span>
                </>
              )}
            </EditorialSubtext>
          </div>
        </div>

        <div id="services-rows" className="relative left-1/2 w-screen -translate-x-1/2">
          <AnimatePresence initial={false}>
            {displayedServices.map((service, index) => (
              <ServiceRow
                key={service.id}
                service={service}
                index={index}
                shouldDisableMotion={shouldDisableMotion}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* See More Button */}
        {hasMore && (
          <div className="mt-8 flex justify-center">
            <button
              type="button"
              aria-expanded={showAll}
              aria-controls="services-rows"
              onClick={() => setShowAll((prev) => !prev)}
              className="group inline-flex items-center gap-2.5 rounded-full border-2 px-7 py-3.5 text-sm font-extrabold transition-all duration-300 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B6FF00] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050505]"
              style={{
                borderColor: showAll ? 'rgba(255,255,255,0.2)' : C.LIME,
                background: showAll ? C.BLACK : C.LIME,
                color: showAll ? C.WHITE : C.BLACK,
                boxShadow: showAll ? 'none' : '0 0 30px rgba(182,255,0,0.25)',
              }}
              onMouseEnter={(e) => {
                if (!showAll) {
                  e.currentTarget.style.boxShadow = '0 0 45px rgba(182,255,0,0.45)';
                } else {
                  e.currentTarget.style.borderColor = C.LIME;
                  e.currentTarget.style.color = C.LIME;
                }
              }}
              onMouseLeave={(e) => {
                if (!showAll) {
                  e.currentTarget.style.boxShadow = '0 0 30px rgba(182,255,0,0.25)';
                } else {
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
          </div>
        )}
      </div>
    </section>
  );
};

export default Services;