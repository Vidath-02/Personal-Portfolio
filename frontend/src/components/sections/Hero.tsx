"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import type { Profile } from "@/types";
import Button from "@/components/ui/Button";
import { FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";

interface HeroProps {
  profile: Profile | null;
}

function useTypingEffect(words: string[], typingSpeed = 100, deletingSpeed = 60, pauseDuration = 2000) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentWord = words[wordIndex];

    const timeout = setTimeout(() => {
      if (!isDeleting) {
        setText(currentWord.slice(0, text.length + 1));
        if (text === currentWord) {
          setTimeout(() => setIsDeleting(true), pauseDuration);
          return;
        }
      } else {
        setText(currentWord.slice(0, text.length - 1));
        if (text === "") {
          setIsDeleting(false);
          setWordIndex((prev) => (prev + 1) % words.length);
        }
      }
    }, isDeleting ? deletingSpeed : typingSpeed);

    return () => clearTimeout(timeout);
  }, [text, wordIndex, isDeleting, words, typingSpeed, deletingSpeed, pauseDuration]);

  return text;
}

const stats = [
  { value: "2+", label: "Experiences" },
  { value: "5+", label: "Projects done" },
  { value: "15+", label: "Technologies" },
];

export default function Hero({ profile }: HeroProps) {
  const name = profile?.name || "Vidath Kumarasiri";
  const roles = ["Software Engineer", "Automation Engineer", "QA Specialist", "Team Leader"];
  const typedText = useTypingEffect(roles);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center px-4 sm:px-6 pt-20 overflow-hidden"
    >
      <div className="max-w-6xl w-full mx-auto relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="space-y-5"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-slate-600 dark:text-slate-400 text-sm"
            >
              Hi I am
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="text-slate-900 dark:text-white text-lg font-medium"
            >
              {name}
            </motion.p>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold font-heading text-primary text-glow leading-tight">
              {typedText}
              <span className="inline-block w-[3px] h-10 bg-primary ml-1 animate-pulse align-middle" />
            </h1>

            {/* Social icons */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-4 pt-2"
            >
              {profile?.githubUrl && (
                <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-slate-300 dark:border-dark-border flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-primary hover:border-primary transition-all duration-300">
                  <FiGithub size={18} />
                </a>
              )}
              {profile?.linkedinUrl && (
                <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full border border-slate-300 dark:border-dark-border flex items-center justify-center text-slate-500 dark:text-slate-400 hover:text-primary hover:border-primary transition-all duration-300">
                  <FiLinkedin size={18} />
                </a>
              )}
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="flex flex-wrap gap-4 pt-2"
            >
              <Button variant="primary" href="#contact" size="md">
                Hire Me
              </Button>
              {profile?.resumeUrl ? (
                <Button variant="secondary" href={profile.resumeUrl} size="md">
                  <FiDownload size={16} />
                  Download CV
                </Button>
              ) : (
                <Button variant="secondary" href="#contact" size="md">
                  <FiDownload size={16} />
                  Download CV
                </Button>
              )}
            </motion.div>

            {/* Stats */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex gap-6 pt-6 border-t border-slate-200 dark:border-dark-border mt-4"
            >
              {stats.map((stat, i) => (
                <div key={stat.label} className={`${i > 0 ? "border-l border-slate-200 dark:border-dark-border pl-6" : ""}`}>
                  <div className="text-2xl font-bold text-primary font-mono">{stat.value}</div>
                  <div className="text-xs text-slate-500 dark:text-slate-500 mt-0.5">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right: Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative flex justify-center lg:justify-end"
          >
            <div className="relative">
              {/* Large circle background */}
              <div className="w-80 h-80 md:w-[420px] md:h-[420px] rounded-full bg-slate-200 dark:bg-dark-lighter relative overflow-hidden">
                {/* Inner subtle ring */}
                <div className="absolute inset-4 rounded-full border border-slate-300 dark:border-dark-border" />
                {/* Image */}
                <div className="absolute inset-0 flex items-end justify-center">
                  <Image
                    src="/images/profile-hero.jpg"
                    alt={name}
                    width={400}
                    height={500}
                    className="object-cover object-top w-full h-full"
                    priority
                  />
                </div>
              </div>

              {/* Decorative outer ring */}
              <div className="absolute -inset-3 rounded-full border border-slate-300/50 dark:border-dark-border/50" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
