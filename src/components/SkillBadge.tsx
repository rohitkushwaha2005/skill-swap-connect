import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  skill: string;
  variant?: "teach" | "learn" | "default";
  size?: "sm" | "md";
}

const SkillBadge = ({ skill, variant = "default", size = "sm" }: SkillBadgeProps) => (
  <span
    className={cn(
      "inline-flex items-center rounded-full font-medium transition-colors",
      size === "sm" ? "px-2.5 py-0.5 text-xs" : "px-3 py-1 text-sm",
      variant === "teach" && "bg-primary/10 text-primary",
      variant === "learn" && "bg-secondary/15 text-secondary",
      variant === "default" && "bg-muted text-muted-foreground"
    )}
  >
    {skill}
  </span>
);

export default SkillBadge;
