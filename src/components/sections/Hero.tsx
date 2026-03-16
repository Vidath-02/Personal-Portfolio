"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import TerminalWindow from "@/components/ui/TerminalWindow";
import TypingAnimation from "@/components/ui/TypingAnimation";
import MatrixRain from "@/components/ui/MatrixRain";
import { FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-14"
    >
      <MatrixRain />

      <div className="max-w-3xl w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <TerminalWindow title="vidath@portfolio: ~ — bash">
            <TypingAnimation
              lines={profile.terminalLines}
              typingSpeed={40}
              pauseBetweenLines={800}
            />
          </TerminalWindow>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5, duration: 0.5 }}
          className="flex flex-wrap gap-3 mt-6 justify-center sm:justify-start"
        >
          <a
            href={profile.social.github}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-green bg-terminal-bg text-sm font-mono text-comment-gray hover:text-matrix-green hover:border-matrix-green/50 transition-all"
          >
            <FiGithub size={16} />
            <span>github</span>
          </a>
          <a
            href={profile.social.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-border-green bg-terminal-bg text-sm font-mono text-comment-gray hover:text-accent-cyan hover:border-accent-cyan/50 transition-all"
          >
            <FiLinkedin size={16} />
            <span>linkedin</span>
          </a>
          <a
            href={profile.resumeUrl}
            download
            className="flex items-center gap-2 px-4 py-2 rounded-lg border border-matrix-green/30 bg-matrix-green/10 text-sm font-mono text-matrix-green hover:bg-matrix-green/20 transition-all"
          >
            <FiDownload size={16} />
            <span>resume.pdf</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
