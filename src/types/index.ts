export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  category: "web" | "iot" | "mobile" | "other";
  githubUrl?: string;
  liveUrl?: string;
  image?: string;
  featured: boolean;
  role: string;
  period: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string[];
}

export interface Skill {
  name: string;
  icon?: string;
  level: number; // 0-100
}

export interface SkillCategory {
  category: string;
  skills: Skill[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
}

export interface NavItem {
  label: string;
  href: string;
  command: string;
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
}
