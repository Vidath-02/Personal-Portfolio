"use client";

import { motion } from "framer-motion";
import type { Project } from "@/types";
import GlassCard from "./GlassCard";
import Badge from "./Badge";
import { FiGithub, FiExternalLink } from "react-icons/fi";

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <GlassCard className="h-full flex flex-col">
        <div className="flex-1 space-y-3">
          <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white">
            {project.title}
          </h3>
          <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <span className="text-indigo-500 font-medium">{project.role}</span>
            <span>|</span>
            <span>{project.period}</span>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-1.5 pt-1">
            {techs.map((tech) => (
              <Badge key={tech}>{tech}</Badge>
            ))}
          </div>
        </div>
        <div className="flex gap-4 pt-4 mt-4 border-t border-slate-200/50 dark:border-slate-700/30">
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-indigo-500 transition-colors">
              <FiGithub size={14} /> Source
            </a>
          )}
          {project.liveUrl && (
            <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 text-xs text-slate-500 hover:text-cyan-500 transition-colors">
              <FiExternalLink size={14} /> Live
            </a>
          )}
        </div>
      </GlassCard>
    </motion.div>
  );
}
