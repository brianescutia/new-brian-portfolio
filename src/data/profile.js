// Central profile + contact data. Edit here to update everywhere.

export const profile = {
  name: "Brian Escutia",
  role: "Software Engineer & Honors CS Student at UC Davis",
  tagline:
    "I build full-stack products for students, local communities, and AI-assisted workflows — from campus discovery platforms to housing tools, client websites, and open-source systems.",
  availability:
    "Currently seeking software engineering, full-stack, and AI/product engineering internships or new grad opportunities.",
  location: "Arvin, California · UC Davis",
  graduation: "June 2026",
};

export const links = {
  email: "bescutia@ucdavis.edu",
  emailAlt: "richybrian4@gmail.com",
  github: "https://github.com/brianescutia",
  linkedin: "https://www.linkedin.com/in/brian-escutia",
  // Put resume.pdf in public/, then set resumeAvailable = true below.
  resume: "/resume.pdf",
  mailto:
    "mailto:bescutia@ucdavis.edu?subject=Portfolio%20Opportunity",
};

// Resume CTA — single source of truth.
// Until a real resume.pdf exists in public/, every "Resume" button becomes a
// working "Email me for resume" mailto instead of a broken /resume.pdf link.
// TODO(brian): add public/resume.pdf, then flip resumeAvailable to true.
const resumeAvailable = false;

export const resume = resumeAvailable
  ? {
      available: true,
      href: links.resume,
      external: true,
      icon: "doc",
      label: "Resume",
      shortLabel: "Resume",
    }
  : {
      available: false,
      href: "mailto:bescutia@ucdavis.edu?subject=Resume%20Request%20%E2%80%94%20Portfolio",
      external: false,
      icon: "mail",
      label: "Email me for resume",
      shortLabel: "Email résumé",
    };

// Hero credibility chips
export const heroChips = [
  "UC Davis CS · June 2026",
  "Full-Stack Development",
  "MERN + Firebase",
  "AI/Product Engineering",
  "Open Source Contributor",
  "First-Gen Builder",
];

// Headshot for the hero profile card.
// TODO(brian): add public/headshot.jpg, then set available: true.
// No edits to Hero.js needed — it switches from placeholder to <img> automatically.
export const headshot = {
  available: false,
  src: "/headshot.jpg",
  alt: "Brian Escutia — headshot",
};

// Proof badges shown on the hero profile card.
export const heroBadges = [
  "UC Davis CS · June 2026",
  "AI code evaluation",
  "Open-source contributor",
  "Full-stack projects",
];
