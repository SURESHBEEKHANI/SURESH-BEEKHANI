import CaseStudyPage from "./CaseStudyPage";

const VelnoraPersonalFinanceApp = () => (
  <CaseStudyPage
    referenceStyle
    heroTitle="VELNORA"
    cta={{
      title: "Build a clearer mobile finance experience.",
      description:
        "We design and develop focused fintech experiences that turn complex financial information into clear, accessible product workflows.",
      primaryLabel: "Start a similar project",
      secondaryLabel: "See Work",
    }}
    project={{
      title: "VELNORA",
      image: "/image/Portfolio/VELNORA AI Fintech.avif",
      category: "FinTech & Mobile",
      industry: "Personal Finance",
      demoUrl: "https://tinyurl.com/46k4fzbs",
      caseStudyUrl: "https://ln.run/1t0sc",
      solutionStatus: "Flutter UI and interaction experience",
      introduction: [
        "Velnora is an Android personal-finance app experience built with Flutter and Dart. It brings common money-management activities into a single mobile experience, including reviewing transactions, planning budgets, tracking savings goals, managing bills, and exploring spending reports.",
        "The current release focuses on user-interface and interaction design. It uses illustrative sample data and local preview interactions; it does not connect to a backend, financial institution, or AI provider.",
      ],
      groupOverviewSections: true,
      introductionHeading: "1. Project Overview",
      problem: "",
      challengesHeading: "2. Challenges",
      problemAreas: [
        {
          title: "Fragmented Money Information",
          description:
            "Income, expenses, bills, budgets, and savings goals can be difficult to review together.",
        },
        {
          title: "Limited Spending Visibility",
          description:
            "Without clear summaries and categories, users may find it harder to understand where money is going.",
        },
        {
          title: "Inconsistent Planning",
          description:
            "Users need a convenient way to set budgets and savings targets and review their progress.",
        },
        {
          title: "Upcoming Payment Awareness",
          description:
            "Bills and recurring costs can be overlooked when they are not easy to find.",
        },
        {
          title: "Complexity and Trust",
          description:
            "Financial tools should present information clearly and handle personal data responsibly.",
        },
      ],
      solution: "",
      hideSolution: true,
      hideOutcome: false,
      outcome: "",
      outcomeHeading: "5. Project Outcomes",
      outcomeItems: [
        {
          title: "Android-Focused Flutter App",
          description:
            "Delivered a responsive mobile experience with navigation across the main personal-finance areas.",
        },
        {
          title: "Illustrative Product Workflows",
          description:
            "Implemented forms, filters, summaries, and preview interactions for demonstration.",
        },
        {
          title: "Feature-Oriented Implementation",
          description:
            "Organized the app into focused Dart screens with shared theme styling.",
        },
        {
          title: "Interaction Test Coverage",
          description:
            "Added widget tests for important screen flows and interactions.",
        },
      ],
      metrics: [],
      tags: ["Flutter", "Dart", "Android", "Personal Finance", "UI"],
      useCasesHeading: "3. Use Cases",
      useCases: [
        {
          title: "Monthly Financial Summary",
          description:
            "Review an illustrative dashboard for income, expenses, budgets, savings, and upcoming bills.",
        },
        {
          title: "Transaction Review",
          description:
            "Browse, search, and filter income and expense transactions.",
        },
        {
          title: "Preview Finance Forms",
          description:
            "Explore creating or editing transactions, budgets, bills, and savings goals.",
        },
        {
          title: "Savings Progress",
          description:
            "Check savings goals and preview illustrative contribution flows.",
        },
        {
          title: "Bills and Reports",
          description:
            "Review upcoming payments and spending summaries by date range or category.",
        },
        {
          title: "Local AI Assistant Preview",
          description:
            "Explore sample finance prompts and local illustrative responses.",
        },
        {
          title: "Profile and Privacy Controls",
          description:
            "Preview onboarding preferences, notification settings, profile editing, and privacy controls.",
        },
      ],
      strategicImpactHeading: "4. Strategic Impact",
      strategicImpact: [
        {
          title: "Unified Money View",
          description:
            "Could provide a clearer view of routine personal-finance activities in one experience.",
        },
        {
          title: "Improved Spending Awareness",
          description:
            "Could make budgets and goals easier to review through clear summaries and category views.",
        },
        {
          title: "Modular Product Foundation",
          description:
            "Establishes a foundation for future secure authentication, persistence, and financial integrations.",
        },
        {
          title: "Transparent AI Extension",
          description:
            "Creates a base for carefully scoped insights that remain visible, controlled, and user-led.",
        },
      ],
      keyFeaturesHeading: "6. Key Features",
      keyFeatures: [
        {
          title: "Welcome and Onboarding",
          description:
            "Product introduction and preview setup for currency and financial preferences.",
        },
        {
          title: "Home Dashboard",
          description:
            "Sample summaries for income, expenses, budgets, savings, and upcoming bills.",
        },
        {
          title: "Transactions",
          description:
            "Transaction lists, filters, search, details, and add/edit previews.",
        },
        {
          title: "Budgets",
          description:
            "Budget lists, details, and create/edit previews.",
        },
        {
          title: "Savings Goals",
          description:
            "Goal lists, progress details, creation previews, and illustrative contributions.",
        },
        {
          title: "Bills",
          description:
            "Bill overview, filtering, and add/edit previews.",
        },
        {
          title: "Reports",
          description:
            "Spending summaries with illustrative category and date-range filters.",
        },
        {
          title: "AI Assistant Preview",
          description:
            "Suggested finance prompts with local example responses.",
        },
        {
          title: "Notifications",
          description:
            "Sample notification filtering and management interactions.",
        },
        {
          title: "Profile and Settings",
          description:
            "Profile-edit previews and local preference controls.",
        },
        {
          title: "Privacy and Data Controls",
          description:
            "Explanations and preview-only export or deletion flows.",
        },
        {
          title: "Account Previews",
          description:
            "Account creation, sign-in, and password-recovery interfaces shown for demonstration only.",
        },
      ],
      safetyNote:
        "Current limitation: Velnora does not authenticate users, synchronize data, connect to financial institutions, persist financial records, deliver real notifications, or generate AI responses through an external service.",
    }}
  />
);

export default VelnoraPersonalFinanceApp;
