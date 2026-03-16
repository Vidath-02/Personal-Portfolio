import type { Profile, Project, ExperienceData, SkillCategory, Testimonial } from "@/types";

export const fallbackProfile: Profile = {
  id: 1,
  name: "Vidath Kumarasiri",
  title: "Software Engineer",
  location: "Kadawatha, Sri Lanka",
  email: "vidathkumarasiri02@gmail.com",
  phone: "+94764662639",
  bio: "Dynamic Software Engineer with hands-on experience in an Agile environment developing large-scale applications using GoLang and Spring Boot. Passionate about building performant systems, test automation, and software quality assurance. Team leader with a track record of delivering successful projects.",
  resumeUrl: "",
  githubUrl: "https://github.com/vidathkumarasiri",
  linkedinUrl: "https://linkedin.com/in/vidathkumarasiri",
  avatarUrl: "",
};

export const fallbackProjects: Project[] = [
  {
    id: 1,
    title: "Smart Agriculture System",
    description: "An IoT-based smart agriculture monitoring and management system with machine learning predictions for crop health and yield optimization.",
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
    description: "A comprehensive crop yield prediction and management platform using machine learning for accurate agricultural forecasting.",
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
    description: "A movie browsing and discovery web application with dynamic content rendering and responsive design.",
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
      company: "Pick Me",
      role: "Software Engineer Intern",
      period: "Aug 2024 - Feb 2025",
      description: "Worked in an Agile environment developing and optimizing large-scale ride-hailing platform services.",
      highlights: '["Led Wallet API re-architecture for improved performance and scalability","Developed a high-performance rate limiter in GoLang","Built Spring Boot application for TiDB migration and performance testing","Resolved critical Finance Portal bugs","Developed Appium-based automation for competitor price scraping","Used Jira for Agile development and team collaboration"]',
      sortOrder: 1,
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
      degree: "Foundation Certificate with Distinction",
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
    id: 1, name: "Languages", sortOrder: 1,
    skills: [
      { id: 1, categoryId: 1, name: "GoLang", level: 80, sortOrder: 1 },
      { id: 2, categoryId: 1, name: "Python", level: 85, sortOrder: 2 },
      { id: 3, categoryId: 1, name: "Java", level: 80, sortOrder: 3 },
      { id: 4, categoryId: 1, name: "JavaScript", level: 75, sortOrder: 4 },
      { id: 5, categoryId: 1, name: "HTML/CSS", level: 85, sortOrder: 5 },
    ],
  },
  {
    id: 2, name: "Frameworks", sortOrder: 2,
    skills: [
      { id: 6, categoryId: 2, name: "Spring Boot", level: 80, sortOrder: 1 },
      { id: 7, categoryId: 2, name: "React", level: 75, sortOrder: 2 },
      { id: 8, categoryId: 2, name: "Flask", level: 70, sortOrder: 3 },
      { id: 9, categoryId: 2, name: "TestNG", level: 75, sortOrder: 4 },
      { id: 10, categoryId: 2, name: "Selenium", level: 75, sortOrder: 5 },
      { id: 11, categoryId: 2, name: "JUnit", level: 70, sortOrder: 6 },
    ],
  },
  {
    id: 3, name: "Tools & Platforms", sortOrder: 3,
    skills: [
      { id: 12, categoryId: 3, name: "Docker", level: 70, sortOrder: 1 },
      { id: 13, categoryId: 3, name: "Git/GitHub", level: 85, sortOrder: 2 },
      { id: 14, categoryId: 3, name: "Jira", level: 80, sortOrder: 3 },
      { id: 15, categoryId: 3, name: "Postman", level: 80, sortOrder: 4 },
      { id: 16, categoryId: 3, name: "JMeter", level: 70, sortOrder: 5 },
    ],
  },
  {
    id: 4, name: "Testing & QA", sortOrder: 4,
    skills: [
      { id: 17, categoryId: 4, name: "Test Automation", level: 80, sortOrder: 1 },
      { id: 18, categoryId: 4, name: "Appium", level: 70, sortOrder: 2 },
      { id: 19, categoryId: 4, name: "Performance Testing", level: 75, sortOrder: 3 },
      { id: 20, categoryId: 4, name: "Agile/Scrum", level: 80, sortOrder: 4 },
    ],
  },
];

export const fallbackTestimonials: Testimonial[] = [
  {
    id: 1,
    name: "Isuru Dewasurendra",
    role: "Associate Architect",
    company: "Pick Me",
    content: "Vidath consistently demonstrated strong technical skills and a proactive approach during his internship. His work on the Wallet API re-architecture and rate limiter implementation showed remarkable initiative for an intern.",
    avatarUrl: "",
    sortOrder: 1,
  },
  {
    id: 2,
    name: "Nimsara Binowan Perera",
    role: "Software Engineer",
    company: "LOIT Rajagiriya",
    content: "An excellent team player with strong problem-solving abilities. Vidath's dedication to quality and his ability to quickly adapt to new technologies make him a valuable addition to any development team.",
    avatarUrl: "",
    sortOrder: 2,
  },
];
