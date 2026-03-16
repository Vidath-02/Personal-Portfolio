import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  href?: string;
}

export default function Button({ variant = "primary", size = "md", children, className, href, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all duration-300";
  const variants = {
    primary: "bg-gradient-to-r from-indigo-500 to-violet-500 text-white hover:opacity-90 shadow-lg shadow-indigo-500/25 hover:shadow-xl hover:shadow-indigo-500/30",
    secondary: "glass bg-white/10 dark:bg-slate-800/50 border border-white/20 dark:border-slate-700/30 text-slate-700 dark:text-slate-300 hover:bg-white/20 dark:hover:bg-slate-700/50",
    ghost: "text-slate-600 dark:text-slate-400 hover:text-indigo-500 dark:hover:text-indigo-400",
  };
  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-2.5 text-sm",
    lg: "px-8 py-3 text-base",
  };

  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <a href={href} className={classes} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}>
        {children}
      </a>
    );
  }

  return <button className={classes} {...props}>{children}</button>;
}
