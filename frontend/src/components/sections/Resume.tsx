"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import GlitchText from "@/components/ui/GlitchText";
import { FiDownload, FiFileText } from "react-icons/fi";

export default function Resume() {
  return (
    <section id="resume" className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <GlitchText
            text="Download Resume"
            as="h2"
            className="text-2xl md:text-3xl text-matrix-green"
          />

          <p className="text-comment-gray font-mono text-sm max-w-md mx-auto">
            Get a comprehensive overview of my experience, skills, and
            qualifications.
          </p>

          <div className="flex items-center justify-center gap-4">
            <a
              href={profile.resumeUrl}
              download
              className="group flex items-center gap-3 px-6 py-3 rounded-lg border border-matrix-green bg-matrix-green/10 font-mono text-sm text-matrix-green hover:bg-matrix-green/20 transition-all"
            >
              <FiDownload
                size={18}
                className="group-hover:animate-bounce"
              />
              <span>
                <span className="text-accent-cyan">$</span> download
                resume.pdf
              </span>
            </a>

            <a
              href={profile.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-3 rounded-lg border border-border-green font-mono text-sm text-comment-gray hover:text-matrix-green hover:border-matrix-green/30 transition-all"
            >
              <FiFileText size={18} />
              <span>view online</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
