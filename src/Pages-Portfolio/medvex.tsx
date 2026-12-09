import CaseStudyPage from "./CaseStudyPage";

const AIHealthcareManagementSystem = () => (
  <CaseStudyPage
    referenceStyle
    pdfDownloadHref="/MEDVEX-Case-Study.pdf"
    heroTitle="MEDVEX"
    cta={{
      title: "Build a unified healthcare operations platform.",
      description:
        "We help care teams replace fragmented hospital software with one coordinated system—keeping clinical decisions under professional supervision.",
      primaryLabel: "Start a similar project",
      secondaryLabel: "See Work",
    }}
    project={{
      title: "MEDVEX",
      image: "/image/Portfolio/MEDVEX.avif",
      category: "AI & Healthcare",
      industry: "Health Technology",
      demoUrl: "https://medvex-sand.vercel.app/",
      caseStudyUrl: "https://tinyurl.com/mjhxdcux",
      solutionStatus: "Product prototype",
      introduction: [
        "MEDVEX is an AI-powered healthcare information management system built by Velnix Solutions. It gives hospitals and clinics a single digital workspace for the operational work that usually lives in separate tools: patient management, appointments, clinical documentation, laboratory and imaging, e-prescriptions, inpatient care, billing, and administration.",
        "An AI clinical assistant supports information review and documentation drafting. Clinical decisions remain under professional supervision—the product is designed to reduce coordination friction, not replace clinical judgment.",
      ],
      groupOverviewSections: true,
      introductionHeading: "1. Project Overview",
      problem: "",
      challengesHeading: "2. Challenges",
      problemAreas: [
        {
          title: "Fragmented Healthcare Workflows",
          description:
            "Healthcare teams manage multiple activities across patient records, appointments, diagnostics, prescriptions, billing, and administration, often through disconnected systems.",
        },
        {
          title: "Complex Patient Information Management",
          description:
            "Organizing and accessing patient profiles, medical records, and clinical documentation can create operational complexity.",
        },
        {
          title: "Disconnected Clinical and Administrative Operations",
          description:
            "Different hospital departments require coordinated workflows and structured access to relevant information.",
        },
        {
          title: "Limited AI-Assisted Clinical Support",
          description:
            "Healthcare professionals need intelligent tools that can assist with information review and documentation while maintaining human oversight.",
        },
        {
          title: "Complex User Experience",
          description:
            "Managing multiple healthcare modules requires clear navigation and a consistent interface for different user roles.",
        },
      ],
      solution: "",
      hideSolution: true,
      hideOutcome: false,
      outcome: "",
      outcomeHeading: "5. Project Outcomes",
      outcomeItems: [
        {
          title: "Unified Healthcare Platform Prototype",
          description:
            "Developed an interactive healthcare management prototype demonstrating an integrated approach to clinical and hospital operations.",
        },
      ],
      metrics: [],
      tags: ["React", "Python", "FastAPI", "AWS", "AI", "Supabase"],
      useCasesHeading: "3. Use Cases",
      useCases: [
        {
          title: "Patient Management",
          description: "Manage patient registration, directories, profiles, and patient-related information.",
        },
        {
          title: "Appointment Management",
          description: "Organize appointment workflows and provide dedicated scheduling interfaces.",
        },
        {
          title: "Clinical Documentation",
          description: "Provide doctors with a structured workspace for clinical information and documentation.",
        },
        {
          title: "Laboratory and Imaging",
          description: "Organize laboratory and diagnostic imaging workflows.",
        },
        {
          title: "Electronic Prescriptions",
          description: "Provide interfaces for managing prescription-related activities.",
        },
        {
          title: "Inpatient Management",
          description: "Support hospital inpatient workflow organization.",
        },
        {
          title: "Billing and Financial Operations",
          description: "Present billing and financial administration workflows.",
        },
        {
          title: "Reports and Analytics",
          description: "Provide structured reporting and operational dashboard views.",
        },
        {
          title: "AI Clinical Assistant",
          description: "Use Gemini-powered AI to generate draft responses and support clinical information review.",
        },
        {
          title: "Administrative Management",
          description: "Provide user management and system configuration interfaces.",
        },
      ],
      strategicImpactHeading: "4. Strategic Impact",
      strategicImpact: [
        {
          title: "Unified Healthcare Operations",
          description: "Brings multiple clinical and administrative modules together within one digital experience.",
        },
        {
          title: "Improved Workflow Visibility",
          description: "Organizes healthcare operations into structured dashboards and dedicated functional areas.",
        },
        {
          title: "Centralized Information Experience",
          description: "Provides a consistent interface for navigating patient and operational information.",
        },
        {
          title: "AI-Assisted Workflows",
          description: "Demonstrates how generative AI can support documentation and information review under clinician supervision.",
        },
        {
          title: "Operational Scalability",
          description: "Establishes a modular foundation for future integrations, secure data management, and expanded healthcare capabilities.",
        },
        {
          title: "Enhanced User Experience",
          description: "Simplifies navigation through consistent layouts and clearly organized healthcare modules.",
        },
      ],
      keyFeaturesHeading: "6. Key Features",
      keyFeatures: [
        {
          title: "Centralized Dashboard",
          description: "Unified interface for navigating healthcare and hospital operations.",
        },
        {
          title: "Patient Management",
          description: "Patient registration, directories, profiles, and information management.",
        },
        {
          title: "Appointment Management",
          description: "Interfaces for organizing patient appointments and scheduling workflows.",
        },
        {
          title: "Clinical Workspace",
          description: "Dedicated doctor workspace and clinical documentation.",
        },
        {
          title: "Laboratory & Imaging",
          description: "Modules for laboratory and diagnostic imaging workflows.",
        },
        {
          title: "Electronic Prescriptions",
          description: "Digital prescription management interface.",
        },
        {
          title: "Inpatient Management",
          description: "Interfaces for organizing inpatient operations.",
        },
        {
          title: "Billing & Financial Management",
          description: "Healthcare billing and financial administration.",
        },
        {
          title: "Reports & Analytics",
          description: "Structured dashboards for operational reporting and insights.",
        },
        {
          title: "AI Clinical Assistant",
          description: "Optional Google Gemini-powered assistant for AI-generated drafts and clinical information support.",
        },
        {
          title: "User Management",
          description: "Administrative interfaces for managing users and system settings.",
        },
        {
          title: "Responsive User Experience",
          description: "Modern interface with structured navigation and dedicated workflow views.",
        },
      ],
    }}
  />
);

export default AIHealthcareManagementSystem;
