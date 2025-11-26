"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { TextReveal, WordReveal, FadeIn, GradientOrb, FloatingParticles, MagneticWrapper } from "@/components/animations";
import { Button } from "@/components/ui";
import { personalInfo } from "@/lib/data";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

// Hook to detect mobile devices
function useIsMobile() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  return isMobile;
}

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const isMobile = useIsMobile();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Disable parallax transforms on mobile
  const y1 = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -250]);
  const y3 = useTransform(scrollYProgress, [0, 1], [0, isMobile ? 0 : -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, isMobile ? 1 : 0]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1, isMobile ? 1 : 0.95]);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Animated background with parallax orbs */}
      <div className="absolute inset-0 -z-10">
        {/* Grid pattern */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:24px_24px]" />

        {/* Floating particles */}
        <FloatingParticles count={30} />

        {/* Parallax gradient orbs */}
        {!prefersReducedMotion ? (
          <>
            <motion.div
              style={{ y: y1 }}
              className="absolute top-20 left-[10%]"
            >
              <GradientOrb color="accent" size="xl" />
            </motion.div>
            <motion.div
              style={{ y: y2 }}
              className="absolute bottom-20 right-[10%]"
            >
              <GradientOrb color="purple" size="lg" />
            </motion.div>
            <motion.div
              style={{ y: y3 }}
              className="absolute top-1/2 right-[20%]"
            >
              <GradientOrb color="blue" size="md" />
            </motion.div>
            <motion.div
              style={{ y: y1 }}
              className="absolute bottom-1/3 left-[15%]"
            >
              <GradientOrb color="pink" size="sm" />
            </motion.div>
          </>
        ) : (
          <>
            <div className="absolute top-20 left-[10%]">
              <div className="w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
            </div>
            <div className="absolute bottom-20 right-[10%]">
              <div className="w-72 h-72 bg-purple-500/10 rounded-full blur-3xl" />
            </div>
          </>
        )}
      </div>

      {/* Main content with scroll-based fade */}
      <motion.div
        style={!prefersReducedMotion ? { opacity, scale } : {}}
        className="mx-auto max-w-6xl px-6 py-32 text-center relative z-10"
      >
        {/* Greeting badge */}
        <FadeIn delay={0.2}>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-card/50 backdrop-blur-sm mb-6"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-sm text-muted-foreground">Available for work</span>
          </motion.div>
        </FadeIn>

        {/* Greeting */}
        <FadeIn delay={0.3}>
          <p className="text-muted-foreground text-lg mb-4">
            Hi, I&apos;m
          </p>
        </FadeIn>

        {/* Name with character reveal */}
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight mb-6 break-words">
          <TextReveal text={personalInfo.name} delay={0.4} />
        </h1>

        {/* Title with gradient */}
        <div className="text-xl sm:text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-medium mb-8">
          <span className="bg-gradient-to-r from-accent via-purple-500 to-accent bg-clip-text text-transparent bg-[size:200%] animate-gradient">
            <WordReveal text={personalInfo.title} delay={0.8} />
          </span>
        </div>

        {/* Short bio */}
        <FadeIn delay={1.2} className="max-w-2xl mx-auto px-4">
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
            {personalInfo.shortBio}
          </p>
        </FadeIn>

        {/* CTAs with magnetic effect */}
        <FadeIn delay={1.5} className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8 sm:mt-10 px-4">
          <MagneticWrapper strength={0.2}>
            <Button href="/projects" size="lg" className="group">
              <span>View My Work</span>
              <motion.svg
                className="ml-2 w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                initial={{ x: 0 }}
                whileHover={{ x: 4 }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 8l4 4m0 0l-4 4m4-4H3"
                />
              </motion.svg>
            </Button>
          </MagneticWrapper>
          <MagneticWrapper strength={0.2}>
            <Button href="/contact" variant="outline" size="lg">
              Get In Touch
            </Button>
          </MagneticWrapper>
        </FadeIn>

        {/* Tech stack preview */}
        <FadeIn delay={1.8} className="mt-10 md:mt-16">
          <p className="text-xs text-muted-foreground uppercase tracking-widest mb-4">Tech Stack</p>
          <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 md:gap-6 text-muted-foreground px-4">
            {["React", "Next.js", "Node.js", "Django", "LangChain", "PostgreSQL"].map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2 + i * 0.1 }}
                className="text-xs sm:text-sm font-medium hover:text-accent transition-colors cursor-default"
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </FadeIn>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2.5, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex flex-col items-center text-muted-foreground"
        >
          <span className="text-xs uppercase tracking-widest mb-2">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              className="w-1.5 h-1.5 rounded-full bg-accent"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
