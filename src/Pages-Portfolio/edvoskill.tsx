import CaseStudyPage from "./CaseStudyPage";

const EdvoSkillLearningPlatform = () => (
  <CaseStudyPage
    referenceStyle
    heroTitle="EDVOSKILL"
    cta={{
      title: "Build a more connected learning experience.",
      description:
        "We help education teams bring learning journeys, course delivery, and learner progress into one clear digital experience.",
      primaryLabel: "Start a similar project",
      secondaryLabel: "See Work",
    }}
    project={{
      title: "EDVOSKILL",
      image: "/image/Portfolio/EdvoSkill.avif",
      category: "EdTech & Learning",
      industry: "Education Technology",
      demoUrl: "https://edvoskill.vercel.app/",
      caseStudyUrl: "https://tinyurl.com/539ju59v",
      solutionStatus: "AI-enabled learning platform",
      introduction: [
        "EdvoSkill is an AI-enabled learning platform by Velnix Solutions that brings learners, instructors, and administrators into one connected digital education ecosystem. It combines course discovery, structured learning experiences, assessments, assignments, live classrooms, progress tracking, certificates, and AI-assisted study support.",
        "The platform provides role-specific experiences: learners can discover and complete courses with contextual AI guidance; instructors can build and evaluate learning programs; administrators can govern users, institutions, operations, analytics, payments, support, settings, and audit logs.",
      ],
      groupOverviewSections: true,
      introductionHeading: "1. Project Overview",
      problem: "",
      challengesHeading: "2. Challenges",
      problemAreas: [
        {
          title: "Fragmented Learning Experiences",
          description:
            "Learners often move between separate systems for courses, assessments, discussions, submissions, scheduling, and progress reporting.",
        },
        {
          title: "Limited Personalization",
          description:
            "Traditional platforms may not provide timely, course-aware guidance that adapts to individual learning needs.",
        },
        {
          title: "Administrative Workload",
          description:
            "Instructors and administrators need efficient tools to manage large numbers of students, courses, evaluations, and support requests.",
        },
        {
          title: "Low Learning Visibility",
          description:
            "Institutions need reliable insight into learner activity, course performance, completion rates, and operational outcomes.",
        },
        {
          title: "Disconnected Training Operations",
          description:
            "Course management, student communication, live instruction, assignment evaluation, and certification are frequently handled through disconnected tools.",
        },
        {
          title: "Scalability and Governance",
          description:
            "A growing education platform requires consistent role-based workflows, notifications, configuration controls, reporting, and auditability.",
        },
        {
          title: "Prototype Data Constraints",
          description:
            "Application records are currently held in server memory and require persistent storage, production authentication controls, and a real email provider before public deployment.",
        },
      ],
      solution: "",
      hideSolution: true,
      hideOutcome: false,
      outcome: "",
      outcomeHeading: "5. Project Outcomes",
      outcomeItems: [
        {
          title: "Cross-Role Product Experience",
          description:
            "The EdvoSkill prototype delivers a complete experience covering the major journeys required of a modern education platform.",
        },
        {
          title: "Responsive Public Journey",
          description:
            "Provides a responsive landing experience, authentication flow, and course discovery journey.",
        },
        {
          title: "Connected Student Workspace",
          description:
            "Combines student dashboards, personalized course navigation, curriculum, lesson content, notes, and AI-supported conversations.",
        },
        {
          title: "Assessment and Submission Workflows",
          description:
            "Supports quizzes, assignment submissions, feedback, progress visualization, live classes, notifications, and certificates.",
        },
        {
          title: "Instructor Operations",
          description:
            "Includes tools for course building, student management, evaluation, analytics, and live-class organization.",
        },
        {
          title: "Administrative Operations",
          description:
            "Provides interfaces for users, institutions, programs, payments, support, settings, analytics, and audit logs.",
        },
        {
          title: "Maintainable Technology Foundation",
          description:
            "Uses a maintainable TypeScript codebase with focused data tests and CI/CD automation.",
        },
        {
          title: "Production Extension Path",
          description:
            "The platform is designed for persistent database storage, secure deployment, external email delivery, and future integrations.",
        },
      ],
      metrics: [],
      tags: ["React 19", "Python", "FastAPI", "PostgreSQL", "OpenAI", "AWS"],
      useCasesHeading: "3. Use Cases",
      useCases: [
        {
          title: "Account and Access",
          description:
            "Create an account, verify email, sign in, recover a password, and maintain a learner profile.",
        },
        {
          title: "Course Discovery and Enrollment",
          description:
            "Search and filter courses, review course details, and enroll in recommended learning programs.",
        },
        {
          title: "Contextual Learning",
          description:
            "Open a learning workspace, follow lessons, take notes, and use course context with the AI assistant.",
        },
        {
          title: "Assessments and Assignments",
          description:
            "Complete quizzes and assignments, submit work, and review feedback and results.",
        },
        {
          title: "Live Learning",
          description:
            "Join live classroom sessions and monitor learning activity and achievements.",
        },
        {
          title: "Progress and Certificates",
          description:
            "Track course and skill progress and view or download certificates.",
        },
        {
          title: "Course and Assessment Building",
          description:
            "Create and publish courses and design configurable quizzes with questions and evaluation requirements.",
        },
        {
          title: "Student and Submission Management",
          description:
            "Manage rosters, assignments, submission statuses, learner work, feedback, and instructor analytics.",
        },
        {
          title: "Live-Class Management",
          description:
            "Schedule, organize, and manage live classes for students.",
        },
        {
          title: "Platform Governance",
          description:
            "Manage users and roles, institutions, programs, analytics, payments, support, settings, and audit logs.",
        },
      ],
      strategicImpactHeading: "4. Strategic Impact",
      strategicImpact: [
        {
          title: "Unified Learning Infrastructure",
          description:
            "EdvoSkill can serve individuals, training organizations, educational institutions, and employers as a centralized digital learning system.",
        },
        {
          title: "Higher Learner Engagement",
          description:
            "A consistent, guided experience helps learners remain engaged throughout the course journey.",
        },
        {
          title: "Reduced Operational Workload",
          description:
            "Centralized tools reduce instructor and administrator effort across students, courses, evaluation, and reporting.",
        },
        {
          title: "Faster, Relevant Support",
          description:
            "Contextual AI assistance increases the speed and relevance of student support.",
        },
        {
          title: "Better Learning Decisions",
          description:
            "Analytics help decision-makers identify progress gaps and improve course quality.",
        },
        {
          title: "Standardized Operations",
          description:
            "Reusable workflows standardize courses, assessments, certifications, and institutional reporting.",
        },
      ],
      keyFeaturesHeading: "6. Key Features",
      keyFeatures: [
        {
          title: "Role-Based Portals",
          description:
            "Dedicated experiences for students, instructors, and administrators.",
        },
        {
          title: "Course Discovery",
          description:
            "Searchable course listings, filtering, course details, previews, and instructor profiles.",
        },
        {
          title: "Learning Workspace",
          description:
            "Lesson navigation, video content, notes, progress tracking, and course context.",
        },
        {
          title: "AI Learning Assistant",
          description:
            "Server-side Gemini integration that can use the learner's selected course context.",
        },
        {
          title: "Assessment Engine",
          description:
            "Quiz interfaces, question navigation, review states, results, and submission handling.",
        },
        {
          title: "Assignment Management",
          description:
            "Assignment details, submission workflows, evaluation, and feedback.",
        },
        {
          title: "Live Classrooms",
          description:
            "Live classroom sessions, presentation areas, and live-class management.",
        },
        {
          title: "Learning Progress",
          description:
            "Visual progress and activity reporting for learners and instructors.",
        },
        {
          title: "Certificates",
          description:
            "Certificate views and downloadable certificate workflows.",
        },
        {
          title: "Instructor Course Tools",
          description:
            "Course building, assessment creation, student management, evaluation, and analytics.",
        },
        {
          title: "Administrative Operations",
          description:
            "Users, institutions, programs, payments, support, settings, analytics, and audit logs.",
        },
        {
          title: "Notifications",
          description:
            "Student notifications and configurable notification preferences.",
        },
        {
          title: "Authentication",
          description:
            "Signup, email verification, login, forgot-password, and reset-password flows.",
        },
        {
          title: "Profile and Account Settings",
          description:
            "Profile management and configurable user preferences.",
        },
        {
          title: "Responsive Design",
          description:
            "A consistent experience across public, student, instructor, and administrator interfaces.",
        },
      ],
    }}
  />
);

export default EdvoSkillLearningPlatform;
