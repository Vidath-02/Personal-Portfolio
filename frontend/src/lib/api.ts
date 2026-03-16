import type { Profile, Project, ExperienceData, SkillCategory, Testimonial, BlogPost, ContactForm } from "@/types";
import {
  fallbackProfile,
  fallbackProjects,
  fallbackExperience,
  fallbackSkills,
  fallbackTestimonials,
} from "./fallback-data";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

function getBaseUrl() {
  if (typeof window === "undefined") {
    return process.env.API_URL || API_URL;
  }
  return API_URL;
}

async function fetchApi<T>(endpoint: string, options?: RequestInit): Promise<T | null> {
  try {
    const res = await fetch(`${getBaseUrl()}${endpoint}`, {
      next: { revalidate: 60 },
      ...options,
    });
    if (!res.ok) return null;
    return res.json();
  } catch {
    return null;
  }
}

export async function fetchProfile(): Promise<Profile | null> {
  return (await fetchApi<Profile>("/profile")) || fallbackProfile;
}

export async function fetchProjects(): Promise<Project[]> {
  return (await fetchApi<Project[]>("/projects")) || fallbackProjects;
}

export async function fetchExperience(): Promise<ExperienceData> {
  return (await fetchApi<ExperienceData>("/experience")) || fallbackExperience;
}

export async function fetchSkills(): Promise<SkillCategory[]> {
  return (await fetchApi<SkillCategory[]>("/skills")) || fallbackSkills;
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  return (await fetchApi<Testimonial[]>("/testimonials")) || fallbackTestimonials;
}

export async function fetchBlogPosts(): Promise<BlogPost[]> {
  return (await fetchApi<BlogPost[]>("/blog")) || [];
}

export async function fetchBlogPost(slug: string): Promise<BlogPost | null> {
  return fetchApi<BlogPost>(`/blog/${slug}`);
}

export async function submitContact(data: ContactForm): Promise<boolean> {
  try {
    const res = await fetch(`${API_URL}/contact`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return res.ok;
  } catch {
    return false;
  }
}
