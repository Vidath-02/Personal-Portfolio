"use client";

import type { ExperienceData } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import TimelineItem from "@/components/ui/TimelineItem";

interface ExperienceProps {
  data: ExperienceData;
}

function parseHighlights(highlights: string): string[] {
  if (!highlights) return [];
  try {
    return JSON.parse(highlights);
  } catch {
    return highlights
      .split("\n")
      .map((s) => s.trim())
      .filter(Boolean);
  }
}

export default function Experience({ data }: ExperienceProps) {
  const { experience, education } = data;

  if (!experience.length && !education.length) return null;

  return (
    <section id="experience" className="py-24 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading
          title="Experience"
          subtitle="My professional journey and education"
        />

        {/* Work Experience */}
        {experience.length > 0 && (
          <div className="mb-16">
            <h3 className="text-lg font-semibold text-primary font-heading mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-primary/50" />
              Work Experience
            </h3>
            <div>
              {experience.map((exp, index) => (
                <TimelineItem
                  key={exp.id}
                  title={exp.company}
                  subtitle={exp.role}
                  period={exp.period}
                  description={exp.description}
                  highlights={parseHighlights(exp.highlights)}
                  index={index}
                />
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div>
            <h3 className="text-lg font-semibold text-primary font-heading mb-8 flex items-center gap-3">
              <span className="h-px w-8 bg-primary/50" />
              Education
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
        )}
      </div>
    </section>
  );
}
