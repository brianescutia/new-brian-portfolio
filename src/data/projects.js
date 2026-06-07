// Featured projects — each card reads like a mini case study.
// status: LIVE | MVP | CLIENT WORK | OPEN SOURCE | TEAM PROJECT | COMMUNITY
// links: set `href` to a real URL, or leave null to render a disabled "Coming Soon" button.

export const projects = [
  {
    id: "cownect",
    name: "Cownect",
    status: "LIVE",
    featured: true,
    blurb:
      "A UC Davis tech discovery platform that helps students find clubs, events, mentors, and their career/tech niche.",
    problem:
      "UC Davis students struggle to navigate dozens of tech clubs, events, and mentors — and to figure out which career path actually fits them.",
    built:
      "A MERN platform that analyzes quiz responses to surface a student's tech niche, recommends clubs and mentors, and manages events with calendar integration.",
    stack: [
      "React",
      "Express",
      "Node.js",
      "MongoDB",
      "OpenAI GPT-4 API",
      "Google OAuth",
    ],
    highlights: [
      "Quiz-driven career analysis that surfaces a student's tech niche and matching clubs",
      "Parallelized OpenAI API calls with Promise.all() to cut response latency",
      "Weighted mentor-matching algorithm pairs students with relevant mentors",
      "MongoDB compound indexes for fast club, event, and mentor queries",
    ],
    signals: [
      "Frontend",
      "Backend",
      "Database",
      "AI / GPT-4",
      "Google OAuth",
      "Team Leadership",
    ],
    meta: [
      "Live at cownect.org",
      "Led the team as PM & Backend Developer",
    ],
    // Flagship screenshot — replace public/projects/cownect.jpg with a custom
    // shot anytime; `url` is the address shown in the browser frame.
    shot: { src: "/projects/cownect.jpg", url: "cownect.org" },
    links: {
      live: "https://cownect.org",
      github: "https://github.com/brianescutia/Cownect",
      caseStudy: null,
    },
  },
  {
    id: "hone",
    name: "Hone",
    status: "LIVE",
    featured: true,
    blurb:
      "A UC Davis student housing & sublease platform that makes short-term housing easier to discover and manage.",
    problem:
      "Finding and managing short-term housing and subleases around UC Davis is fragmented and stressful for students.",
    built:
      "A deployed full-stack product with listing creation, search, authentication, and student-focused workflows built around a real campus pain point.",
    stack: ["React", "Node.js", "Express", "MongoDB", "Google OAuth"],
    highlights: [
      "Google OAuth authentication flow for student accounts",
      "Listing creation and management workflow",
      "Database-backed search and listings",
      "Production deployment of a full-stack product",
      "Student-focused UX around a real housing problem",
    ],
    signals: [
      "Full-Stack",
      "Auth",
      "Database Search",
      "Deployment",
      "Product UX",
    ],
    meta: ["Live at honedavis.com", "Built for a real student need"],
    shot: { src: "/projects/hone.jpg", url: "honedavis.com" },
    links: {
      live: "https://honedavis.com",
      github: "https://github.com/brianescutia/hone",
      caseStudy: null,
    },
  },
  {
    id: "freelance",
    name: "Paid Freelance Websites",
    status: "CLIENT WORK",
    featured: false,
    blurb:
      "Paid websites and landing pages for local clients — real client-facing engineering work.",
    problem:
      "Local businesses needed credible, responsive websites that clearly position their services and capture leads.",
    built:
      "Built paid websites and landing pages for local clients, focusing on service positioning, responsive design, contact flows, and deployment.",
    stack: ["React", "HTML", "CSS", "Responsive UI"],
    highlights: [
      "Client discovery — translating business needs into website sections",
      "Responsive design across desktop and mobile",
      "Contact and lead-capture flows",
      "Professional client communication throughout the build",
      "Practical, business-driven value rather than class demos",
    ],
    signals: [
      "Paid Work",
      "Client Communication",
      "Responsive Design",
      "Deployment",
    ],
    meta: ["Paid, client-facing work", "Real business outcomes"],
    links: {
      live: null,
      github: null,
      caseStudy: null,
    },
  },
  {
    id: "youphoria",
    name: "Youphoria",
    status: "TEAM PROJECT",
    featured: false,
    blurb:
      "A mental health & wellness mobile app I supported as a Technology Analyst.",
    problem:
      "An early-stage wellness app needed reliability, performance, and feedback-driven improvements as it scaled.",
    built:
      "Maintained and scaled a mental-health mobile app: debugging and optimization across frontend and backend, refactoring legacy code, and turning user feedback into technical improvements.",
    stack: ["React Native", "Firebase"],
    highlights: [
      "Maintained and scaled a mental-health-focused mobile app",
      "Debugging and optimization across frontend and backend",
      "Refactored legacy code and supported modular components",
      "Translated user feedback into actionable technical improvements",
    ],
    signals: [
      "Mobile",
      "Backend / Data",
      "Refactoring",
      "Product Collaboration",
    ],
    meta: ["Collaborated directly with the CTO", "Aug 2025 – Jan 2026"],
    links: {
      live: null,
      github: null,
      caseStudy: null,
    },
  },
  {
    id: "anchor",
    name: "CodeLab — Anchor",
    status: "OPEN SOURCE",
    featured: false,
    blurb:
      "Open-source contributor to Anchor, a Python system that helps AI agents retain and retrieve information across interactions.",
    problem:
      "AI-agent memory pipelines must turn messy model output — numbered lists, bullets, whitespace — into clean, structured queries, reliably.",
    built:
      "Implemented deterministic unit tests for normalization logic that transforms raw AI-generated text into structured retrieval queries, covering edge cases like list prefixes and whitespace-heavy responses.",
    stack: ["Python", "pytest", "CI", "pre-commit"],
    highlights: [
      "Deterministic unit tests for normalization of bullet lists, numbered lists, and whitespace",
      "Improved reliability of a data-processing pipeline by covering edge cases",
      "Feature branches, pull requests, and CI pipelines",
      "pytest, linting, pre-commit hooks, and structured code review",
    ],
    signals: [
      "Unit Testing",
      "AI Infrastructure",
      "CI / Code Quality",
      "Open Source",
    ],
    meta: ["Open-source contribution", "Production-style workflow"],
    links: {
      live: null,
      github: null,
      caseStudy: null,
    },
  },
  {
    id: "oyster",
    name: "ColorStack — Oyster",
    status: "OPEN SOURCE",
    featured: false,
    blurb:
      "Open-source contributor to ColorStack's Oyster platform, a career-support web app.",
    problem:
      "Contributing to a large monorepo requires standing up a complex local environment and following a real fork → branch → PR workflow.",
    built:
      "Set up the Oyster dev environment with Docker Compose, Yarn, and PostgreSQL, then opened a first pull request and documented the contribution.",
    stack: ["Docker", "Prisma", "Redis", "Node.js", "PostgreSQL", "Yarn"],
    highlights: [
      "Set up a complex dev environment with Docker Compose, Yarn, and PostgreSQL",
      "Opened a first pull request after onboarding and contributing to CONTRIBUTORS.yml",
      "Maintained a fork and documented the contribution",
      "Gained monorepo and GitHub fork → branch → PR workflow experience",
    ],
    signals: ["Open Source", "Docker / Monorepo", "PostgreSQL", "Onboarding"],
    meta: ["Open-source onboarding & contribution"],
    links: {
      live: null,
      github: null,
      caseStudy: null,
    },
  },
  {
    id: "heart-disease",
    name: "Heart Disease Predictor",
    status: "COMMUNITY",
    featured: false,
    blurb:
      "An AI/ML team project with the AI Student Collective, paired with statewide AI education outreach.",
    problem:
      "A student AI team wanted hands-on experience building and presenting a real machine-learning model.",
    built:
      "Collaborated with a team of 7 to build a heart-disease prediction model in Python, presented outcomes to a review panel, and delivered AI workshops to middle and high school students across California.",
    stack: ["Python", "TensorFlow", "scikit-learn"],
    highlights: [
      "Built a heart-disease prediction model with a team of 7",
      "Used Python and ML frameworks (TensorFlow / scikit-learn)",
      "Presented outcomes to a review panel",
      "Delivered AI presentations and workshops to students across California",
    ],
    signals: ["AI / ML", "Teamwork", "Communication", "Education"],
    meta: ["Learning + education project — not a medical tool"],
    links: {
      live: null,
      github: "https://github.com/brianescutia/heart-disease",
      caseStudy: null,
    },
  },
];
