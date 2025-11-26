"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader, FeaturedProjectCard } from "@/components/ui";
import { FadeIn, GradientOrb } from "@/components/animations";
import { Button } from "@/components/ui";
import { projects } from "@/lib/data";

export function FeaturedProjects() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <Section id="projects" className="relative overflow-hidden">
      {/* Background decorations */}
      <div className="absolute inset-0 -z-10">
        <GradientOrb
          color="purple"
          size="xl"
          className="absolute -top-40 -right-40 opacity-30"
        />
        <GradientOrb
          color="blue"
          size="lg"
          className="absolute -bottom-20 -left-20 opacity-20"
        />
      </div>

      <FadeIn>
        <SectionHeader
          title="Featured Projects"
          subtitle="A selection of my recent work showcasing my skills in full-stack development."
        />
      </FadeIn>

      <div className="space-y-8 mt-12">
        {featuredProjects.map((project, index) => (
          <FeaturedProjectCard
            key={project.slug}
            project={project}
            index={index}
          />
        ))}
      </div>

      <FadeIn delay={0.4} className="mt-16 text-center">
        <motion.div
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <Button href="/projects" variant="outline" size="lg" className="group">
            View All Projects
            <svg
              className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform"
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
          </Button>
        </motion.div>
      </FadeIn>
    </Section>
  );
}
