"use client";

import { motion } from "framer-motion";

interface TimelineItemProps {
  title: string;
  subtitle: string;
  period: string;
  description?: string;
  highlights?: string[];
  index: number;
}

export default function TimelineItem({
  title,
  subtitle,
  period,
  description,
  highlights,
  index,
}: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-8 border-l border-border-green last:pb-0"
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-0 -translate-x-1/2 w-3 h-3 rounded-full bg-matrix-green shadow-[0_0_8px_rgba(0,255,65,0.5)]" />

      {/* Content */}
      <div className="bg-terminal-bg border border-border-green rounded-lg p-4 overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
          <div>
            <h3 className="text-accent-cyan font-bold font-mono">{title}</h3>
            <p className="text-matrix-green text-sm">{subtitle}</p>
          </div>
          <span className="text-xs text-comment-gray font-mono whitespace-nowrap">
            {period}
          </span>
        </div>

        {description && (
          <p className="text-matrix-green-muted text-sm mb-2">{description}</p>
        )}

        {highlights && highlights.length > 0 && (
          <ul className="space-y-1">
            {highlights.map((item, i) => (
              <li key={i} className="text-sm text-foreground flex gap-2">
                <span className="text-matrix-green shrink-0">$</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}
