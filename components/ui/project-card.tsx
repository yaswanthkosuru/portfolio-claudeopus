"use client";

import Link from "next/link";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import type { Project } from "@/lib/data";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface ProjectCardProps {
  project: Project;
  className?: string;
}

export function ProjectCard({ project, className }: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMouseMove}
      whileHover={prefersReducedMotion ? {} : { y: -8, scale: 1.02 }}
      transition={{ duration: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        "group relative flex flex-col rounded-2xl border border-border bg-card overflow-hidden",
        "transition-shadow duration-300",
        "hover:shadow-xl hover:shadow-accent/10 hover:border-accent/30",
        className
      )}
    >
      {/* Spotlight effect */}
      {!prefersReducedMotion && (
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                400px circle at ${mouseX}px ${mouseY}px,
                rgba(124, 58, 237, 0.1),
                transparent 80%
              )
            `,
          }}
        />
      )}

      {/* Gradient border on hover */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/20 via-transparent to-purple-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl" />

      <Link
        href={`/projects/${project.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View ${project.title} project details`}
      />

      {/* Card content */}
      <div className="relative p-6 flex flex-col h-full">
        {/* Project icon/number */}
        <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
          <svg
            className="w-6 h-6 text-accent"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
            />
          </svg>
        </div>

        {/* Project Title */}
        <h3 className="text-xl font-semibold tracking-tight group-hover:text-accent transition-colors duration-300">
          {project.title}
        </h3>

        {/* Description */}
        <p className="mt-3 text-muted-foreground line-clamp-3 flex-1 leading-relaxed">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mt-5 flex flex-wrap gap-2">
          {project.technologies.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium rounded-full bg-muted/50 text-muted-foreground border border-transparent group-hover:border-border transition-colors"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 4 && (
            <span className="px-3 py-1 text-xs font-medium rounded-full bg-muted/50 text-muted-foreground">
              +{project.technologies.length - 4}
            </span>
          )}
        </div>

        {/* Arrow indicator */}
        <div className="mt-5 flex items-center text-sm font-medium text-accent">
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            View project
          </span>
          <motion.svg
            className="ml-2 w-5 h-5 transform -translate-x-2 group-hover:translate-x-0 opacity-0 group-hover:opacity-100 transition-all duration-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 8l4 4m0 0l-4 4m4-4H3"
            />
          </motion.svg>
        </div>
      </div>
    </motion.article>
  );
}

// Featured project card with larger display and more visual impact
interface FeaturedProjectCardProps {
  project: Project;
  className?: string;
  index?: number;
}

export function FeaturedProjectCard({
  project,
  className,
  index = 0,
}: FeaturedProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  const colors = [
    { from: "from-violet-500/20", to: "to-purple-500/20", accent: "bg-violet-500" },
    { from: "from-blue-500/20", to: "to-cyan-500/20", accent: "bg-blue-500" },
    { from: "from-emerald-500/20", to: "to-teal-500/20", accent: "bg-emerald-500" },
  ];
  const colorScheme = colors[index % colors.length];

  return (
    <motion.article
      ref={ref}
      onMouseMove={handleMouseMove}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      whileHover={prefersReducedMotion ? {} : { y: -8 }}
      transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
      className={cn(
        "group relative rounded-3xl border border-border bg-card overflow-hidden",
        "transition-all duration-500",
        "hover:shadow-2xl hover:shadow-accent/10 hover:border-accent/30",
        className
      )}
    >
      {/* Gradient background */}
      <div className={cn(
        "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-700",
        colorScheme.from,
        colorScheme.to
      )} />

      {/* Spotlight effect */}
      {!prefersReducedMotion && (
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          style={{
            background: useMotionTemplate`
              radial-gradient(
                600px circle at ${mouseX}px ${mouseY}px,
                rgba(124, 58, 237, 0.15),
                transparent 80%
              )
            `,
          }}
        />
      )}

      <Link
        href={`/projects/${project.slug}`}
        className="absolute inset-0 z-10"
        aria-label={`View ${project.title} project details`}
      />

      <div className="relative flex flex-col lg:flex-row gap-8 p-8 lg:p-10">
        {/* Left side - Content */}
        <div className="flex-1 flex flex-col">
          {/* Featured Badge */}
          <div className="flex items-center gap-3 mb-6">
            <span className={cn(
              "inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold rounded-full",
              "bg-accent/10 text-accent border border-accent/20"
            )}>
              <span className={cn("w-1.5 h-1.5 rounded-full", colorScheme.accent)} />
              Featured Project
            </span>
          </div>

          {/* Project Title */}
          <h3 className="text-3xl lg:text-4xl font-bold tracking-tight group-hover:text-accent transition-colors duration-300">
            {project.title}
          </h3>

          {/* Description */}
          <p className="mt-4 text-lg text-muted-foreground leading-relaxed max-w-2xl">
            {project.description}
          </p>

          {/* Technologies */}
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-4 py-1.5 text-sm font-medium rounded-full bg-muted/50 text-foreground/80 border border-border/50 group-hover:border-accent/20 group-hover:bg-accent/5 transition-all duration-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Links */}
          <div className="mt-8 flex items-center gap-4">
            <div className="flex items-center gap-2 text-accent font-medium group-hover:gap-3 transition-all duration-300">
              <span>View project details</span>
              <svg
                className="w-5 h-5 transform group-hover:translate-x-1 transition-transform duration-300"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Right side - Visual element */}
        <div className="lg:w-80 xl:w-96 flex-shrink-0">
          <div className="relative h-48 lg:h-full min-h-[200px] rounded-2xl bg-gradient-to-br from-muted/30 to-muted/10 border border-border/50 overflow-hidden group-hover:border-accent/20 transition-colors duration-500">
            {/* Decorative elements */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className={cn(
                "w-32 h-32 rounded-full blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700",
                colorScheme.accent
              )} />
            </div>
            <div className="absolute inset-0 flex items-center justify-center">
              <svg
                className="w-24 h-24 text-muted-foreground/20 group-hover:text-accent/30 transition-colors duration-500"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={0.5}
                  d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4"
                />
              </svg>
            </div>
            {/* Grid pattern */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:20px_20px]" />
          </div>
        </div>
      </div>
    </motion.article>
  );
}
