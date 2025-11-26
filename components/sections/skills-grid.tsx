"use client";

import { motion } from "framer-motion";
import { Section, SectionHeader } from "@/components/ui";
import { FadeIn, GradientOrb } from "@/components/animations";
import { skills } from "@/lib/data";
import { cn } from "@/lib/utils";

const categoryIcons = {
  frontend: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
    </svg>
  ),
  backend: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
    </svg>
  ),
  database: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
    </svg>
  ),
  devops: (
    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  ),
};

const categoryColors = {
  frontend: { bg: "bg-violet-500/10", text: "text-violet-500", border: "border-violet-500/20" },
  backend: { bg: "bg-blue-500/10", text: "text-blue-500", border: "border-blue-500/20" },
  database: { bg: "bg-emerald-500/10", text: "text-emerald-500", border: "border-emerald-500/20" },
  devops: { bg: "bg-orange-500/10", text: "text-orange-500", border: "border-orange-500/20" },
};

const categoryLabels = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  devops: "DevOps & Cloud",
};

export function SkillsGrid() {
  const groupedSkills = {
    frontend: skills.filter((s) => s.category === "frontend"),
    backend: skills.filter((s) => s.category === "backend"),
    database: skills.filter((s) => s.category === "database"),
    devops: skills.filter((s) => s.category === "devops"),
  };

  return (
    <Section id="skills" className="relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/20 to-background" />
        <GradientOrb
          color="accent"
          size="xl"
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-10"
        />
      </div>

      <FadeIn>
        <SectionHeader
          title="Skills & Technologies"
          subtitle="The tools and technologies I use to bring ideas to life."
        />
      </FadeIn>

      <div className="grid md:grid-cols-2 gap-6 mt-12">
        {(Object.entries(groupedSkills) as [keyof typeof groupedSkills, typeof skills][]).map(
          ([category, categorySkills], categoryIndex) => (
            <motion.div
              key={category}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{
                duration: 0.5,
                delay: categoryIndex * 0.1,
                ease: [0.25, 0.46, 0.45, 0.94],
              }}
              className="group relative"
            >
              <div
                className={cn(
                  "relative p-6 rounded-2xl border bg-card/50 backdrop-blur-sm",
                  "transition-all duration-500",
                  "hover:shadow-xl hover:shadow-accent/5",
                  categoryColors[category].border,
                  "hover:border-accent/30"
                )}
              >
                {/* Header */}
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center",
                      "transition-colors duration-300",
                      categoryColors[category].bg,
                      categoryColors[category].text,
                      "group-hover:bg-accent/10 group-hover:text-accent"
                    )}
                  >
                    {categoryIcons[category]}
                  </div>
                  <h3 className="text-lg font-semibold group-hover:text-accent transition-colors duration-300">
                    {categoryLabels[category]}
                  </h3>
                </div>

                {/* Skills */}
                <div className="flex flex-wrap gap-2">
                  {categorySkills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill.name}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        duration: 0.3,
                        delay: categoryIndex * 0.1 + skillIndex * 0.05,
                      }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className={cn(
                        "px-4 py-2 text-sm font-medium rounded-xl",
                        "bg-muted/50 border border-border/50",
                        "hover:border-accent/30 hover:bg-accent/5 hover:text-accent",
                        "transition-all duration-200 cursor-default"
                      )}
                    >
                      {skill.name}
                    </motion.span>
                  ))}
                </div>

                {/* Decorative gradient */}
                <div
                  className={cn(
                    "absolute -inset-px rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 -z-10 blur-xl",
                    `bg-gradient-to-br ${categoryColors[category].bg}`
                  )}
                />
              </div>
            </motion.div>
          )
        )}
      </div>

      {/* Additional stats */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.4 }}
        className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4"
      >
        {[
          { value: "4+", label: "Years Experience" },
          { value: "15+", label: "Projects Completed" },
          { value: "24+", label: "Technologies" },
          { value: "∞", label: "Cups of Coffee" },
        ].map((stat, index) => (
          <motion.div
            key={stat.label}
            whileHover={{ scale: 1.05, y: -4 }}
            className="p-6 rounded-2xl bg-card/50 border border-border/50 text-center hover:border-accent/30 hover:shadow-lg transition-all duration-300"
          >
            <div className="text-3xl md:text-4xl font-bold text-gradient mb-2">
              {stat.value}
            </div>
            <div className="text-sm text-muted-foreground">{stat.label}</div>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  );
}
