import { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { Section, Button } from "@/components/ui";
import { FadeIn, StaggerChildren, StaggerItem } from "@/components/animations";
import { projects } from "@/lib/data";

interface ProjectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="pt-20">
      <Section>
        {/* Back link */}
        <FadeIn>
          <Link
            href="/projects"
            className="inline-flex items-center text-muted-foreground hover:text-foreground transition-colors mb-8"
          >
            <svg
              className="w-4 h-4 mr-2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 19l-7-7m0 0l7-7m-7 7h18"
              />
            </svg>
            Back to Projects
          </Link>
        </FadeIn>

        {/* Project Header */}
        <div className="max-w-3xl">
          <FadeIn delay={0.1}>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
              {project.title}
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-xl text-muted-foreground mb-6">
              {project.description}
            </p>
          </FadeIn>

          {/* Technologies */}
          <FadeIn delay={0.3}>
            <div className="flex flex-wrap gap-2 mb-8">
              {project.technologies.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1.5 text-sm font-medium rounded-full bg-accent/10 text-accent"
                >
                  {tech}
                </span>
              ))}
            </div>
          </FadeIn>

          {/* Action Buttons */}
          <FadeIn delay={0.4} className="flex flex-wrap gap-4">
            {project.liveUrl && (
              <Button href={project.liveUrl} external>
                View Live Demo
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
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </Button>
            )}
            {project.githubUrl && (
              <Button href={project.githubUrl} external variant="outline">
                View Source
                <svg
                  className="ml-2 w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    fillRule="evenodd"
                    d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    clipRule="evenodd"
                  />
                </svg>
              </Button>
            )}
          </FadeIn>
        </div>
      </Section>

      {/* Project Details */}
      <Section className="bg-muted/30">
        <div className="max-w-3xl">
          <FadeIn>
            <h2 className="text-2xl font-bold mb-6">About This Project</h2>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="prose prose-neutral dark:prose-invert max-w-none">
              <p className="text-lg text-muted-foreground">
                {project.longDescription || project.description}
              </p>
            </div>
          </FadeIn>

          {/* Key Features */}
          <FadeIn delay={0.2} className="mt-12">
            <h3 className="text-xl font-semibold mb-4">Key Features</h3>
            <StaggerChildren>
              <ul className="space-y-3">
                {getProjectFeatures(project.slug).map((feature, index) => (
                  <StaggerItem key={index}>
                    <li className="flex items-start gap-3 text-muted-foreground">
                      <svg
                        className="w-5 h-5 text-accent mt-0.5 flex-shrink-0"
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
                      {feature}
                    </li>
                  </StaggerItem>
                ))}
              </ul>
            </StaggerChildren>
          </FadeIn>
        </div>
      </Section>

      {/* Other Projects */}
      <Section>
        <FadeIn>
          <h2 className="text-2xl font-bold mb-8">Other Projects</h2>
        </FadeIn>

        <StaggerChildren className="grid md:grid-cols-2 gap-6">
          {projects
            .filter((p) => p.slug !== project.slug)
            .slice(0, 2)
            .map((otherProject) => (
              <StaggerItem key={otherProject.slug}>
                <Link
                  href={`/projects/${otherProject.slug}`}
                  className="block p-6 rounded-2xl border border-border bg-card hover:border-accent/50 transition-colors"
                >
                  <h3 className="text-lg font-semibold mb-2">{otherProject.title}</h3>
                  <p className="text-muted-foreground line-clamp-2">
                    {otherProject.description}
                  </p>
                </Link>
              </StaggerItem>
            ))}
        </StaggerChildren>
      </Section>
    </div>
  );
}

// Helper function to get project-specific features
function getProjectFeatures(slug: string): string[] {
  const features: Record<string, string[]> = {
    "learnfluid-quiz-platform": [
      "Automated collection of 100,000+ questions using Playwright and Python",
      "Full-stack quiz platform with React, Node.js, and PostgreSQL",
      "AI-powered content assistant using LangChain and LangGraph",
      "RAG (Retrieval-Augmented Generation) for lecture notes and quizzes",
      "Automated evaluations via OpenAI APIs",
      "Data processing with Pandas and Prisma ORM",
    ],
    "lushly-ecommerce": [
      "Responsive e-commerce web app with Next.js and React",
      "Efficient state management with Redux",
      "Google OAuth 2.0 authentication with NextAuth.js",
      "Shopping cart with discount coupon system",
      "MongoDB database integration",
    ],
    "job-management-platform": [
      "Recruitment management with Next.js and Django REST Framework",
      "Kanban-style interface for job and candidate tracking",
      "LLM-powered CV summarization using LangChain",
      "Job description matching with OpenAI APIs",
      "PostgreSQL database with Shadcn UI components",
    ],
    "resorts-landing-page": [
      "Responsive landing page design",
      "UI animations with Framer Motion",
      "Modern Next.js and React implementation",
      "Smooth transitions and interactions",
    ],
  };

  return features[slug] || [
    "Modern tech stack",
    "Responsive design",
    "Performance optimized",
    "Well-documented codebase",
  ];
}
