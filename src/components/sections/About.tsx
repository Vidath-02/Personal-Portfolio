"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import SectionHeading from "@/components/ui/SectionHeading";
import TerminalWindow from "@/components/ui/TerminalWindow";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <SectionHeading title="About" command="cat about.md" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <TerminalWindow title="~/about.json">
            <pre className="text-sm leading-relaxed whitespace-pre-wrap">
              <span className="text-comment-gray">{"{"}</span>
              {"\n"}
              <span className="text-accent-cyan">
                {"  "}&#34;name&#34;
              </span>
              <span className="text-comment-gray">: </span>
              <span className="text-matrix-green">
                &#34;{profile.name}&#34;
              </span>
              <span className="text-comment-gray">,</span>
              {"\n"}
              <span className="text-accent-cyan">
                {"  "}&#34;title&#34;
              </span>
              <span className="text-comment-gray">: </span>
              <span className="text-matrix-green">
                &#34;{profile.title}&#34;
              </span>
              <span className="text-comment-gray">,</span>
              {"\n"}
              <span className="text-accent-cyan">
                {"  "}&#34;location&#34;
              </span>
              <span className="text-comment-gray">: </span>
              <span className="text-matrix-green">
                &#34;{profile.location}&#34;
              </span>
              <span className="text-comment-gray">,</span>
              {"\n"}
              <span className="text-accent-cyan">
                {"  "}&#34;bio&#34;
              </span>
              <span className="text-comment-gray">: </span>
              <span className="text-matrix-green-muted">
                &#34;{profile.bio.replace(/\n/g, " ").trim()}&#34;
              </span>
              {"\n"}
              <span className="text-comment-gray">{"}"}</span>
            </pre>
          </TerminalWindow>
        </motion.div>
      </div>
    </section>
  );
}
