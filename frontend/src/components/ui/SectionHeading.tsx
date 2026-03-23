"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  className?: string;
}

export default function SectionHeading({ title, subtitle, className }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className={cn("text-center mb-16", className)}
    >
      <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 dark:text-white">
        {title}
        <span className="text-primary">.</span>
      </h2>
      {subtitle && (
        <p className="mt-3 text-slate-500 dark:text-slate-400 max-w-lg mx-auto">
          {subtitle}
        </p>
      )}
      <div className="mt-4 mx-auto h-[2px] w-20 gradient-line rounded-full" />
    </motion.div>
  );
}
