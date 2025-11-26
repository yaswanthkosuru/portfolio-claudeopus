import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeadingProps {
  children: ReactNode;
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "xl" | "lg" | "md" | "sm";
  className?: string;
}

const sizeStyles = {
  xl: "text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight",
  lg: "text-3xl md:text-4xl font-bold tracking-tight",
  md: "text-2xl md:text-3xl font-semibold tracking-tight",
  sm: "text-xl md:text-2xl font-semibold tracking-tight",
};

export function Heading({
  children,
  as: Component = "h2",
  size = "lg",
  className,
}: HeadingProps) {
  return (
    <Component className={cn(sizeStyles[size], className)}>
      {children}
    </Component>
  );
}

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  className?: string;
}

export function SectionHeader({
  title,
  subtitle,
  align = "left",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 md:mb-16",
        align === "center" && "text-center",
        className
      )}
    >
      <Heading as="h2" size="lg">
        {title}
      </Heading>
      {subtitle && (
        <p className="mt-4 text-lg text-muted-foreground max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
