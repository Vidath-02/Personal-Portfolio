"use client";

import { motion } from "framer-motion";
import GlassCard from "./GlassCard";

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
      className="relative pl-8 pb-8 border-l-2 border-indigo-500/30 last:pb-0"
    >
      <div className="absolute left-0 top-0 -translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/30" />
      <GlassCard hover={false} className="ml-2">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 mb-2">
          <div>
            <h3 className="font-bold font-heading text-slate-900 dark:text-white">{title}</h3>
            <p className="text-indigo-500 text-sm font-medium">{subtitle}</p>
          </div>
          <span className="text-xs text-slate-500 dark:text-slate-400 whitespace-nowrap bg-indigo-500/10 px-2 py-1 rounded-full">
            {period}
          </span>
        </div>
        {description && (
          <p className="text-sm text-slate-600 dark:text-slate-400 mb-3">{description}</p>
        )}
        {highlights && highlights.length > 0 && (
          <ul className="space-y-1.5">
            {highlights.map((item, i) => (
              <li key={i} className="text-sm text-slate-600 dark:text-slate-300 flex gap-2">
                <span className="text-indigo-500 shrink-0 mt-1">&#8226;</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}
      </GlassCard>
    </motion.div>
  );
}
