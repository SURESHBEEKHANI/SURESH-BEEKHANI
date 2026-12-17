import CaseStudyPage from "./CaseStudyPage";

const JurivexAILegalPlatform = () => (
  <CaseStudyPage
    referenceStyle
    heroTitle="JURIVEX"
    cta={{
      title: "Build a more intelligent legal workflow.",
      description:
        "We help legal teams bring research, documents, case activity, and client communication into one clear, secure digital workspace.",
      primaryLabel: "Start a similar project",
      secondaryLabel: "See Work",
    }}
    project={{
      title: "JURIVEX",
      image: "/image/Portfolio/Jurivex AI.avif",
      category: "AI & LegalTech",
      industry: "Legal Technology",
      demoUrl: "https://jurivex.vercel.app/",
      caseStudyUrl: "https://h1.nu/1J9aw",
      solutionStatus: "AI-assisted legal workspace",
      introduction: [
        "Jurivex AI is an AI-powered legal document analysis and contract intelligence platform developed by Velnix Solutions.",
        "It helps legal and compliance teams review contracts, extract key clauses, identify risks, track obligations, compare document versions, and access evidence-backed insights through an AI assistant.",
      ],
      groupOverviewSections: true,
      introductionHeading: "1. Project Overview",
      problem: "",
      challengesHeading: "2. Challenges",
      problemAreas: [
        {
          title: "Time-Consuming Manual Reviews",
          description: "Contract reviews require significant manual effort and repeated document examination.",
        },
        {
          title: "Critical Clause Visibility",
          description: "Legal and compliance teams can struggle to consistently identify critical clauses and obligations.",
        },
        {
          title: "Inconsistent Risk Detection",
          description: "Risk identification and reporting can vary across reviewers and document sets.",
        },
        {
          title: "Limited Traceability",
          description: "AI findings may lack clear links between conclusions and source document evidence.",
        },
        {
          title: "Complex Version Comparisons",
          description: "Comparing document versions manually makes changes and inconsistencies difficult to track.",
        },
        {
          title: "Disconnected Document Workflows",
          description: "Legal document review, collaboration, compliance tracking, and reporting are often handled separately.",
        },
      ],
      solution: "",
      hideSolution: true,
      hideOutcome: false,
      outcome: "",
      outcomeHeading: "5. Project Outcomes",
      outcomeItems: [
        {
          title: "Centralized Legal Document Management",
          description: "Brings contract information, documents, and review activity into a shared workspace.",
        },
        {
          title: "Automated Contract Analysis",
          description: "Provides structured summaries, extracted clauses, risks, obligations, and insights.",
        },
        {
          title: "Evidence-Linked Findings",
          description: "Connects risk assessments and AI findings to supporting document evidence.",
        },
        {
          title: "Context-Aware AI Assistance",
          description: "Supports document-aware questions and answers grounded in the legal content being reviewed.",
        },
        {
          title: "Contract Version Tracking",
          description: "Helps teams compare document versions and review changes across contracts.",
        },
        {
          title: "Collaborative Workspace Management",
          description: "Supports review coordination, notes, assignments, and member access in one environment.",
        },
      ],
      metrics: [],
      tags: ["RAG", "LLMs", "Document Processing", "NLP", "Semantic Search", "Knowledge Retrieval"],
      useCasesHeading: "3. Use Cases",
      useCases: [
        {
          title: "AI-Powered Contract Review",
          description: "Summarize contracts and support consistent first-pass legal review.",
        },
        {
          title: "Clause Extraction",
          description: "Identify, categorize, and organize important contract clauses.",
        },
        {
          title: "Risk Identification",
          description: "Detect and assess contractual risks with structured evidence.",
        },
        {
          title: "Source-Based Document Analysis",
          description: "Review legal documents with findings linked to supporting source material.",
        },
        {
          title: "Document-Aware AI Assistance",
          description: "Ask questions and receive context-aware support based on uploaded contracts.",
        },
        {
          title: "Contract Version Comparison",
          description: "Compare document versions and identify changes across contract iterations.",
        },
        {
          title: "Legal Review and Collaboration",
          description: "Coordinate review assignments, notes, and team communication.",
        },
        {
          title: "Compliance and Obligation Tracking",
          description: "Track contractual obligations and compliance requirements across documents.",
        },
      ],
      strategicImpactHeading: "4. Strategic Impact",
      strategicImpact: [
        {
          title: "Consistent, Evidence-Based Contract Intelligence",
          description:
            "Jurivex improves first-pass contract review efficiency, organizes legal knowledge, and supports consistent, evidence-based decision-making through AI-assisted document intelligence.",
        },
      ],
      keyFeaturesHeading: "6. Key Features",
      keyFeatures: [
        {
          title: "Document Library",
          description: "Manage legal documents and contracts in organized workspaces.",
        },
        {
          title: "AI Contract Summarization",
          description: "Generate clear summaries of contract content and key terms.",
        },
        {
          title: "Clause Extraction",
          description: "Extract and categorize clauses for structured contract review.",
        },
        {
          title: "Risk and Obligation Detection",
          description: "Identify contractual risks, obligations, and areas requiring attention.",
        },
        {
          title: "Source Evidence",
          description: "Link findings to source passages and page references.",
        },
        {
          title: "AI Legal Assistant",
          description: "Answer document-aware questions through a focused AI assistant.",
        },
        {
          title: "Version History",
          description: "Track document revisions and compare contract versions.",
        },
        {
          title: "Review Assignments",
          description: "Assign reviews and capture collaboration notes across team workflows.",
        },
        {
          title: "Member Roles",
          description: "Manage workspace membership and role-based access to sensitive documents.",
        },
      ],
    }}
  />
);

export default JurivexAILegalPlatform;
