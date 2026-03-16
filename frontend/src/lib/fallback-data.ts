import type { Profile, Project, ExperienceData, SkillCategory, Testimonial } from "@/types";

export const fallbackProfile: Profile = {
  id: 1,
  name: "Vidath Kumarasiri",
  title: "Software Engineer | Automation Engineer",
  location: "Kadawatha, Sri Lanka",
  email: "vidathkumarasiri02@gmail.com",
  phone: "+94764662639",
  bio: "Undergraduate Software Engineering student currently training as an Automation Engineer at IFS, building and re-architecting enterprise-level Web, Windows, and Android automation frameworks using Katalon Studio. Experienced in CI/CD pipeline engineering with Jenkins, cloud testing via BrowserStack, and leading automation teams. Backed by a Software Engineering internship at PickMe, delivering GoLang rate limiters, API optimization, and Appium-based automation. Skilled in Python, Java, Spring Boot, and Agile workflows — driven by a passion for software quality and scalable test automation.",
  resumeUrl: "",
  githubUrl: "https://github.com/Vidath-02",
  linkedinUrl: "https://linkedin.com/in/vidathkumarasiri",
  avatarUrl: "",
};

export const fallbackProjects: Project[] = [
  {
    id: 1,
    title: "Smart Agriculture System",
    description: "A smart agriculture system that leverages the Internet of Things (IoT) for real-time farm data collection, Python-based machine learning for yield prediction, and a React.js front-end for interactive insights. Deployed on the cloud with Docker for scalability.",
    techStack: '["IoT","Python ML","React.js","Docker"]',
    category: "iot",
    githubUrl: "",
    liveUrl: "",
    imageUrl: "",
    featured: true,
    role: "Team Lead & Back End Developer",
    period: "Dec 2024 - Present",
    sortOrder: 1,
  },
  {
    id: 2,
    title: "Yield Pro",
    description: "A farm management platform built with Python Flask, React, and Docker. It features yield assessment, predictive pricing, and an advertising platform, helping farmers optimize planning, pricing, and sales efficiently.",
    techStack: '["Python Flask","React","Docker","PostgreSQL"]',
    category: "web",
    githubUrl: "",
    liveUrl: "",
    imageUrl: "",
    featured: true,
    role: "Team Leader & Back End Developer",
    period: "Sep 2023 - April 2024",
    sortOrder: 2,
  },
  {
    id: 3,
    title: "Flix Nest Movies",
    description: "Led a team to develop Flix Nest, a website for purchasing and exploring movies. Designed the Movie Shop and Content Page, while managing project planning and execution.",
    techStack: '["HTML","CSS","JavaScript","Java"]',
    category: "web",
    githubUrl: "",
    liveUrl: "",
    imageUrl: "",
    featured: false,
    role: "Team Leader & Full Stack Developer",
    period: "May 2023 - July 2023",
    sortOrder: 3,
  },
];

export const fallbackExperience: ExperienceData = {
  experience: [
    {
      id: 1,
      company: "IFS",
      role: "Undergraduate Trainee — Automation Engineer",
      period: "April 2025 - Present",
      description: "Building and re-architecting enterprise-level Web, Windows, and Android automation frameworks using Katalon Studio. Leading the automation team and engineering CI/CD pipelines with Jenkins.",
      highlights: '["Designed and implemented web, Windows, and Android automation frameworks using Katalon Studio","Independently re-architected existing Katalon automation frameworks for Windows and Android platforms","Designed and implemented a complete Jenkins CI/CD pipeline for Katalon Automation","Built end-to-end automated pipeline: downloading builds, executing tests, generating reports, resetting environments","Integrated BrowserStack for cloud-based cross-device testing","Developed automated database reset scripts for test environment maintenance","Currently leading the Katalon automation team, managing workload distribution and technical direction","Planning iOS automation implementation and Jenkins-BrowserStack integration"]',
      sortOrder: 1,
    },
    {
      id: 2,
      company: "Pick Me",
      role: "Software Engineer Intern",
      period: "Aug 2024 - Feb 2025",
      description: "Worked in an Agile environment developing and optimizing large-scale ride-hailing platform services.",
      highlights: '["Led Wallet API re-architecture for improved performance and scalability","Developed a high-performance rate limiter in GoLang","Built Spring Boot application for TiDB migration and performance testing","Resolved critical Finance Portal bugs","Developed Appium-based automation for competitor price scraping","Used Jira for Agile development and team collaboration"]',
      sortOrder: 2,
    },
  ],
  education: [
    {
      id: 1,
      institution: "University of Westminster",
      degree: "BEng Software Engineering",
      period: "Jan 2023 - Present",
      sortOrder: 1,
    },
    {
      id: 2,
      institution: "Informatics Institute of Technology",
      degree: "Foundation Certificate in Higher Education with Distinction",
      period: "May 2022 - Dec 2022",
      sortOrder: 2,
    },
    {
      id: 3,
      institution: "ESOFT Metro Campus",
      degree: "Level 3 Diploma in Management",
      period: "Jul 2024 - Dec 2024",
      sortOrder: 3,
    },
  ],
};

export const fallbackSkills: SkillCategory[] = [
  {
    id: 1, name: "Programming Languages", sortOrder: 1,
    skills: [
      { id: 1, categoryId: 1, name: "Python", level: 85, sortOrder: 1 },
      { id: 2, categoryId: 1, name: "Java", level: 80, sortOrder: 2 },
      { id: 3, categoryId: 1, name: "GoLang", level: 80, sortOrder: 3 },
      { id: 4, categoryId: 1, name: "HTML/CSS", level: 85, sortOrder: 4 },
      { id: 5, categoryId: 1, name: "JavaScript", level: 75, sortOrder: 5 },
    ],
  },
  {
    id: 2, name: "Automation & QA", sortOrder: 2,
    skills: [
      { id: 6, categoryId: 2, name: "Katalon Studio", level: 85, sortOrder: 1 },
      { id: 7, categoryId: 2, name: "Selenium", level: 80, sortOrder: 2 },
      { id: 8, categoryId: 2, name: "TestNG", level: 75, sortOrder: 3 },
      { id: 9, categoryId: 2, name: "JUnit", level: 70, sortOrder: 4 },
      { id: 10, categoryId: 2, name: "Appium", level: 75, sortOrder: 5 },
    ],
  },
  {
    id: 3, name: "CI/CD & Cloud", sortOrder: 3,
    skills: [
      { id: 11, categoryId: 3, name: "Jenkins", level: 80, sortOrder: 1 },
      { id: 12, categoryId: 3, name: "Git/GitHub", level: 85, sortOrder: 2 },
      { id: 13, categoryId: 3, name: "BrowserStack", level: 75, sortOrder: 3 },
      { id: 14, categoryId: 3, name: "Docker", level: 70, sortOrder: 4 },
    ],
  },
  {
    id: 4, name: "Frameworks & Tools", sortOrder: 4,
    skills: [
      { id: 15, categoryId: 4, name: "Spring Boot", level: 80, sortOrder: 1 },
      { id: 16, categoryId: 4, name: "React", level: 75, sortOrder: 2 },
      { id: 17, categoryId: 4, name: "Flask", level: 70, sortOrder: 3 },
      { id: 18, categoryId: 4, name: "Jira", level: 80, sortOrder: 4 },
      { id: 19, categoryId: 4, name: "JMeter", level: 70, sortOrder: 5 },
      { id: 20, categoryId: 4, name: "Postman", level: 80, sortOrder: 6 },
    ],
  },
];

export const fallbackTestimonials: Testimonial[] = [
  {
    id: 1,
    name: "Shehan Perera",
    role: "Lead Software Engineer Quality Assurance",
    company: "IFS",
    content: "Vidath has shown exceptional initiative in building and re-architecting our automation frameworks. His ability to independently plan and execute complex CI/CD pipelines and lead the automation team demonstrates maturity well beyond his experience level.",
    avatarUrl: "",
    sortOrder: 1,
  },
  {
    id: 2,
    name: "Isuru Dewasurendra",
    role: "Associate Architect",
    company: "Pick Me",
    content: "Vidath consistently demonstrated strong technical skills and a proactive approach during his internship. His work on the Wallet API re-architecture and rate limiter implementation showed remarkable initiative for an intern.",
    avatarUrl: "",
    sortOrder: 2,
  },
  {
    id: 3,
    name: "Nimsara Binowan Perera",
    role: "Software Engineer",
    company: "LOIT Rajagiriya",
    content: "An excellent team player with strong problem-solving abilities. Vidath's dedication to quality and his ability to quickly adapt to new technologies make him a valuable addition to any development team.",
    avatarUrl: "",
    sortOrder: 3,
  },
];
