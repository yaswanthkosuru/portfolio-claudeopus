import { forwardRef, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  containerClassName?: string;
  fullWidth?: boolean;
}

export const Section = forwardRef<HTMLElement, SectionProps>(
  ({ id, children, className, containerClassName, fullWidth = false }, ref) => {
    return (
      <section
        ref={ref}
        id={id}
        className={cn("py-16 md:py-24 lg:py-32", className)}
      >
        <div
          className={cn(
            fullWidth ? "w-full" : "mx-auto max-w-6xl px-6",
            containerClassName
          )}
        >
          {children}
        </div>
      </section>
    );
  }
);

Section.displayName = "Section";
