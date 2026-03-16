"use client";

import { motion } from "framer-motion";
import { testimonials } from "@/data/testimonials";
import SectionHeading from "@/components/ui/SectionHeading";
import TerminalWindow from "@/components/ui/TerminalWindow";

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="Testimonials" command="cat reviews.txt" />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <TerminalWindow title={`~/reviews/${testimonial.name.toLowerCase().replace(/\s+/g, "-")}`}>
                <div className="space-y-3">
                  <p className="text-matrix-green-muted text-sm leading-relaxed italic">
                    <span className="text-matrix-green">&gt; </span>
                    &ldquo;{testimonial.content}&rdquo;
                  </p>
                  <div className="border-t border-border-green pt-3">
                    <p className="text-accent-cyan text-sm font-bold">
                      {testimonial.name}
                    </p>
                    <p className="text-comment-gray text-xs">
                      {testimonial.role} @ {testimonial.company}
                    </p>
                  </div>
                </div>
              </TerminalWindow>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
