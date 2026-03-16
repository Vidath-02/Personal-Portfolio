"use client";

import { motion } from "framer-motion";
import type { Profile } from "@/types";
import GradientText from "@/components/ui/GradientText";
import Button from "@/components/ui/Button";
import FloatingShape from "@/components/ui/FloatingShape";
import { FiDownload, FiFileText } from "react-icons/fi";

interface ResumeProps {
  profile: Profile | null;
}

export default function Resume({ profile }: ResumeProps) {
  if (!profile?.resumeUrl) return null;

  return (
    <section id="resume" className="py-20 px-4 sm:px-6 relative overflow-hidden">
      <FloatingShape color="violet" size="md" className="-left-32 top-0 opacity-20" />
      <FloatingShape color="cyan" size="sm" className="-right-16 bottom-0 opacity-20" />

      <div className="max-w-4xl mx-auto text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <GradientText as="h2" className="text-3xl md:text-4xl font-bold font-heading">
            Download Resume
          </GradientText>

          <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Get a comprehensive overview of my experience, skills, and
            qualifications.
          </p>

          <div className="flex items-center justify-center gap-4 pt-2">
            <Button variant="primary" href={profile.resumeUrl}>
              <FiDownload size={18} />
              Download PDF
            </Button>

            <Button variant="secondary" href={profile.resumeUrl}>
              <FiFileText size={18} />
              View Online
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
