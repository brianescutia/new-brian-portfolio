// Recruiter-friendly skills matrix. Keep scannable.

export const skills = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "C", "C++", "SQL", "Swift", "R"],
  },
  {
    category: "Frontend",
    items: ["React", "HTML", "CSS", "Responsive UI", "Component Architecture"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "REST APIs", "Validation", "Error Handling"],
  },
  {
    category: "Databases & Auth",
    items: ["MongoDB", "Firebase", "Firestore", "PostgreSQL", "Google OAuth", "JWT"],
  },
  {
    category: "AI / ML",
    items: ["OpenAI API", "AI Evaluation", "TensorFlow", "scikit-learn"],
  },
  {
    category: "Testing & Quality",
    items: ["Unit Testing", "pytest", "Linting", "Pre-commit Hooks", "Debugging", "Code Review"],
  },
  {
    category: "Cloud & Tools",
    items: ["Git", "GitHub", "Docker", "Docker Compose", "Vercel", "Railway", "Postman", "VS Code"],
  },
];

// "Full-Stack Systems I've Built" — technical depth cards.
export const techDepth = [
  {
    title: "Frontend",
    points: [
      "Responsive React interfaces",
      "Reusable components",
      "Clean data / state flows",
      "Accessible, mobile-friendly layouts",
    ],
  },
  {
    title: "Backend & APIs",
    points: [
      "Node/Express REST APIs",
      "Validation and error handling",
      "Service-layer organization",
      "Workflows for quizzes, listings, events, and recommendations",
    ],
  },
  {
    title: "Databases",
    points: [
      "MongoDB models and compound indexes",
      "Firebase/Firestore schemas and security rules",
      "PostgreSQL exposure through open-source onboarding",
      "Indexing and data-modeling awareness",
    ],
  },
  {
    title: "Auth & Security",
    points: [
      "Google OAuth",
      "Protected routes / owner-only actions",
      "Secure environment variable handling",
      "Safe contact and resume links",
    ],
  },
  {
    title: "Testing & Quality",
    points: [
      "Deterministic unit tests",
      "pytest / linting / pre-commit exposure",
      "Debugging and edge-case handling",
      "README and documentation habits",
    ],
  },
  {
    title: "Deployment",
    points: [
      "Vercel / Railway where applicable",
      "Production builds",
      "Environment variables",
      "Deployed live products",
    ],
  },
  {
    title: "AI / Product",
    points: [
      "OpenAI API integration",
      "Prompt / API orchestration",
      "Model evaluation through Handshake AI work",
      "Practical AI systems instead of buzzwords",
    ],
  },
];

// "How I Think Through Projects"
export const process = [
  {
    step: "01",
    title: "Problem",
    body: "Identify a real user pain point — students struggling to find clubs, or housing that's hard to discover and manage.",
  },
  {
    step: "02",
    title: "System",
    body: "Design the frontend, backend, database, auth, and API flows around the actual workflow, not a generic template.",
  },
  {
    step: "03",
    title: "Ship",
    body: "Deploy, test, collect feedback, fix edge cases, and iterate — proven across Cownect, Hone, Youphoria, and open-source testing work.",
  },
];

// Open Source & Community section
export const community = [
  {
    name: "CodeLab — Anchor",
    tag: "Open Source",
    note: "Deterministic unit tests for AI-agent memory normalization, in a CI / pytest / pre-commit workflow.",
  },
  {
    name: "ColorStack — Oyster",
    tag: "Open Source",
    note: "Docker Compose monorepo onboarding and first pull request to a career-support platform.",
  },
  {
    name: "AI Student Collective",
    tag: "AI / Education",
    note: "Team ML projects and AI workshops delivered to students across California.",
  },
  {
    name: "UC Davis EOP",
    tag: "Advocacy",
    note: "Peer advising and ~200-attendee events supporting first-gen, low-income students.",
  },
  {
    name: "UC Davis Men's Rugby",
    tag: "Teamwork",
    note: "Discipline and teamwork in a competitive team environment.",
  },
];
