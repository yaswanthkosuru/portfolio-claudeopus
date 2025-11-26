export interface Experience {
  company: string;
  role: string;
  duration: string;
  location: string;
  description: string;
  highlights: string[];
  technologies: string[];
}

export interface Project {
  slug: string;
  title: string;
  description: string;
  longDescription?: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  featured: boolean;
}

export interface Skill {
  name: string;
  category: "frontend" | "backend" | "database" | "devops" | "tools";
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  duration: string;
  description?: string;
  score?: string;
}

export interface OpenSourceContribution {
  project: string;
  description: string;
  highlights: string[];
  githubUrl?: string;
}

export const personalInfo = {
  name: "Yaswanth Kosuru",
  title: "Full Stack Developer",
  email: "yaswanthkosuru999@gmail.com",
  phone: "+91 9866346516",
  location: "Mopidevi, Andhra Pradesh",
  linkedin: "https://linkedin.com/in/yaswanthkosuru",
  github: "https://github.com/yaswanthkosuru",
  leetcode: "https://leetcode.com/yaswanthkosuru",
  bio: "Entry-level full-stack developer building end-to-end web apps across React/Next.js, Node/FastAPI/Django, and PostgreSQL/MongoDB. Comfortable with CI/CD, Docker workflows, and data/automation (scraping, Pandas). Focused on clean code, incremental delivery, and collaboration.",
  shortBio:
    "Building end-to-end web applications with modern technologies. Passionate about clean code, automation, and open-source contributions.",
};

export const experiences: Experience[] = [
  {
    company: "Learnfluid",
    role: "Full Stack Developer",
    duration: "Apr 2025 - Present",
    location: "Remote",
    description:
      "E-Learning Platform - Building full-stack solutions for educational technology with AI integration and data automation.",
    highlights: [
      "Scraped and automated collection of 100,000+ questions using Playwright and Python; processed datasets with Pandas and integrated into PostgreSQL",
      "Built a full-stack quiz platform with Node, React, and PostgreSQL for browsing questions, generating practice quizzes, and automated evaluations via OpenAI APIs",
      "Created an internal AI content assistant using LangChain, LangGraph, Multi Agent Collaboration and RAG (Retrieval-Augmented Generation) to produce lecture notes and quizzes",
    ],
    technologies: ["React.js", "Node.js", "Prisma", "Mantine UI", "Vercel", "LangChain", "LangGraph", "PostgreSQL"],
  },
  {
    company: "A.I HYR",
    role: "Full Stack Developer Intern",
    duration: "Mar 2024 - Jul 2024",
    location: "Hyderabad",
    description:
      "MERN stack development with Azure cloud services and GitLab CI/CD for HR technology solutions.",
    highlights: [
      "Automated build and release workflows using GitLab CI/CD on Azure, eliminating manual deployments and accelerating delivery",
      "Designed and implemented microservices for resume evaluation and user response analysis, supporting concurrent users via an event-driven architecture",
      "Built job-posting automation and a college interview management system; integrated REST APIs and refactored legacy components to reduce debugging effort",
    ],
    technologies: ["React.js", "Node.js", "FastAPI", "Material UI", "Azure", "GitLab", "CI/CD"],
  },
];

export const projects: Project[] = [
  {
    slug: "learnfluid-quiz-platform",
    title: "AI Quiz Platform",
    description:
      "Full-stack quiz platform with 100,000+ questions, automated evaluations via OpenAI APIs, and AI-powered content generation using LangChain and RAG.",
    longDescription:
      "A comprehensive e-learning platform featuring automated question collection using Playwright, intelligent quiz generation, and an AI content assistant built with LangChain and LangGraph for producing lecture notes and quizzes. The platform processes large datasets with Pandas and integrates with PostgreSQL for efficient data management.",
    technologies: ["React.js", "Node.js", "PostgreSQL", "Prisma", "OpenAI API", "LangChain", "LangGraph", "Playwright"],
    featured: true,
  },
  {
    slug: "lushly-ecommerce",
    title: "Lushly - Online Vegetable Selling App",
    description:
      "Responsive e-commerce web app using Next.js, React, Redux, and MongoDB with Google OAuth 2.0 authentication.",
    longDescription:
      "A full-featured e-commerce application for online vegetable shopping. Built with Next.js and React for the frontend, Redux for state management, and MongoDB for data persistence. Includes Google OAuth 2.0 authentication via NextAuth.js, shopping cart functionality, and discount coupon system.",
    technologies: ["Next.js", "React", "Redux", "MongoDB", "NextAuth.js", "Google OAuth"],
    featured: true,
  },
  {
    slug: "job-management-platform",
    title: "Job Management Platform",
    description:
      "Recruitment management app with Kanban-style interface and LLM-powered CV summarization using LangChain and OpenAI APIs.",
    longDescription:
      "A comprehensive recruitment management system built with Next.js, Shadcn UI, Django, and PostgreSQL. Features an automated recruitment pipeline with Kanban-style interface for dynamic job and candidate tracking. Includes LLM-powered CV summarization that matches candidates to job descriptions using LangChain and OpenAI APIs.",
    technologies: ["Next.js", "Shadcn UI", "Django", "Django REST Framework", "PostgreSQL", "LangChain", "OpenAI API"],
    featured: true,
  },
  {
    slug: "resorts-landing-page",
    title: "Resorts Landing Page",
    description:
      "Responsive landing page with beautiful UI animations and transitions built with React, Next.js, and Framer Motion.",
    longDescription:
      "A visually stunning responsive landing page for a resorts website. Built with modern web technologies including React and Next.js, featuring smooth UI animations and transitions powered by Framer Motion for an engaging user experience.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Next.js", "Framer Motion"],
    featured: false,
  },
];

export const skills: Skill[] = [
  // Frontend
  { name: "React.js", category: "frontend" },
  { name: "Next.js", category: "frontend" },
  { name: "TypeScript", category: "frontend" },
  { name: "JavaScript", category: "frontend" },
  { name: "Redux", category: "frontend" },
  { name: "Framer Motion", category: "frontend" },
  { name: "HTML/CSS", category: "frontend" },
  { name: "Tailwind CSS", category: "frontend" },
  { name: "Material UI", category: "frontend" },
  { name: "Shadcn UI", category: "frontend" },
  { name: "Mantine UI", category: "frontend" },
  { name: "Jest", category: "frontend" },
  // Backend
  { name: "Node.js", category: "backend" },
  { name: "Express.js", category: "backend" },
  { name: "FastAPI", category: "backend" },
  { name: "Django", category: "backend" },
  { name: "Django REST Framework", category: "backend" },
  { name: "LangChain", category: "backend" },
  { name: "LangGraph", category: "backend" },
  // Database
  { name: "PostgreSQL", category: "database" },
  { name: "MongoDB", category: "database" },
  { name: "SQL", category: "database" },
  { name: "Prisma", category: "database" },
  // DevOps
  { name: "Git", category: "devops" },
  { name: "GitHub", category: "devops" },
  { name: "GitLab", category: "devops" },
  { name: "Docker", category: "devops" },
  { name: "docker-compose", category: "devops" },
  { name: "AWS S3", category: "devops" },
  { name: "Azure", category: "devops" },
  { name: "CI/CD", category: "devops" },
  { name: "Vercel", category: "devops" },
  // Tools
  { name: "Playwright", category: "tools" },
  { name: "Pandas", category: "tools" },
];

export const education: Education[] = [
  {
    degree: "Bachelor of Technology in Electronics and Communication Engineering (ECE)",
    institution: "Sagi Rama Krishnam Raju Engineering College",
    location: "India",
    duration: "2019 - 2023",
    description: "Foundation in electronics, programming, algorithms, and system design.",
    score: "CGPA: 8.00/10.00",
  },
  {
    degree: "M.P.C (12th Grade)",
    institution: "Narayana Techno School",
    location: "India",
    duration: "2017 - 2019",
    score: "Score: 961/1000",
  },
];

export const openSourceContributions: OpenSourceContribution[] = [
  {
    project: "stdlib",
    description: "Contributed utilities and enhancements in JavaScript/TypeScript for the stdlib library used in data processing and numerical computing.",
    highlights: [
      "6+ PRs merged",
      "Implemented functions such as @stdlib/array/base/cuany-by, @stdlib/array/base/cusome, and @stdlib/array/fs/read-ndjson",
      "Refactored modules to improve efficiency, maintainability, and test coverage",
    ],
    githubUrl: "https://github.com/stdlib-js/stdlib",
  },
  {
    project: "Zulip",
    description: "Contributed to the open-source Zulip chat application through bug fixes and feature improvements.",
    highlights: [
      "1 PR merged",
      "Bug fixes and feature improvements for the chat application",
    ],
    githubUrl: "https://github.com/zulip/zulip",
  },
];

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/contact", label: "Contact" },
];
