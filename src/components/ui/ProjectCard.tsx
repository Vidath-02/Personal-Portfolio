"use client";

import { motion } from "framer-motion";
import type { Project } from "@/types";
import TerminalWindow from "./TerminalWindow";
import { FiGithub, FiExternalLink } from "react-icons/fi";

interface ProjectCardProps {
  project: Project;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      whileHover={{ y: -5 }}
    >
      <TerminalWindow title={`~/projects/${project.id}`}>
        <div className="space-y-3">
          {/* Project title */}
          <div>
            <span className="text-comment-gray">// </span>
            <span className="text-accent-cyan font-bold text-base">
              {project.title}
            </span>
          </div>

          {/* Role and period */}
          <div className="text-xs text-comment-gray">
            <span className="text-matrix-green">{project.role}</span>
            <span className="mx-2">|</span>
            <span>{project.period}</span>
          </div>

          {/* Description */}
          <p className="text-matrix-green-muted text-sm leading-relaxed">
            {project.description}
          </p>

          {/* Tech stack */}
          <div className="flex flex-wrap gap-2 pt-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="text-xs px-2 py-1 rounded border border-border-green text-matrix-green bg-background/50"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="flex gap-4 pt-2 border-t border-border-green">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-comment-gray hover:text-matrix-green transition-colors"
              >
                <FiGithub size={14} />
                <span>source</span>
              </a>
            )}
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-xs text-comment-gray hover:text-accent-cyan transition-colors"
              >
                <FiExternalLink size={14} />
                <span>live</span>
              </a>
            )}
          </div>
        </div>
      </TerminalWindow>
    </motion.div>
  );
}
