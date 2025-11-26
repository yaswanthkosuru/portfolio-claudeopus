"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SkillBadgeProps {
  name: string;
  className?: string;
}

export function SkillBadge({ name, className }: SkillBadgeProps) {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.2 }}
      className={cn(
        "inline-flex items-center px-3 py-1.5 text-sm font-medium rounded-full border border-border bg-card text-foreground hover:border-accent hover:text-accent transition-colors cursor-default",
        className
      )}
    >
      {name}
    </motion.span>
  );
}

// Category label for grouping skills
interface SkillCategoryProps {
  title: string;
  children: React.ReactNode;
  className?: string;
}

export function SkillCategory({ title, children, className }: SkillCategoryProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <h3 className="text-sm font-medium text-muted-foreground uppercase tracking-wider">
        {title}
      </h3>
      <div className="flex flex-wrap gap-2">{children}</div>
    </div>
  );
}
