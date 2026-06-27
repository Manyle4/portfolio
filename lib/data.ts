import type {
  Project,
  Skill,
  Experience,
  Testimonial,
  NavItem,
  SocialLink,
} from "@/types";

/* ─── Personal Info ─────────────────────────────────────────── */
export const personal = {
  name: "Elynam Kudzawu-D'Pherdd",
  role: "Software Engineer",
  tagline: "I engineer accessible web experiences.",
  bio: `I'm a junior software engineer crafting
  digital products that users love. I specialise in React, Next.js, and
  Node.js — and I care deeply about performance, accessibility, and clean code.`,
  location: "Accra, Ghana",
  email: "yawahelynam@gmail.com",
  resumeUrl: "/Resume.pdf",
  availableForWork: true,
} as const;

/* ─── Navigation ─────────────────────────────────────────────── */
export const navItems: NavItem[] = [
  { label: "Home",        href: "#home" },
  { label: "About",       href: "#about" },
  { label: "Skills",      href: "#skills" },
  { label: "Projects",    href: "#projects" },
  { label: "Experience",  href: "#experience" },
  { label: "Contact",     href: "#contact" },
];

/* ─── Social Links ───────────────────────────────────────────── */
export const socialLinks: SocialLink[] = [
  { label: "GitHub",    href: "https://github.com",    icon: "Github" },
  { label: "LinkedIn",  href: "https://linkedin.com",  icon: "Linkedin" },
  { label: "Twitter",   href: "https://twitter.com",   icon: "Twitter" },
  { label: "Email",     href: "mailto:yawahelynam@gmail.com", icon: "Mail" },
];

/* ─── Skills ─────────────────────────────────────────────────── */
export const skills: Skill[] = [
  // Frontend
  { name: "React", level: 95, category: "frontend" },
  { name: "TypeScript", level: 90, category: "frontend" },
  { name: "Tailwind CSS", level: 92, category: "frontend" },
  { name: "Next.js",   level: 80, category: "frontend" },

  // Backend
  { name: "Node.js",  level: 88, category: "backend" },
  { name: "MySQL",  level: 82, category: "backend" },
  { name: "FastAPI",level: 78, category: "backend" },
  { name: "MongoDB", level: 75, category: "backend" },

  // Tools
  { name: "Git / GitHub", level: 92, category: "tools" },
  { name: "Docker",level: 72, category: "tools" },
  { name: "Render",  level: 68, category: "tools" },
  { name: "Vercel", level: 88, category: "tools" },
];

/* ─── Projects ───────────────────────────────────────────────── */
export const projects: Project[] = [
  {
    id: "p1",
    title: "Project1",
    description:
      "Lorem Ipsum",
    tags: ["Python", "Python", "Python", "Python", "Python"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    gradient: "from-violet-500 to-purple-600",
  },
  {
    id: "p2",
    title: "Project2",
    description:
      "Lorem Ipsum",
    tags: ["Python", "Python", "Python", "Python", "Python"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    gradient: "from-blue-500 to-cyan-500",
  },
  {
    id: "p3",
    title: "Project3",
    description:
      "Lorem Ipsum",
    tags: ["Python", "Python", "Python", "Python", "Python"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: true,
    gradient: "from-emerald-500 to-teal-500",
  },
  {
    id: "p4",
    title: "Project4",
    description:
      "Lorem Ipsum",
    tags: ["Python", "Python", "Python", "Python", "Python"],
    githubUrl: "https://github.com",
    featured: false,
    gradient: "from-orange-500 to-red-500",
  },
  {
    id: "p5",
    title: "Project5",
    description:
      "Lorem Ipsum",
    tags: ["Python", "Python", "Python", "Python", "Python"],
    liveUrl: "https://example.com",
    githubUrl: "https://github.com",
    featured: false,
    gradient: "from-pink-500 to-rose-500",
  },
  {
    id: "p6",
    title: "Project6",
    description:
      "Lorem Ipsum",
    tags: ["Python", "Python", "Python", "Python", "Python"],
    githubUrl: "https://github.com",
    featured: false,
    gradient: "from-indigo-500 to-blue-600",
  },
];

/* ─── Experience ─────────────────────────────────────────────── */
export const experiences: Experience[] = [
  {
    id: "e1",
    role: "Backend Engineer Intern",
    company: "JOMACS IT solutions",
    period: "October 2025 - November 2025",
    location: "Remote",
    current: false,
    description:
      "Assisted the backend team in providing reliable backend services",
    achievements: [
      "Utilized Postman collections to test api endpoints",
    ],
    tech: ["Postman", "JIra", "Slack", ],
  },
  {
    id: "e2",
    role: "IT intern",
    company: "Ghana Ports and Harbour Authority",
    period: "November 2023 - December 2023",
    location: "Tema, Accra",
    description:
      "Supported the Revenue Office IT team in maintaining and troubleshooting computer systems.",
    achievements: [
      "Contributed to routine system checks, user support, and documentation of technical procedures.",
    ],
    tech: [],
  },
  {
    id: "e3",
    role: "Software Engineer Intern",
    company: "Trestle Academy Ghana",
    period: "May 2023 - August 2023",
    location: "Remote",
    description:
      "Built fronted websites and mobile applications",
    achievements: [
      "Deployed a todo list website",
      "Designed and implemented a cross-platform blogging app using flutter",
      "Consumed the pokeapi and built a pokedex frontend",
    ],
    tech: ["Html", "CSS", "Javascript", "Flutter", "Git/Github"],
  },
];
