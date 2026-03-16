import type { SkillCategory } from "@/types";

export const skillCategories: SkillCategory[] = [
  {
    category: "Languages",
    skills: [
      { name: "GoLang", level: 80 },
      { name: "Python", level: 85 },
      { name: "Java", level: 80 },
      { name: "JavaScript", level: 75 },
      { name: "HTML/CSS", level: 85 },
    ],
  },
  {
    category: "Frameworks",
    skills: [
      { name: "Spring Boot", level: 80 },
      { name: "React", level: 75 },
      { name: "Flask", level: 70 },
      { name: "TestNG", level: 75 },
      { name: "Selenium", level: 75 },
      { name: "JUnit", level: 70 },
    ],
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "Docker", level: 70 },
      { name: "Git/GitHub", level: 85 },
      { name: "Jira", level: 80 },
      { name: "Postman", level: 80 },
      { name: "JMeter", level: 70 },
    ],
  },
  {
    category: "Testing & QA",
    skills: [
      { name: "Test Automation", level: 80 },
      { name: "Appium", level: 70 },
      { name: "Performance Testing", level: 75 },
      { name: "Agile/Scrum", level: 80 },
    ],
  },
];
