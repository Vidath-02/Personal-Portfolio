import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import type { Profile } from "@/types";

interface FooterProps {
  profile: Profile | null;
}

export default function Footer({ profile }: FooterProps) {
  return (
    <footer className="border-t border-slate-200/50 dark:border-slate-800/50 bg-white/30 dark:bg-slate-950/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} {profile?.name || "Vidath Kumarasiri"}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {profile?.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-500 transition-colors" aria-label="GitHub">
                <FiGithub size={18} />
              </a>
            )}
            {profile?.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-indigo-500 transition-colors" aria-label="LinkedIn">
                <FiLinkedin size={18} />
              </a>
            )}
            {profile?.email && (
              <a href={`mailto:${profile.email}`} className="text-slate-400 hover:text-indigo-500 transition-colors" aria-label="Email">
                <FiMail size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
