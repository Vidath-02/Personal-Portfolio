"use client";

import { motion } from "framer-motion";
import type { Testimonial } from "@/types";
import SectionHeading from "@/components/ui/SectionHeading";
import { FiMessageCircle } from "react-icons/fi";

interface TestimonialsProps {
  testimonials: Testimonial[];
}

export default function Testimonials({ testimonials }: TestimonialsProps) {
  if (!testimonials.length) return null;

  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <SectionHeading
          title="Testimonials"
          subtitle="What people say about working with me"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className="group"
            >
              <div className="h-full glass bg-white/60 dark:bg-dark-card/80 border border-slate-200 dark:border-white/10 rounded-2xl p-6 flex flex-col border-glow transition-all duration-500 hover:-translate-y-1">
                <div className="flex-1 space-y-4">
                  <FiMessageCircle className="text-primary" size={24} />
                  <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed italic">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                </div>
                <div className="border-t border-slate-200 dark:border-white/5 pt-4 mt-4">
                  <p className="text-slate-900 dark:text-white font-semibold text-sm">
                    {testimonial.name}
                  </p>
                  <p className="text-primary/70 text-xs">
                    {testimonial.role} at {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
