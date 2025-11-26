import { Metadata } from "next";
import { Section, SectionHeader, Button } from "@/components/ui";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/animations";
import { personalInfo, skills, experiences, openSourceContributions } from "@/lib/data";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${personalInfo.name}, a Full Stack Developer building end-to-end web apps with React, Node.js, Django, and AI technologies.`,
};

export default function AboutPage() {
  // Calculate years of experience
  const yearsOfExperience = new Date().getFullYear() - 2024;

  const stats = [
    { label: "Years Experience", value: `${yearsOfExperience}+` },
    { label: "Projects Completed", value: "5+" },
    { label: "Technologies", value: `${skills.length}+` },
    { label: "Open Source PRs", value: "7+" },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <Section>
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <FadeIn>
              <p className="text-accent font-medium mb-4">About Me</p>
            </FadeIn>

            <FadeIn delay={0.1}>
              <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-6">
                Building end-to-end web applications with passion
              </h1>
            </FadeIn>

            <FadeIn delay={0.2}>
              <div className="space-y-4 text-muted-foreground text-lg">
                <p>{personalInfo.bio}</p>
                <p>
                  I graduated with a B.Tech in Electronics and Communication Engineering from
                  Sagi Rama Krishnam Raju Engineering College. My journey in tech has led me to
                  work on diverse projects from e-learning platforms with AI integration to
                  recruitment management systems.
                </p>
                <p>
                  I&apos;m also an active open-source contributor, having contributed to projects
                  like stdlib (6+ PRs merged) and Zulip, which has helped me grow as a developer
                  and give back to the community.
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={0.3} className="mt-8">
              <Button href="/Yaswanth_resume.pdf" external variant="outline">
                Download Resume
                <svg
                  className="ml-2 w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </Button>
            </FadeIn>
          </div>

          {/* Stats */}
          <FadeIn delay={0.4} direction="right">
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center p-6 rounded-2xl bg-card border border-border"
                >
                  <div className="text-3xl md:text-4xl font-bold text-accent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </Section>

      {/* What I Do Section */}
      <Section className="bg-muted/30">
        <FadeIn>
          <SectionHeader
            title="What I Do"
            subtitle="I specialize in building full-stack applications with modern technologies."
          />
        </FadeIn>

        <StaggerChildren className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            {
              title: "Frontend Development",
              description:
                "Building responsive, accessible UIs with React, Next.js, TypeScript, and modern CSS frameworks like Tailwind, Material UI, and Shadcn.",
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              ),
            },
            {
              title: "Backend Development",
              description:
                "Designing scalable APIs and microservices using Node.js, Express, FastAPI, Django, and Django REST Framework.",
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01" />
                </svg>
              ),
            },
            {
              title: "AI & Automation",
              description:
                "Building AI-powered applications with LangChain, LangGraph, RAG, and OpenAI APIs. Web scraping and data automation with Playwright and Pandas.",
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              ),
            },
            {
              title: "DevOps & Cloud",
              description:
                "Deploying applications on Azure and AWS, implementing CI/CD pipelines with GitLab, and containerization with Docker.",
              icon: (
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
                </svg>
              ),
            },
          ].map((service) => (
            <StaggerItem key={service.title}>
              <div className="p-6 rounded-2xl bg-card border border-border h-full">
                <div className="w-12 h-12 rounded-xl bg-accent/10 text-accent flex items-center justify-center mb-4">
                  {service.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* Open Source Section */}
      <Section>
        <FadeIn>
          <SectionHeader
            title="Open Source Contributions"
            subtitle="Giving back to the developer community."
          />
        </FadeIn>

        <StaggerChildren className="grid md:grid-cols-2 gap-6">
          {openSourceContributions.map((contribution) => (
            <StaggerItem key={contribution.project}>
              <div className="p-6 rounded-2xl border border-border bg-card h-full">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 text-accent flex items-center justify-center">
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <h3 className="text-xl font-semibold">{contribution.project}</h3>
                </div>
                <p className="text-muted-foreground mb-4">{contribution.description}</p>
                <ul className="space-y-2">
                  {contribution.highlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <svg className="w-4 h-4 text-accent mt-0.5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      {highlight}
                    </li>
                  ))}
                </ul>
                {contribution.githubUrl && (
                  <a
                    href={contribution.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 text-sm text-accent hover:underline"
                  >
                    View on GitHub
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                    </svg>
                  </a>
                )}
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>
      </Section>

      {/* Experience Preview */}
      <Section className="bg-muted/30">
        <FadeIn>
          <SectionHeader
            title="Professional Journey"
            subtitle="My career path so far."
          />
        </FadeIn>

        <StaggerChildren className="space-y-6">
          {experiences.map((exp) => (
            <StaggerItem key={exp.company}>
              <div className="p-6 rounded-2xl border border-border bg-card">
                <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-xl font-semibold">{exp.role}</h3>
                    <p className="text-accent">{exp.company}</p>
                    <p className="text-sm text-muted-foreground">{exp.location}</p>
                  </div>
                  <span className="text-sm text-muted-foreground bg-muted px-3 py-1 rounded-full">{exp.duration}</span>
                </div>
                <p className="text-muted-foreground mb-4">{exp.description}</p>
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
            </StaggerItem>
          ))}
        </StaggerChildren>

        <FadeIn delay={0.4} className="mt-8 text-center">
          <Button href="/experience" variant="outline">
            View Full Experience
          </Button>
        </FadeIn>
      </Section>
    </div>
  );
}
