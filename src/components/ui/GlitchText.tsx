"use client";

import { cn } from "@/lib/utils";

interface GlitchTextProps {
  text: string;
  className?: string;
  as?: "h1" | "h2" | "h3" | "span" | "p";
}

export default function GlitchText({
  text,
  className,
  as: Tag = "h2",
}: GlitchTextProps) {
  return (
    <Tag
      className={cn("relative inline-block font-mono font-bold", className)}
      data-text={text}
    >
      <span className="relative z-10">{text}</span>
      <span
        className="absolute top-0 left-0 w-full h-full text-accent-cyan opacity-70 animate-glitch"
        aria-hidden="true"
        style={{ clipPath: "inset(0 0 0 0)" }}
      >
        {text}
      </span>
      <span
        className="absolute top-0 left-0 w-full h-full text-accent-red opacity-70"
        aria-hidden="true"
        style={{
          animation: "glitch 2s infinite reverse",
          clipPath: "inset(0 0 0 0)",
        }}
      >
        {text}
      </span>
    </Tag>
  );
}
