"use client";

import { motion } from "framer-motion";
import type { SkillCategory } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillBar from "@/components/ui/SkillBar";

interface TechStackProps {
  skills: SkillCategory[];
}

export default function TechStack({ skills }: TechStackProps) {
  if (!skills.length) return null;

  return (
    <section id="skills" className="py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Tech Stack"
          subtitle="Technologies and tools I work with"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skills.map((category, catIndex) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="glass bg-white/60 dark:bg-dark-card/80 border border-slate-200 dark:border-white/10 rounded-2xl p-6 border-glow transition-all duration-500 hover:-translate-y-1"
            >
              <h3 className="text-lg font-bold font-heading text-slate-900 dark:text-white mb-6 flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-primary shadow-lg shadow-primary/50" />
                {category.name}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skill.id}
                    name={skill.name}
                    level={skill.level}
                    index={skillIndex}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
