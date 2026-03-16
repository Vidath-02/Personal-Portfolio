"use client";

import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { FiAward } from "react-icons/fi";

const certificates = [
  {
    title: "Programming Foundations: Software Testing/QA",
    issuer: "LinkedIn Learning",
  },
  {
    title: "Test Automation Foundations",
    issuer: "LinkedIn Learning",
  },
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Certificates"
          subtitle="Professional certifications and courses."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <GlassCard className="h-full flex items-start gap-4">
                <div className="w-12 h-12 shrink-0 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center text-indigo-500">
                  <FiAward size={22} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white leading-snug">
                    {cert.title}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {cert.issuer}
                  </p>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
