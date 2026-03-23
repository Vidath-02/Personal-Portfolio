"use client";

import { motion } from "framer-motion";
import type { Project } from "@/types";
import Badge from "./Badge";
import { FiGithub, FiExternalLink, FiFolder } from "react-icons/fi";

interface ProjectCardProps {
  project: Project;
  index: number;
}

function parseTechStack(techStack: string): string[] {
  try {
    return JSON.parse(techStack);
  } catch {
    return techStack.split(",").map((s) => s.trim());
  }
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  const techs = parseTechStack(project.techStack);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="h-full glass bg-white/80 dark:bg-dark-card/80 border border-slate-200 dark:border-white/10 rounded-2xl p-6 flex flex-col border-glow transition-all duration-500 hover:-translate-y-2">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:bg-primary/20 transition-colors">
            <FiFolder size={22} />
          </div>
          <div className="flex gap-3">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                <FiGithub size={18} />
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-primary transition-colors">
                <FiExternalLink size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 space-y-3">
          <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white group-hover:text-primary transition-colors">
            {project.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-slate-400">
            <span className="text-primary font-medium">{project.role}</span>
            <span className="text-slate-600">|</span>
            <span className="font-mono">{project.period}</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {project.description}
          </p>
        </div>

        {/* Tech stack */}
        <div className="flex flex-wrap gap-2 pt-4 mt-4 border-t border-slate-200 dark:border-white/5">
          {techs.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
      </div>
    </motion.div>
  );
}
