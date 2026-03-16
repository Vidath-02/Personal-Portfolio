import type { Experience } from "@/types";

export const experiences: Experience[] = [
  {
    id: "pickme",
    company: "Pick Me",
    role: "Software Engineer Intern",
    period: "Aug 2024 - Feb 2025",
    description:
      "Worked in an Agile environment developing and optimizing large-scale ride-hailing platform services.",
    highlights: [
      "Led Wallet API re-architecture for improved performance and scalability",
      "Developed a high-performance rate limiter in GoLang for API request control",
      "Built Spring Boot application for TiDB migration and conducted performance tests on FGL database",
      "Resolved critical Finance Portal bugs improving stability and functionality",
      "Developed Appium-based automation system to scrape ride fare data from competitors",
      "Used Jira for Agile development, issue tracking, and team collaboration",
    ],
  },
];

export const education = [
  {
    id: "westminster",
    institution: "University of Westminster",
    degree: "BEng, Software Engineering",
    period: "Jan 2023 - Present",
  },
  {
    id: "iit",
    institution: "Informatics Institute of Technology",
    degree: "Foundation Certificate in Higher Education with Distinction",
    period: "May 2022 - Dec 2022",
  },
  {
    id: "esoft",
    institution: "ESOFT Metro Campus",
    degree: "Level 3 Diploma in Management",
    period: "Jul 2024 - Dec 2024",
  },
];
