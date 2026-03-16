"use client";

import { cn } from "@/lib/utils";

interface TerminalWindowProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
}

export default function TerminalWindow({
  title = "vidath@portfolio: ~",
  children,
  className,
}: TerminalWindowProps) {
  return (
    <div
      className={cn(
        "rounded-lg border border-border-green bg-terminal-bg overflow-hidden relative",
        className
      )}
    >
      {/* Title Bar */}
      <div className="flex items-center gap-2 px-4 py-2.5 bg-[#161b22] border-b border-border-green">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-terminal-dots-red" />
          <div className="w-3 h-3 rounded-full bg-terminal-dots-yellow" />
          <div className="w-3 h-3 rounded-full bg-terminal-dots-green" />
        </div>
        <span className="text-xs text-comment-gray font-mono ml-2">
          {title}
        </span>
      </div>

      {/* Terminal Body */}
      <div className="p-4 font-mono text-sm relative crt-effect">
        {children}
      </div>

      {/* Scanline overlay */}
      <div className="scanline-overlay absolute inset-0 pointer-events-none" />
    </div>
  );
}
