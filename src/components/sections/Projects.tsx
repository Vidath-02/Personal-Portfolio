"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { projects } from "@/data/projects";
import SectionHeading from "@/components/ui/SectionHeading";
import ProjectCard from "@/components/ui/ProjectCard";

const categories = ["all", "web", "iot", "other"] as const;

export default function Projects() {
  const [filter, setFilter] = useState<string>("all");

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading title="Projects" command="ls projects/" />

        {/* Filter tabs */}
        <div className="flex gap-2 mb-8 font-mono text-xs flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded border transition-all ${
                filter === cat
                  ? "border-matrix-green text-matrix-green bg-matrix-green/10"
                  : "border-border-green text-comment-gray hover:text-matrix-green hover:border-matrix-green/30"
              }`}
            >
              {cat === "all" ? "*" : cat}/
            </button>
          ))}
        </div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="wait">
            {filtered.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
