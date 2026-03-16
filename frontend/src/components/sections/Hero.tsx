"use client";

import { motion } from "framer-motion";
import type { Profile } from "@/types";
import Button from "@/components/ui/Button";
import GradientText from "@/components/ui/GradientText";
import FloatingShape from "@/components/ui/FloatingShape";
import { FiGithub, FiLinkedin, FiDownload } from "react-icons/fi";

interface HeroProps {
  profile: Profile | null;
}

export default function Hero({ profile }: HeroProps) {
  const name = profile?.name || "Vidath Kumarasiri";
  const title = profile?.title || "Software Engineer";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-4 sm:px-6 pt-14 overflow-hidden"
    >
      {/* Background decorations */}
      <FloatingShape color="indigo" size="lg" className="top-20 -left-48 animate-float opacity-40" />
      <FloatingShape color="violet" size="md" className="bottom-20 -right-32 animate-float-delayed opacity-30" />
      <FloatingShape color="cyan" size="sm" className="top-1/3 right-1/4 animate-float opacity-20" />

      <div className="max-w-3xl w-full relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="space-y-6"
        >
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-sm font-medium text-indigo-500 dark:text-indigo-400 tracking-wide uppercase"
          >
            Hello, I&apos;m
          </motion.p>

          <GradientText as="h1" className="text-5xl md:text-7xl font-bold font-heading">
            {name}
          </GradientText>

          <p className="text-xl md:text-2xl text-slate-600 dark:text-slate-400 font-medium">
            {title}
          </p>

          {profile?.bio && (
            <p className="text-slate-500 dark:text-slate-500 max-w-lg mx-auto leading-relaxed">
              {profile.bio}
            </p>
          )}
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="flex flex-wrap gap-3 mt-10 justify-center"
        >
          {profile?.githubUrl && (
            <Button variant="secondary" href={profile.githubUrl}>
              <FiGithub size={16} />
              GitHub
            </Button>
          )}
          {profile?.linkedinUrl && (
            <Button variant="secondary" href={profile.linkedinUrl}>
              <FiLinkedin size={16} />
              LinkedIn
            </Button>
          )}
          {profile?.resumeUrl && (
            <Button variant="primary" href={profile.resumeUrl}>
              <FiDownload size={16} />
              Download Resume
            </Button>
          )}
        </motion.div>
      </div>
    </section>
  );
}
