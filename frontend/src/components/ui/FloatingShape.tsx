"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface FloatingShapeProps {
  className?: string;
  shape?: "circle" | "hexagon" | "triangle" | "ring" | "dot";
  size?: number;
  delay?: number;
  duration?: number;
  opacity?: number;
}

export default function FloatingShape({
  className,
  shape = "circle",
  size = 60,
  delay = 0,
  duration = 20,
  opacity = 0.1,
}: FloatingShapeProps) {
  const shapes: Record<string, React.ReactNode> = {
    circle: (
      <div
        className="rounded-full border border-primary/20"
        style={{ width: size, height: size }}
      />
    ),
    hexagon: (
      <svg width={size} height={size} viewBox="0 0 100 100">
        <polygon
          points="50,2 95,25 95,75 50,98 5,75 5,25"
          fill="none"
          stroke="rgba(249,115,22,0.2)"
          strokeWidth="1.5"
        />
      </svg>
    ),
    triangle: (
      <svg width={size} height={size} viewBox="0 0 100 100">
        <polygon
          points="50,5 95,95 5,95"
          fill="none"
          stroke="rgba(249,115,22,0.15)"
          strokeWidth="1.5"
        />
      </svg>
    ),
    ring: (
      <div
        className="rounded-full border-2 border-primary/15"
        style={{ width: size, height: size }}
      />
    ),
    dot: (
      <div
        className="rounded-full bg-primary/20"
        style={{ width: size * 0.3, height: size * 0.3 }}
      />
    ),
  };

  return (
    <motion.div
      className={cn("absolute pointer-events-none", className)}
      style={{ opacity }}
      animate={{
        y: [0, -30, 0],
        x: [0, 15, 0],
        rotate: [0, 180, 360],
      }}
      transition={{
        duration,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
      aria-hidden="true"
    >
      {shapes[shape]}
    </motion.div>
  );
}

export function ParticleField() {
  const particles = [
    { shape: "hexagon" as const, size: 50, className: "top-[10%] left-[5%]", delay: 0, duration: 25 },
    { shape: "triangle" as const, size: 40, className: "top-[20%] right-[10%]", delay: 3, duration: 22 },
    { shape: "ring" as const, size: 70, className: "top-[60%] left-[8%]", delay: 5, duration: 28 },
    { shape: "circle" as const, size: 30, className: "top-[40%] right-[5%]", delay: 2, duration: 20 },
    { shape: "hexagon" as const, size: 35, className: "top-[80%] left-[15%]", delay: 7, duration: 24 },
    { shape: "dot" as const, size: 60, className: "top-[15%] left-[40%]", delay: 1, duration: 18 },
    { shape: "triangle" as const, size: 45, className: "top-[70%] right-[15%]", delay: 4, duration: 26 },
    { shape: "ring" as const, size: 55, className: "top-[50%] left-[50%]", delay: 6, duration: 30 },
    { shape: "dot" as const, size: 40, className: "top-[30%] left-[70%]", delay: 8, duration: 22 },
    { shape: "hexagon" as const, size: 25, className: "top-[90%] right-[30%]", delay: 3, duration: 20 },
  ];

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Ambient glow orbs */}
      <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-secondary/5 rounded-full blur-[120px]" />

      {/* Geometric particles */}
      {particles.map((p, i) => (
        <FloatingShape key={i} {...p} opacity={0.12} />
      ))}
    </div>
  );
}
