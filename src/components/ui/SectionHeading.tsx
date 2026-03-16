"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  command?: string;
  className?: string;
}

export default function SectionHeading({
  title,
  command,
  className,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn("mb-12", className)}
    >
      {command && (
        <div className="text-sm text-comment-gray font-mono mb-1">
          <span className="text-matrix-green">$</span> {command}
        </div>
      )}
      <h2 className="text-2xl md:text-3xl font-bold font-mono text-matrix-green">
        <span className="text-accent-cyan">&gt;</span> {title}
      </h2>
      <div className="mt-2 h-px bg-gradient-to-r from-matrix-green/50 to-transparent max-w-xs" />
    </motion.div>
  );
}
