"use client";

import { motion } from "framer-motion";
import type { Profile } from "@/types";
import Button from "@/components/ui/Button";
import { FiDownload, FiFileText } from "react-icons/fi";

interface ResumeProps {
  profile: Profile | null;
}

export default function Resume({ profile }: ResumeProps) {
  if (!profile?.resumeUrl) return null;

  return (
    <section id="resume" className="py-24 px-4 sm:px-6 relative overflow-hidden">
      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="glass bg-white/60 dark:bg-dark-card/80 border border-primary/20 rounded-2xl p-12 glow"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-heading text-slate-900 dark:text-white mb-4">
            Download Resume<span className="text-primary">.</span>
          </h2>

          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8">
            Get a comprehensive overview of my experience, skills, and qualifications.
          </p>

          <div className="flex items-center justify-center gap-4">
            <Button variant="primary" href={profile.resumeUrl} size="lg">
              <FiDownload size={18} />
              Download PDF
            </Button>

            <Button variant="secondary" href={profile.resumeUrl} size="lg">
              <FiFileText size={18} />
              View Online
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
