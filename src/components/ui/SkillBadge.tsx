"use client";

import { motion } from "framer-motion";

interface SkillBadgeProps {
  name: string;
  level: number;
  index: number;
}

export default function SkillBadge({ name, level, index }: SkillBadgeProps) {
  const filled = Math.round(level / 10);
  const empty = 10 - filled;
  const bar = "\u2588".repeat(filled) + "\u2591".repeat(empty);

  return (
    <motion.div
      initial={{ opacity: 0, x: -10 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, delay: index * 0.05 }}
      className="font-mono text-sm flex items-center gap-3"
    >
      <span className="text-accent-cyan w-32 sm:w-40 truncate">{name}</span>
      <span className="text-matrix-green hidden sm:inline">[{bar}]</span>
      <span className="text-comment-gray text-xs">{level}%</span>
    </motion.div>
  );
}
