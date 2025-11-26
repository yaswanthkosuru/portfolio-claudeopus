import { Metadata } from "next";
import { Section, SectionHeader } from "@/components/ui";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/animations";
import { experiences, education, personalInfo } from "@/lib/data";

export const metadata: Metadata = {
  title: "Experience",
  description: `Professional experience and education of ${personalInfo.name}.`,
};

export default function ExperiencePage() {
  return (
    <div className="pt-20">
      {/* Work Experience Section */}
      <Section>
        <FadeIn>
          <SectionHeader
            title="Work Experience"
            subtitle="My professional journey and the impact I've made."
          />
        </FadeIn>

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-border md:-translate-x-1/2" />

          <StaggerChildren className="space-y-12">
            {experiences.map((exp, index) => (
              <StaggerItem key={exp.company}>
                <div
                  className={`relative flex flex-col md:flex-row gap-8 ${
                    index % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  {/* Timeline dot */}
                  <div className="absolute left-0 md:left-1/2 w-3 h-3 bg-accent rounded-full md:-translate-x-1/2 -translate-x-1/2 mt-2" />

                  {/* Date - visible on desktop */}
                  <div
                    className={`hidden md:block md:w-1/2 ${
                      index % 2 === 0 ? "md:text-left md:pl-12" : "md:text-right md:pr-12"
                    }`}
                  >
                    <span className="text-muted-foreground font-medium">
                      {exp.duration}
                    </span>
                  </div>

                  {/* Content */}
                  <div
                    className={`pl-8 md:pl-0 md:w-1/2 ${
                      index % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    {/* Date - visible on mobile */}
                    <span className="md:hidden text-sm text-muted-foreground block mb-2">
                      {exp.duration}
                    </span>

                    <div
                      className={`p-6 rounded-2xl border border-border bg-card ${
                        index % 2 === 0 ? "md:text-left" : ""
                      }`}
                    >
                      <h3 className="text-xl font-semibold">{exp.role}</h3>
                      <p className="text-accent font-medium">{exp.company}</p>
                      <p className="text-sm text-muted-foreground mb-4">{exp.location}</p>

                      <p className="text-muted-foreground mb-4">{exp.description}</p>

                      {/* Highlights */}
                      <ul className="space-y-2 mb-4">
                        {exp.highlights.map((highlight, i) => (
                          <li
                            key={i}
                            className="text-sm text-muted-foreground flex items-start gap-2"
                          >
                            <svg
                              className="w-4 h-4 text-accent mt-0.5 flex-shrink-0"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M5 13l4 4L19 7"
                              />
                            </svg>
                            {highlight}
                          </li>
                        ))}
                      </ul>

                      {/* Technologies */}
                      <div className="flex flex-wrap gap-2">
                        {exp.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 text-xs font-medium rounded-full bg-muted text-muted-foreground"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </StaggerChildren>
        </div>
      </Section>

      {/* Education Section */}
      <Section className="bg-muted/30">
        <FadeIn>
          <SectionHeader
            title="Education"
            subtitle="My academic background and certifications."
          />
        </FadeIn>

        <StaggerChildren className="grid md:grid-cols-2 gap-6">
          {education.map((edu) => (
            <StaggerItem key={edu.institution}>
              <div className="p-6 rounded-2xl border border-border bg-card h-full">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center flex-shrink-0">
                    <svg
                      className="w-6 h-6"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 14l9-5-9-5-9 5 9 5z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
                      />
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold">{edu.degree}</h3>
                    <p className="text-accent">{edu.institution}</p>
                    <p className="text-sm text-muted-foreground mb-2">
                      {edu.location} | {edu.duration}
                    </p>
                    {edu.description && (
                      <p className="text-sm text-muted-foreground">{edu.description}</p>
                    )}
                    {edu.score && (
                      <p className="text-sm font-medium text-accent mt-1">{edu.score}</p>
                    )}
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>
    </div>
  );
}
