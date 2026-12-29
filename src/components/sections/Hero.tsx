"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { profileData } from "@/content/profile";
import { Container, Section, Button } from "@/components/primitives";
import { motion, useReducedMotion } from "motion/react";

function LiveISTClock() {
  const [time, setTime] = useState<string | null>(null);

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime(null);
      }
    };

    update();
    const id = window.setInterval(update, 30_000);
    return () => window.clearInterval(id);
  }, []);

  return (
    <span className="hidden md:inline text-text-muted tabular-nums">
      {time ? `BENGALURU · ${time} IST` : "BENGALURU · IST"}
    </span>
  );
}

export function Hero() {
  const { personal, socials, projects } = profileData;
  const shouldReduceMotion = useReducedMotion();

  const featuredProject =
    projects.find((p) => p.featured) ?? projects[0];

  const nameParts = personal.name.split(" ");
  const firstName = nameParts[0] ?? personal.name;
  const lastName = nameParts.slice(1).join(" ");

  const containerVariants = {
    hidden: { opacity: 1 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: shouldReduceMotion ? 0 : 0.05,
        delayChildren: 0,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 1, y: shouldReduceMotion ? 0 : 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: shouldReduceMotion
        ? { duration: 0 }
        : {
            type: "spring" as const,
            stiffness: 160,
            damping: 22,
            mass: 0.7,
          },
    },
  };

  const openCommandPalette = () => {
    window.dispatchEvent(new CustomEvent("open-command-palette"));
  };

  return (
    <Section
      spacing="md"
      bordered
      className="relative pt-10 sm:pt-14 md:pt-16 pb-14 sm:pb-20 overflow-hidden"
    >
      {/* Architectural compass / hairline geometric accent */}
      <svg
        aria-hidden="true"
        viewBox="0 0 800 600"
        fill="none"
        className="pointer-events-none absolute right-0 top-0 h-full w-auto opacity-[0.18] dark:opacity-[0.14] text-border-strong select-none"
      >
        <circle cx="620" cy="180" r="240" stroke="currentColor" strokeWidth="1" strokeDasharray="4 6" />
        <circle cx="620" cy="180" r="160" stroke="currentColor" strokeWidth="1" />
        <line x1="620" y1="-60" x2="620" y2="420" stroke="currentColor" strokeWidth="1" />
        <line x1="380" y1="180" x2="860" y2="180" stroke="currentColor" strokeWidth="1" />
      </svg>

      <Container className="relative z-10">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
        >
          {/* Editorial Masthead Bar */}
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-10 sm:mb-12 border-b border-border-hairline font-mono text-[11px] uppercase tracking-widest text-text-muted"
          >
            <div className="flex items-center gap-2.5">
              <span className="text-accent font-semibold">[00 / INDEX]</span>
              <span className="text-border-subtle" aria-hidden="true">
                /
              </span>
              <span className="text-text-secondary">{personal.domain}</span>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              {personal.status.availableForWork && (
                <span className="inline-flex items-center gap-2 text-text-primary">
                  <span className="relative flex h-2 w-2" aria-hidden="true">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-60" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                  </span>
                  <span className="hidden sm:inline">{personal.status.statusText}</span>
                  <span className="sm:hidden">Open to internships</span>
                </span>
              )}
              <span className="text-border-subtle hidden md:inline" aria-hidden="true">
                ·
              </span>
              <LiveISTClock />
            </div>
          </motion.div>

          {/* 12-Column Asymmetrical Monograph Spread */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            {/* Left Column: Statement, Typography & Primary Actions */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <div>
                <motion.div
                  variants={itemVariants}
                  className="font-mono text-xs uppercase tracking-widest text-accent font-medium mb-4 sm:mb-5"
                >
                  {personal.heroEyebrowRole}
                </motion.div>

                <motion.h1
                  variants={itemVariants}
                  className="font-serif text-6xl sm:text-7xl md:text-8xl lg:text-[7.25rem] tracking-tight leading-[0.88] font-normal text-text-primary mb-7 sm:mb-9"
                >
                  <span className="block">{firstName}</span>
                  {lastName && (
                    <span className="block">
                      {lastName}
                      <span className="text-accent" aria-hidden="true">
                        .
                      </span>
                    </span>
                  )}
                </motion.h1>

                <motion.p
                  variants={itemVariants}
                  className="font-sans font-light text-base sm:text-lg md:text-xl text-text-secondary leading-relaxed max-w-[48ch] mb-8 sm:mb-10"
                >
                  {personal.heroSubline}
                </motion.p>
              </div>

              {/* Actions & Social Links */}
              <motion.div variants={itemVariants} className="space-y-5">
                <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                  <Button
                    variant="primary"
                    href="#contact"
                    className="rounded-xs"
                  >
                    <span>GET IN TOUCH</span>
                    <span
                      className="text-accent group-hover:text-on-accent transition-colors select-none"
                      aria-hidden="true"
                    >
                      →
                    </span>
                  </Button>

                  <Button
                    variant="secondary"
                    href="#work"
                    className="rounded-xs"
                  >
                    <span>SELECTED WORK</span>
                    <span className="text-text-muted select-none" aria-hidden="true">
                      ↓
                    </span>
                  </Button>
                </div>

                <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-2 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                  {socials.github && (
                    <a
                      href={socials.github.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-accent transition-colors py-1"
                    >
                      <span>GITHUB</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {socials.linkedin && (
                    <a
                      href={socials.linkedin.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-accent transition-colors py-1"
                    >
                      <span>LINKEDIN</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                  {socials.x && (
                    <a
                      href={socials.x.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-accent transition-colors py-1"
                    >
                      <span>X / TWITTER</span>
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>
              </motion.div>
            </div>

            {/* Right Column: Structured Engineering Dossier Card */}
            <motion.aside
              variants={itemVariants}
              aria-label="Engineering Dossier"
              className="lg:col-span-5 border border-border-strong bg-surface/85 backdrop-blur-md corner-ticks"
            >
              {/* Dossier Header */}
              <div className="px-5 py-3 border-b border-border-hairline flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-text-muted bg-surface-subtle/50">
                <span>DOSSIER // 2026</span>
                <span className="text-text-secondary">B.TECH CS (AI & ML)</span>
              </div>

              {/* Identity Strip */}
              <div className="p-5 border-b border-border-hairline flex items-center gap-4">
                {personal.photo ? (
                  <div className="relative w-16 h-20 shrink-0 border border-border-subtle overflow-hidden bg-surface-subtle">
                    <Image
                      src={personal.photo}
                      alt={`Portrait of ${personal.name}`}
                      fill
                      sizes="64px"
                      priority
                      className="object-cover object-center grayscale contrast-110"
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="w-16 h-16 shrink-0 border border-border-subtle bg-surface-subtle flex items-center justify-center font-serif text-3xl tracking-tight text-text-primary select-none"
                  >
                    {personal.name
                      .split(" ")
                      .map((part) => part[0])
                      .join("")}
                  </div>
                )}
                <div className="min-w-0">
                  <div className="font-serif text-xl text-text-primary leading-tight">
                    {personal.name}
                  </div>
                  <div className="font-mono text-[11px] text-text-secondary mt-1 truncate">
                    Bosscoder School of Technology
                  </div>
                  <div className="font-mono text-[10px] uppercase tracking-wider text-text-muted mt-1">
                    {personal.location}
                  </div>
                </div>
              </div>

              {/* Core Focus Index */}
              <div className="divide-y divide-border-hairline border-b border-border-hairline">
                <div className="px-5 py-2.5 font-mono text-[10px] uppercase tracking-widest text-text-muted bg-surface-subtle/30">
                  CORE ENGINEERING FOCUS
                </div>
                {personal.heroFocusItems.map((item, idx) => (
                  <motion.div
                    key={item}
                    whileHover={
                      shouldReduceMotion
                        ? undefined
                        : {
                            x: 3,
                            backgroundColor: "var(--surface-subtle)",
                            transition: { type: "spring", stiffness: 400, damping: 28 },
                          }
                    }
                    className="px-5 py-3 flex items-center justify-between font-mono text-xs transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-accent font-semibold">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-text-primary font-medium">{item}</span>
                    </div>
                    <span className="text-text-muted text-[10px]" aria-hidden="true">
                      /
                    </span>
                  </motion.div>
                ))}
              </div>

              {/* Featured Build Spotlight */}
              {featuredProject && (
                <div className="p-5 bg-surface-subtle/25">
                  <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-widest text-text-muted mb-2">
                    <span className="text-accent font-semibold">FEATURED BUILD</span>
                    <span>
                      {featuredProject.category} · {featuredProject.year}
                    </span>
                  </div>
                  <Link
                    href={`/work/${featuredProject.slug}`}
                    className="group block focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <div className="font-serif text-xl text-text-primary group-hover:text-accent transition-colors leading-snug">
                      {featuredProject.title}
                    </div>
                    <p className="text-xs text-text-secondary leading-relaxed mt-1.5 line-clamp-2">
                      {featuredProject.tagline}
                    </p>
                    <div className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-text-primary group-hover:text-accent transition-colors">
                      <span>VIEW CASE STUDY</span>
                      <span
                        className="transition-transform duration-150 group-hover:translate-x-1"
                        aria-hidden="true"
                      >
                        →
                      </span>
                    </div>
                  </Link>
                </div>
              )}

              {/* Dossier Footer */}
              <div className="px-5 py-2.5 border-t border-border-hairline flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-text-muted">
                <span>{socials.github?.handle ?? "@somyamoonat"}</span>
                <button
                  type="button"
                  onClick={openCommandPalette}
                  className="hover:text-accent transition-colors cursor-pointer inline-flex items-center gap-1.5"
                >
                  <span>QUICK SEARCH</span>
                  <kbd className="px-1 py-0.5 bg-surface border border-border-subtle text-[9px] text-text-secondary">
                    ⌘K
                  </kbd>
                </button>
              </div>
            </motion.aside>
          </div>
        </motion.div>
      </Container>
    </Section>
  );
}
