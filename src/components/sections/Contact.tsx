"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import TerminalWindow from "@/components/ui/TerminalWindow";
import BlinkingCursor from "@/components/ui/BlinkingCursor";
import { FiSend } from "react-icons/fi";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      // EmailJS integration - configure with your keys in .env.local
      const emailjsPublicKey = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY;
      const emailjsServiceId = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID;
      const emailjsTemplateId = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID;

      if (emailjsPublicKey && emailjsServiceId && emailjsTemplateId) {
        const emailjs = await import("@emailjs/browser");
        await emailjs.send(
          emailjsServiceId,
          emailjsTemplateId,
          {
            from_name: formData.name,
            from_email: formData.email,
            message: formData.message,
          },
          emailjsPublicKey
        );
      }

      setStatus("sent");
      setFormData({ name: "", email: "", message: "" });
      setTimeout(() => setStatus("idle"), 5000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <SectionHeading title="Contact" command="mail vidath" />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <TerminalWindow title="~/contact — compose message">
            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name field */}
              <div>
                <label className="block text-xs text-comment-gray mb-1 font-mono">
                  <span className="text-matrix-green">$</span> enter name:
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  className="w-full bg-background/50 border border-border-green rounded px-3 py-2 text-sm font-mono text-foreground focus:outline-none focus:border-matrix-green/50 focus:ring-1 focus:ring-matrix-green/20 transition-all placeholder:text-comment-gray/50"
                  placeholder="John Doe"
                />
              </div>

              {/* Email field */}
              <div>
                <label className="block text-xs text-comment-gray mb-1 font-mono">
                  <span className="text-matrix-green">$</span> enter email:
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  className="w-full bg-background/50 border border-border-green rounded px-3 py-2 text-sm font-mono text-foreground focus:outline-none focus:border-matrix-green/50 focus:ring-1 focus:ring-matrix-green/20 transition-all placeholder:text-comment-gray/50"
                  placeholder="john@example.com"
                />
              </div>

              {/* Message field */}
              <div>
                <label className="block text-xs text-comment-gray mb-1 font-mono">
                  <span className="text-matrix-green">$</span> enter message:
                </label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  className="w-full bg-background/50 border border-border-green rounded px-3 py-2 text-sm font-mono text-foreground focus:outline-none focus:border-matrix-green/50 focus:ring-1 focus:ring-matrix-green/20 transition-all resize-none placeholder:text-comment-gray/50"
                  placeholder="Your message here..."
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={status === "sending"}
                className="flex items-center gap-2 px-5 py-2.5 rounded-lg border border-matrix-green bg-matrix-green/10 font-mono text-sm text-matrix-green hover:bg-matrix-green/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                <FiSend size={14} />
                <span>
                  {status === "sending"
                    ? "sending..."
                    : "$ send --message"}
                </span>
              </button>

              {/* Status messages */}
              {status === "sent" && (
                <div className="flex items-center gap-2 text-sm font-mono text-matrix-green">
                  <span>&gt;</span>
                  <span>Message sent successfully!</span>
                  <BlinkingCursor />
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-2 text-sm font-mono text-accent-red">
                  <span>&gt;</span>
                  <span>Error: Failed to send message. Please try again.</span>
                </div>
              )}
            </form>
          </TerminalWindow>
        </motion.div>
      </div>
    </section>
  );
}
