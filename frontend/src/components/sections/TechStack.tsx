"use client";

import { motion } from "framer-motion";
import { skillCategories } from "@/data/skills";
import SectionHeading from "@/components/ui/SectionHeading";
import SkillBadge from "@/components/ui/SkillBadge";
import TerminalWindow from "@/components/ui/TerminalWindow";

export default function TechStack() {
  return (
    <section id="skills" className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Tech Stack" command="cat skills.json" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
            >
              <TerminalWindow title={`~/skills/${category.category.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="mb-3">
                  <span className="text-comment-gray">// </span>
                  <span className="text-accent-cyan font-bold">
                    {category.category}
                  </span>
                </div>
                <div className="space-y-2">
                  {category.skills.map((skill, skillIndex) => (
                    <SkillBadge
                      key={skill.name}
                      name={skill.name}
                      level={skill.level}
                      index={skillIndex}
                    />
                  ))}
                </div>
              </TerminalWindow>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
