"use client";

import { experiences, education } from "@/data/experience";
import SectionHeading from "@/components/ui/SectionHeading";
import TimelineItem from "@/components/ui/TimelineItem";

export default function Experience() {
  return (
    <section id="experience" className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Experience" command="cat experience.log" />

        {/* Work Experience */}
        <div className="mb-12">
          <h3 className="text-sm text-comment-gray font-mono mb-6">
            <span className="text-matrix-green">$</span> grep --section=&quot;work&quot;
          </h3>
          <div>
            {experiences.map((exp, index) => (
              <TimelineItem
                key={exp.id}
                title={exp.company}
                subtitle={exp.role}
                period={exp.period}
                description={exp.description}
                highlights={exp.highlights}
                index={index}
              />
            ))}
          </div>
        </div>

        {/* Education */}
        <div>
          <h3 className="text-sm text-comment-gray font-mono mb-6">
            <span className="text-matrix-green">$</span> grep --section=&quot;education&quot;
          </h3>
          <div>
            {education.map((edu, index) => (
              <TimelineItem
                key={edu.id}
                title={edu.institution}
                subtitle={edu.degree}
                period={edu.period}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
