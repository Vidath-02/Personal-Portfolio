"use client";

import { useState, useEffect, useCallback } from "react";
import BlinkingCursor from "./BlinkingCursor";

interface TypingLine {
  command: string;
  output: string;
}

interface TypingAnimationProps {
  lines: TypingLine[];
  typingSpeed?: number;
  pauseBetweenLines?: number;
  loop?: boolean;
}

export default function TypingAnimation({
  lines,
  typingSpeed = 50,
  pauseBetweenLines = 1000,
  loop = true,
}: TypingAnimationProps) {
  const [displayedLines, setDisplayedLines] = useState<
    { command: string; output: string; complete: boolean }[]
  >([]);
  const [currentLineIndex, setCurrentLineIndex] = useState(0);
  const [currentCharIndex, setCurrentCharIndex] = useState(0);
  const [isTypingCommand, setIsTypingCommand] = useState(true);
  const [showCursor, setShowCursor] = useState(true);

  const resetAnimation = useCallback(() => {
    setDisplayedLines([]);
    setCurrentLineIndex(0);
    setCurrentCharIndex(0);
    setIsTypingCommand(true);
  }, []);

  useEffect(() => {
    if (currentLineIndex >= lines.length) {
      if (loop) {
        const timeout = setTimeout(resetAnimation, 3000);
        return () => clearTimeout(timeout);
      }
      return;
    }

    const currentLine = lines[currentLineIndex];

    if (isTypingCommand) {
      if (currentCharIndex < currentLine.command.length) {
        const timeout = setTimeout(() => {
          setDisplayedLines((prev) => {
            const updated = [...prev];
            if (updated.length <= currentLineIndex) {
              updated.push({ command: "", output: "", complete: false });
            }
            updated[currentLineIndex] = {
              ...updated[currentLineIndex],
              command: currentLine.command.slice(0, currentCharIndex + 1),
            };
            return updated;
          });
          setCurrentCharIndex((prev) => prev + 1);
        }, typingSpeed);
        return () => clearTimeout(timeout);
      } else {
        const timeout = setTimeout(() => {
          setDisplayedLines((prev) => {
            const updated = [...prev];
            updated[currentLineIndex] = {
              ...updated[currentLineIndex],
              output: currentLine.output,
              complete: true,
            };
            return updated;
          });
          setIsTypingCommand(false);
        }, 300);
        return () => clearTimeout(timeout);
      }
    } else {
      const timeout = setTimeout(() => {
        setCurrentLineIndex((prev) => prev + 1);
        setCurrentCharIndex(0);
        setIsTypingCommand(true);
      }, pauseBetweenLines);
      return () => clearTimeout(timeout);
    }
  }, [
    currentLineIndex,
    currentCharIndex,
    isTypingCommand,
    lines,
    typingSpeed,
    pauseBetweenLines,
    loop,
    resetAnimation,
  ]);

  return (
    <div className="space-y-1">
      {displayedLines.map((line, index) => (
        <div key={index}>
          <div className="flex items-center gap-2">
            <span className="text-matrix-green">$</span>
            <span className="text-foreground">
              {line.command}
              {index === currentLineIndex && isTypingCommand && showCursor && (
                <BlinkingCursor />
              )}
            </span>
          </div>
          {line.output && (
            <div className="text-matrix-green-muted pl-4 mt-0.5">
              {`> ${line.output}`}
            </div>
          )}
        </div>
      ))}
      {currentLineIndex < lines.length &&
        displayedLines.length <= currentLineIndex && (
          <div className="flex items-center gap-2">
            <span className="text-matrix-green">$</span>
            <BlinkingCursor />
          </div>
        )}
    </div>
  );
}
