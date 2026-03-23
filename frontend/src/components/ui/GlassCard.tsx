"use client";

import { cn } from "@/lib/utils";

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export default function GlassCard({ children, className, hover = true, glow = false }: GlassCardProps) {
  return (
    <div
      className={cn(
        "glass bg-white/80 dark:bg-dark-card/80 border border-slate-200/50 dark:border-white/10 rounded-2xl p-6 transition-all duration-500",
        hover && "hover:-translate-y-1 border-glow",
        glow && "glow",
        className
      )}
    >
      {children}
    </div>
  );
}
