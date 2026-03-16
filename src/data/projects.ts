import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "smart-agriculture",
    title: "Smart Agriculture System",
    description:
      "A smart agriculture system leveraging IoT for real-time farm data collection, Python-based machine learning for yield prediction, and a React.js front-end for interactive insights. Deployed on the cloud with Docker for scalability.",
    techStack: ["React.js", "Python", "IoT", "Machine Learning", "Docker"],
    category: "iot",
    featured: true,
    role: "Team Lead & Back End Developer",
    period: "Dec 2024 - Present",
  },
  {
    id: "yield-pro",
    title: "Yield Pro",
    description:
      "A farm management platform built with Python Flask, React, and Docker. Features yield assessment, predictive pricing, and an advertising platform, helping farmers optimize planning, pricing, and sales efficiently.",
    techStack: ["Python", "Flask", "React", "Docker", "PostgreSQL"],
    category: "web",
    featured: true,
    role: "Team Leader & Back End Developer",
    period: "Sep 2023 - April 2024",
  },
  {
    id: "flix-nest",
    title: "Flix Nest Movies",
    description:
      "A website for purchasing and exploring movies. Designed the Movie Shop and Content Page while managing project planning and execution as team leader.",
    techStack: ["HTML", "CSS", "JavaScript", "Java"],
    category: "web",
    featured: true,
    role: "Team Leader & Full Stack Developer",
    period: "May 2023 - July 2023",
  },
];
