"use client";

import { motion } from "framer-motion";
import type { Profile } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import { FiMapPin, FiMail, FiUser, FiPhone } from "react-icons/fi";

interface AboutProps {
  profile: Profile | null;
}

const stats = [
  { label: "Companies", value: "2+" },
  { label: "Projects", value: "5+" },
  { label: "Technologies", value: "15+" },
];

export default function About({ profile }: AboutProps) {
  if (!profile) return null;

  const infoItems = [
    { icon: <FiUser size={18} />, label: "Name", value: profile.name },
    { icon: <FiMapPin size={18} />, label: "Location", value: profile.location },
    { icon: <FiMail size={18} />, label: "Email", value: profile.email },
    { icon: <FiPhone size={18} />, label: "Phone", value: profile.phone },
  ].filter(item => item.value);

  return (
    <section id="about" className="py-24 px-4 sm:px-6 relative">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="About Me" subtitle="Get to know me a little better" />

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
          {/* Left: Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-3 space-y-6"
          >
            <p className="text-slate-600 dark:text-slate-400 leading-relaxed">
              {profile.bio}
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="text-center p-4 rounded-xl bg-white/60 dark:bg-dark-card/80 border border-slate-200 dark:border-white/10"
                >
                  <div className="text-2xl font-bold text-primary font-mono">{stat.value}</div>
                  <div className="text-xs text-slate-400 mt-1">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right: Info cards */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-2 space-y-3"
          >
            {infoItems.map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/60 dark:bg-dark-card/80 border border-slate-200 dark:border-white/10 border-glow transition-all duration-300"
              >
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs text-slate-500">{item.label}</p>
                  <p className="text-sm font-medium text-slate-900 dark:text-white">{item.value}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
