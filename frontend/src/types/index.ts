export interface Profile {
  id: number;
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  bio: string;
  resumeUrl: string;
  githubUrl: string;
  linkedinUrl: string;
  avatarUrl: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  techStack: string;
  category: string;
  githubUrl: string;
  liveUrl: string;
  imageUrl: string;
  featured: boolean;
  role: string;
  period: string;
  sortOrder: number;
}

export interface Experience {
  id: number;
  company: string;
  role: string;
  period: string;
  description: string;
  highlights: string;
  sortOrder: number;
}

export interface Education {
  id: number;
  institution: string;
  degree: string;
  period: string;
  sortOrder: number;
}

export interface SkillCategory {
  id: number;
  name: string;
  sortOrder: number;
  skills: Skill[];
}

export interface Skill {
  id: number;
  categoryId: number;
  name: string;
  level: number;
  sortOrder: number;
}

export interface Testimonial {
  id: number;
  name: string;
  role: string;
  company: string;
  content: string;
  avatarUrl: string;
  sortOrder: number;
}

export interface BlogPost {
  id: number;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  coverImage: string;
  tags: string;
  published: boolean;
  publishedAt: string | null;
  createdAt: string;
}

export interface ContactForm {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ExperienceData {
  experience: Experience[];
  education: Education[];
}

export interface NavItem {
  label: string;
  href: string;
}
