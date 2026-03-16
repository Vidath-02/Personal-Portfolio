"use client";

import { motion } from "framer-motion";
import type { Profile } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { FiMapPin, FiMail, FiUser } from "react-icons/fi";

interface AboutProps {
  profile: Profile | null;
}

export default function About({ profile }: AboutProps) {
  if (!profile) return null;

  return (
    <section id="about" className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="About Me" subtitle="Get to know me a little better." />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <GlassCard>
            <div className="space-y-6">
              {profile.bio && (
                <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
                  {profile.bio}
                </p>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-slate-200/50 dark:border-slate-700/30">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-500">
                    <FiUser size={18} />
                  </div>
                  <div>
                    <p className="text-xs text-slate-500 dark:text-slate-500">Name</p>
                    <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                      {profile.name}
                    </p>
                  </div>
                </div>

                {profile.location && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-violet-500/10 flex items-center justify-center text-violet-500">
                      <FiMapPin size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-500">Location</p>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {profile.location}
                      </p>
                    </div>
                  </div>
                )}

                {profile.email && (
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/10 flex items-center justify-center text-cyan-500">
                      <FiMail size={18} />
                    </div>
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-500">Email</p>
                      <p className="text-sm font-medium text-slate-700 dark:text-slate-300">
                        {profile.email}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
