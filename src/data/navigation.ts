import type { NavItem } from "@/types";

export const navItems: NavItem[] = [
  { label: "Home", href: "#hero", command: "cd ~" },
  { label: "About", href: "#about", command: "cat about.md" },
  { label: "Experience", href: "#experience", command: "cat experience.log" },
  { label: "Projects", href: "#projects", command: "ls projects/" },
  { label: "Skills", href: "#skills", command: "cat skills.json" },
  { label: "Testimonials", href: "#testimonials", command: "cat reviews.txt" },
  { label: "Contact", href: "#contact", command: "mail vidath" },
];
