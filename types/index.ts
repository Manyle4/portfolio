export interface Project {
  id: string;
  title: string;
  description: string;
  longDescription?: string;
  tags: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
  gradient: string; // Tailwind gradient classes for the card header
}

export interface Skill {
  name: string;
  level: number;       // 0–100
  category: "frontend" | "backend" | "tools" | "design";
  icon?: string;
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tech: string[];
  current?: boolean;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;       // initials fallback e.g. "JD"
  content: string;
  rating: number;       // 1–5
}

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  icon: string;         // lucide icon name
}