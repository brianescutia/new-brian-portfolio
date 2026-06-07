// Recruiter-friendly skills matrix. Trimmed to credible, high-signal items.

export const skills = [
  {
    category: "Languages",
    items: ["Python", "JavaScript", "TypeScript", "C", "C++", "SQL"],
  },
  {
    category: "Frontend",
    items: ["React", "HTML", "CSS", "Responsive UI"],
  },
  {
    category: "Backend & APIs",
    items: ["Node.js", "Express", "REST APIs"],
  },
  {
    category: "Databases & Auth",
    items: ["MongoDB", "Firebase / Firestore", "PostgreSQL", "Google OAuth", "JWT"],
  },
  {
    category: "AI / ML",
    items: ["OpenAI API", "AI Evaluation", "TensorFlow", "scikit-learn"],
  },
  {
    category: "Testing & Quality",
    items: ["Unit Testing", "pytest", "Linting", "Pre-commit", "Code Review"],
  },
  {
    category: "Tooling",
    items: ["Git", "GitHub", "Docker", "Vercel", "Railway", "Postman"],
  },
];

// "How I build" — full-stack capability groups, grounded in real projects.
export const techDepth = [
  {
    title: "Frontend",
    points: [
      "Responsive React interfaces with reusable components",
      "Clean state and data flow",
      "Accessible, mobile-friendly layouts",
    ],
  },
  {
    title: "Backend & APIs",
    points: [
      "Node/Express REST APIs",
      "Validation, error handling, service-layer structure",
      "Workflows for quizzes, listings, events, and recommendations",
    ],
  },
  {
    title: "Databases & Auth",
    points: [
      "MongoDB models and compound indexes",
      "Firebase/Firestore schemas and security rules",
      "Google OAuth and protected, owner-only actions",
    ],
  },
  {
    title: "Testing & Quality",
    points: [
      "Deterministic unit tests with pytest",
      "Linting, pre-commit hooks, and code review",
      "Debugging and edge-case handling",
    ],
  },
  {
    title: "AI / Product",
    points: [
      "OpenAI API integration and orchestration",
      "Model evaluation through Handshake AI work",
      "Practical AI systems over buzzwords",
    ],
  },
];

// "How I think through projects" — a short problem → system → ship loop.
export const process = [
  {
    step: "01",
    title: "Problem",
    body: "Start from a real user pain point — students who can't find clubs, or housing that's hard to discover and manage.",
  },
  {
    step: "02",
    title: "System",
    body: "Design the frontend, backend, database, auth, and API flows around the actual workflow, not a generic template.",
  },
  {
    step: "03",
    title: "Ship",
    body: "Deploy, test, collect feedback, fix edge cases, and iterate — proven across Cownect, Hone, and open-source work.",
  },
];
