import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  className?: string;
}

export default function Badge({ children, className }: BadgeProps) {
  return (
    <span className={cn("text-xs px-3 py-1 rounded-full bg-primary/10 text-primary border border-primary/20 font-medium", className)}>
      {children}
    </span>
  );
}
