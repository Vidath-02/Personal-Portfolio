"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import GlassCard from "@/components/ui/GlassCard";
import { Input, Textarea } from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { submitContact } from "@/lib/api";
import { FiSend, FiCheck, FiAlertCircle } from "react-icons/fi";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">(
    "idle"
  );

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("sending");

    try {
      const success = await submitContact(formData);
      if (success) {
        setStatus("sent");
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setStatus("idle"), 5000);
      } else {
        setStatus("error");
        setTimeout(() => setStatus("idle"), 5000);
      }
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 5000);
    }
  };

  return (
    <section id="contact" className="py-20 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <SectionHeading
          title="Get In Touch"
          subtitle="Have a question or want to work together? Drop me a message."
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <GlassCard>
            <form onSubmit={handleSubmit} className="space-y-5">
              <Input
                label="Name"
                type="text"
                required
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="John Doe"
              />

              <Input
                label="Email"
                type="email"
                required
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="john@example.com"
              />

              <Input
                label="Subject"
                type="text"
                required
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                placeholder="Project inquiry"
              />

              <Textarea
                label="Message"
                required
                rows={5}
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="Your message here..."
              />

              <Button type="submit" disabled={status === "sending"} variant="primary" size="md">
                <FiSend size={14} />
                {status === "sending" ? "Sending..." : "Send Message"}
              </Button>

              {/* Status messages */}
              {status === "sent" && (
                <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
                  <FiCheck size={16} />
                  <span>Message sent successfully!</span>
                </div>
              )}
              {status === "error" && (
                <div className="flex items-center gap-2 text-sm text-red-500 dark:text-red-400">
                  <FiAlertCircle size={16} />
                  <span>Failed to send message. Please try again.</span>
                </div>
              )}
            </form>
          </GlassCard>
        </motion.div>
      </div>
    </section>
  );
}
