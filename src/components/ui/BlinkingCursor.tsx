"use client";

export default function BlinkingCursor({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-block w-2.5 h-5 bg-matrix-green animate-blink ${className}`} />
  );
}
