import { FiGithub, FiLinkedin, FiMail, FiHeart } from "react-icons/fi";
import type { Profile } from "@/types";

interface FooterProps {
  profile: Profile | null;
}

export default function Footer({ profile }: FooterProps) {
  return (
    <footer className="border-t border-slate-200 dark:border-white/5 bg-white/30 dark:bg-dark-card/60">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-slate-500 flex items-center gap-1">
            &copy; {new Date().getFullYear()} {profile?.name || "Vidath Kumarasiri"}. Built with
            <FiHeart size={12} className="text-primary" />
          </p>
          <div className="flex items-center gap-5">
            {profile?.githubUrl && (
              <a href={profile.githubUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary transition-all duration-300 hover:scale-110" aria-label="GitHub">
                <FiGithub size={18} />
              </a>
            )}
            {profile?.linkedinUrl && (
              <a href={profile.linkedinUrl} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-primary transition-all duration-300 hover:scale-110" aria-label="LinkedIn">
                <FiLinkedin size={18} />
              </a>
            )}
            {profile?.email && (
              <a href={`mailto:${profile.email}`} className="text-slate-500 hover:text-primary transition-all duration-300 hover:scale-110" aria-label="Email">
                <FiMail size={18} />
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
