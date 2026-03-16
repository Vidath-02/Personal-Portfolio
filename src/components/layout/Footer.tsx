import { FiGithub, FiLinkedin, FiMail } from "react-icons/fi";
import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-border-green bg-terminal-bg">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-mono text-sm text-comment-gray">
            <span className="text-matrix-green">$</span> echo &quot;Built with
            Next.js + Tailwind&quot;
          </div>

          <div className="flex items-center gap-4">
            <a
              href={profile.social.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-comment-gray hover:text-matrix-green transition-colors"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            <a
              href={profile.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-comment-gray hover:text-accent-cyan transition-colors"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="text-comment-gray hover:text-accent-red transition-colors"
              aria-label="Email"
            >
              <FiMail size={18} />
            </a>
          </div>

          <div className="font-mono text-xs text-comment-gray">
            &copy; {new Date().getFullYear()} {profile.name}
          </div>
        </div>
      </div>
    </footer>
  );
}
