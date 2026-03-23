import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
  href?: string;
}

export default function Button({ variant = "primary", size = "md", children, className, href, ...props }: ButtonProps) {
  const base = "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-all duration-300 cursor-pointer";
  const variants = {
    primary: "bg-primary text-white font-semibold hover:bg-primary-dark shadow-lg shadow-primary/25 hover:shadow-xl hover:shadow-primary/30 hover:scale-105",
    secondary: "border-2 border-primary/50 text-primary hover:bg-primary/10 hover:border-primary hover:scale-105",
    ghost: "text-slate-400 hover:text-primary",
  };
  const sizes = {
    sm: "px-5 py-2 text-sm",
    md: "px-7 py-3 text-sm",
    lg: "px-9 py-3.5 text-base",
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
