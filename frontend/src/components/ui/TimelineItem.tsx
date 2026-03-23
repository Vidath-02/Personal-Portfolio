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

export default function TimelineItem({ title, subtitle, period, description, highlights, index }: TimelineItemProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative pl-8 pb-8 border-l border-primary/30 last:pb-0 group"
    >
      {/* Timeline dot with glow */}
      <div className="absolute left-0 top-0 -translate-x-1/2 w-3 h-3 rounded-full bg-primary shadow-lg shadow-primary/50 group-hover:scale-150 transition-transform duration-300" />

      <div className="glass bg-white/60 dark:bg-dark-card/80 border border-slate-200 dark:border-white/10 rounded-xl p-5 ml-4 border-glow transition-all duration-300">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
          <div>
            <h3 className="font-bold font-heading text-slate-900 dark:text-white">{title}</h3>
            <p className="text-primary text-sm font-medium">{subtitle}</p>
          </div>
          <span className="text-xs text-primary/80 whitespace-nowrap bg-primary/10 px-3 py-1 rounded-full border border-primary/20 font-mono">
            {period}
          </span>
        </div>
        {description && (
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3 leading-relaxed">{description}</p>
        )}
        {highlights && highlights.length > 0 && (
          <ul className="space-y-1.5">
            {highlights.map((item, i) => (
              <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex gap-2">
                <span className="text-primary shrink-0 mt-0.5">&#9656;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
}
