"use client";

import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function GlassCard({ children, className, hover = true }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass bg-white/10 dark:bg-slate-900/30 border border-white/20 dark:border-slate-700/30 rounded-2xl shadow-xl shadow-indigo-500/5 p-6 transition-all duration-300",
        hover && "hover:shadow-2xl hover:shadow-indigo-500/10 hover:-translate-y-1 hover:border-white/30 dark:hover:border-slate-600/40",
        className
      )}
    >
      {children}
    </div>
  );
}
