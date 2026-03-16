"use client";

import { cn } from "@/lib/utils";

interface FloatingShapeProps {
  className?: string;
  color?: "indigo" | "violet" | "cyan";
  size?: "sm" | "md" | "lg";
}

const colorMap = {
  indigo: "from-indigo-500/30 to-violet-500/30",
  violet: "from-violet-500/30 to-purple-500/30",
  cyan: "from-cyan-500/30 to-blue-500/30",
};

const sizeMap = {
  sm: "w-32 h-32",
  md: "w-64 h-64",
  lg: "w-96 h-96",
};

export default function FloatingShape({ className, color = "indigo", size = "md" }: FloatingShapeProps) {
  return (
    <div
      className={cn(
        "absolute rounded-full blur-3xl bg-gradient-to-r pointer-events-none",
        colorMap[color],
        sizeMap[size],
        className
      )}
      aria-hidden="true"
    />
  );
}
