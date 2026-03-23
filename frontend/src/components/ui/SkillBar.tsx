"use client";

import { motion } from "framer-motion";

interface SkillBarProps {
  name: string;
  level: number;
  index: number;
}

export default function SkillBar({ name, level, index }: SkillBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm">
        <span className="text-slate-700 dark:text-slate-300 font-medium">{name}</span>
        <span className="text-primary font-mono text-xs">{level}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-200 dark:bg-dark-lighter/50 overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
          className="h-full rounded-full bg-gradient-to-r from-primary to-secondary relative"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary opacity-50 blur-sm" />
        </motion.div>
      </div>
    </div>
  );
}
