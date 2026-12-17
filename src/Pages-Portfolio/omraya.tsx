import CaseStudyPage from "./CaseStudyPage";

const OmrayaAIRealEstateCRM = () => (
  <CaseStudyPage
    referenceStyle
    heroTitle="OMRAYA"
    cta={{
      title: "Build a more intelligent real estate sales system.",
      description:
        "We help brokerages and property platforms unify buyer inquiries, AI qualification, lead assignment, follow-ups, reporting, and agency operations.",
      primaryLabel: "Start a similar project",
      secondaryLabel: "See Work",
    }}
    project={{
      title: "OMRAYA",
      image: "/image/Portfolio/Omraya AI Real Estate Leads.avif",
      category: "AI & Real Estate",
      industry: "Real Estate CRM & Lead Intelligence",
      demoUrl: "https://omraya-ai.vercel.app/",
      caseStudyUrl: "https://tinyurl.com/85u7zxvw",
      solutionStatus: "AI-enabled real estate CRM",
      introduction: [
        "OMRAYA is an AI-enabled real estate CRM and lead-intelligence platform developed for Dubai brokerages and platform operators. It centralizes buyer inquiries, lead qualification, agent assignment, follow-up management, reporting, agency administration, and platform-wide operations.",
        "The platform combines Gemini-powered buyer qualification with a structured five-dimension lead-scoring model. It serves agency administrators, sales managers, real estate agents, platform administrators, and prospective property buyers across web, WhatsApp, Property Finder, and Bayut inquiries.",
      ],
      groupOverviewSections: true,
      introductionHeading: "1. Project Overview",
      problem: "",
      challengesHeading: "2. Challenges",
      problemAreas: [
        {
          title: "Slow Lead Response",
          description:
            "High-volume inquiries can remain unreviewed during busy periods or outside office hours.",
        },
        {
          title: "Inconsistent Qualification",
          description:
            "Sales teams may assess buyer readiness differently without a standardized qualification process.",
        },
        {
          title: "Fragmented Lead Data",
          description:
            "Requirements, budgets, timelines, property preferences, and interaction history can be spread across channels.",
        },
        {
          title: "Inefficient Assignment",
          description:
            "Leads may be assigned only by availability instead of location expertise, workload, or specialization.",
        },
        {
          title: "Weak Follow-Up Discipline",
          description:
            "Viewings, calls, emails, and WhatsApp activities can be missed or recorded inconsistently.",
        },
        {
          title: "Limited Pipeline Visibility",
          description:
            "Managers lack real-time insight into lead quality, conversion performance, agent capacity, or stalled opportunities.",
        },
        {
          title: "Multi-Agency Operations",
          description:
            "Platform operators need tenant, user, integration, usage, support, security, and system-health governance.",
        },
        {
          title: "AI Accountability",
          description:
            "AI interactions must produce structured, reviewable information while allowing sales teams to verify or override conclusions.",
        },
      ],
      solution: "",
      hideSolution: true,
      hideOutcome: false,
      outcome: "",
      outcomeHeading: "5. Project Outcomes",
      outcomeItems: [
        {
          title: "Public and Product Journeys",
          description:
            "Provides a public landing page and demo experience, plus login, agency registration, and password recovery workflows.",
        },
        {
          title: "Connected Agency Workspaces",
          description:
            "Delivers role-based agency and platform administration workspaces for sales, management, and operations.",
        },
        {
          title: "Complete Lead Lifecycle",
          description:
            "Tracks leads from inquiry through notes, follow-ups, viewings, stages, and won or lost outcomes.",
        },
        {
          title: "Structured AI Qualification",
          description:
            "Extracts buyer intent and requirements, calculates a five-dimension score, and applies configurable qualification thresholds.",
        },
        {
          title: "Balanced Lead Assignment",
          description:
            "Supports manual and automated assignments based on capacity, location expertise, specialization, or round-robin rules.",
        },
        {
          title: "Operational and Commercial Reporting",
          description:
            "Provides agency reports, platform analytics, AI usage monitoring, pipeline visibility, and conversion insight.",
        },
        {
          title: "Governance and Security Controls",
          description:
            "Includes role-based access, audit logging, system health monitoring, support tickets, alerts, MFA, IP controls, and configurable security settings.",
        },
      ],
      metrics: [],
      tags: ["AWS", "OpenAI", "PostgreSQL", "Python FastAPI"],
      useCasesHeading: "3. Use Cases",
      useCases: [
        {
          title: "Buyer and Lead Qualification",
          description:
            "Capture intent, property type, Dubai location, budget, bedrooms, timeline, and payment preference through an AI conversation.",
        },
        {
          title: "Priority Lead Routing",
          description:
            "Calculate structured qualification scores and hand high-potential leads to an appropriate sales representative.",
        },
        {
          title: "Agency Sales Operations",
          description:
            "View priority queues and move leads across stages from inquiry to won, lost, or archived.",
        },
        {
          title: "Notes and Activity History",
          description:
            "Record calls, emails, viewings, WhatsApp interactions, and context in a chronological lead timeline.",
        },
        {
          title: "Agent Capacity Management",
          description:
            "Monitor availability and workload to keep assignments balanced across the sales team.",
        },
        {
          title: "Agency Configuration",
          description:
            "Configure chatbot behavior, languages, consent, qualification thresholds, assignment rules, integrations, and notifications.",
        },
        {
          title: "Platform Tenant Administration",
          description:
            "Provision agencies and platform users, monitor plans and usage, and govern integrations and settings.",
        },
        {
          title: "Operational Governance",
          description:
            "Review system health, audit logs, support tickets, alerts, and responsible-AI controls.",
        },
      ],
      strategicImpactHeading: "4. Strategic Impact",
      strategicImpact: [
        {
          title: "Faster Buyer Response",
          description:
            "Automated engagement captures buyer requirements immediately and keeps high-value inquiries moving.",
        },
        {
          title: "Higher Lead Quality",
          description:
            "Standardized five-dimension scoring helps sales teams prioritize serious, well-matched prospects.",
        },
        {
          title: "Better Agent Productivity",
          description:
            "Rule-based, capacity-aware assignment reduces administrative work and overload.",
        },
        {
          title: "Consistent Customer Experience",
          description:
            "Structured conversations and scheduled follow-ups create predictable engagement across channels.",
        },
        {
          title: "Data-Driven Management",
          description:
            "Dashboards reveal pipeline health, conversion rates, response trends, and operational bottlenecks.",
        },
        {
          title: "Scalable Brokerage Operations",
          description:
            "Shared workflows support multiple agencies, teams, agents, channels, and platform roles.",
        },
      ],
      keyFeaturesHeading: "6. Key Features",
      keyFeatures: [
        {
          title: "Multi-Stage Lead Pipeline",
          description:
            "Manage leads through configurable stages, priority queues, and won, lost, or archived outcomes.",
        },
        {
          title: "AI Buyer Qualification",
          description:
            "Use Gemini to qualify buyers and extract structured requirements from natural conversation.",
        },
        {
          title: "Five-Dimension Lead Scoring",
          description:
            "Evaluate budget, timeline, intent, readiness, and profile through configurable weighting.",
        },
        {
          title: "Manual and Automated Assignment",
          description:
            "Balance location expertise, specialization, workload, availability, and round-robin rules.",
        },
        {
          title: "Lead Notes and Activity Timeline",
          description:
            "Maintain a complete chronological record of conversations, actions, outcomes, and notes.",
        },
        {
          title: "Follow-Up Calendar",
          description:
            "Schedule calls, viewings, WhatsApp messages, and emails with overdue tracking.",
        },
        {
          title: "Agency Reports and Analytics",
          description:
            "Monitor pipeline health, conversion, agent performance, and operational response trends.",
        },
        {
          title: "Platform Administration",
          description:
            "Manage agencies, platform users, subscriptions, integrations, support, alerts, and system health.",
        },
        {
          title: "Security and Audit Controls",
          description:
            "Support role-based access, session controls, MFA, IP allowlists, audit retention, and responsible-AI overrides.",
        },
      ],
    }}
  />
);

export default OmrayaAIRealEstateCRM;
