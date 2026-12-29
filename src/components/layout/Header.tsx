"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { profileData } from "@/content/profile";
import { useState, useEffect, useRef, useMemo } from "react";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { ProjectManager } from "@/components/admin/ProjectManager";
import { CommandPalette } from "@/components/ui/CommandPalette";
import { motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from "motion/react";

export function Header() {
  const pathname = usePathname();
  const isWorkRoute = pathname?.startsWith("/work");

  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [projectManagerOpen, setProjectManagerOpen] = useState(false);
  const [commandPaletteOpen, setCommandPaletteOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 400,
    damping: 35,
    restDelta: 0.001,
  });

  const navLinks = useMemo(
    () => [
      { href: "/#work", sectionId: "work", label: "Work" },
      { href: "/#about", sectionId: "about", label: "About" },
      { href: "/#experience", sectionId: "experience", label: "Background" },
      ...(profileData.testimonials.length > 0
        ? [{ href: "/#endorsements", sectionId: "endorsements", label: "Endorsements" }]
        : []),
      { href: "/#writing", sectionId: "writing", label: "Writing" },
      { href: "/#contact", sectionId: "contact", label: "Contact" },
    ],
    []
  );

  // Scroll-spy for homepage sections
  useEffect(() => {
    if (pathname !== "/") {
      return;
    }

    const elements = navLinks
      .map((link) => document.getElementById(link.sectionId))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5, 0.75],
      }
    );

    elements.forEach((el) => observer.observe(el));

    const handleTopClear = () => {
      if (window.scrollY < 260) {
        setActiveSection(null);
      }
    };
    window.addEventListener("scroll", handleTopClear, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", handleTopClear);
    };
  }, [pathname, navLinks]);

  useEffect(() => {
    const handleOpenAdmin = () => setProjectManagerOpen(true);
    const handleOpenCmd = () => setCommandPaletteOpen(true);

    window.addEventListener("open-project-manager", handleOpenAdmin);
    window.addEventListener("open-command-palette", handleOpenCmd);

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === "E" || e.key === "e")) {
        e.preventDefault();
        setProjectManagerOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && (e.key === "k" || e.key === "K")) {
        e.preventDefault();
        setCommandPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);

    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("admin") === "1" || params.get("edit") === "1") {
        setTimeout(() => setProjectManagerOpen(true), 0);
      }
    }

    return () => {
      window.removeEventListener("open-project-manager", handleOpenAdmin);
      window.removeEventListener("open-command-palette", handleOpenCmd);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setMobileMenuOpen(false);
        triggerRef.current?.focus();
        return;
      }

      if (e.key === "Tab" && menuRef.current) {
        const focusableElements = menuRef.current.querySelectorAll<
          HTMLAnchorElement | HTMLButtonElement
        >('a[href], button:not([disabled])');

        if (focusableElements.length === 0) return;

        const firstElement = focusableElements[0];
        const lastElement = focusableElements[focusableElements.length - 1];

        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        } else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    const firstFocusable = menuRef.current?.querySelector<HTMLElement>(
      'a[href], button:not([disabled])'
    );
    firstFocusable?.focus();

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    triggerRef.current?.focus();
  };

  const currentIndicatorHref =
    hoveredNav ??
    (isWorkRoute
      ? "/#work"
      : activeSection
        ? `/#${activeSection}`
        : null);

  const pillSurfaceClass = `rounded-full border border-border-hairline backdrop-blur-md transition-all duration-300 ${
    scrolled
      ? "bg-surface/95 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.12)]"
      : "bg-surface/85 shadow-[0_4px_20px_-8px_rgba(0,0,0,0.06)]"
  }`;

  const containerWidthClass = isWorkRoute
    ? "max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12"
    : "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8";

  return (
    <header
      role="banner"
      className="sticky top-0 z-40 w-full pt-3 sm:pt-4 pb-2 pointer-events-none"
    >
      {/* Editorial reading progress hairline at top edge */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2px] bg-accent origin-left pointer-events-none z-50"
        aria-hidden="true"
      />

      <div className={containerWidthClass}>
        {/* Desktop 3-Pill Floating Navbar */}
        <div className="hidden lg:flex items-center justify-between gap-4">
          {/* Left Pill: Identity & Status */}
          <Link
            href="/"
            className={`pointer-events-auto group ${pillSurfaceClass} px-4 py-2 inline-flex items-center gap-2.5 hover:border-border-strong hover:-translate-y-[0.5px] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-accent`}
          >
            <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-text-primary group-hover:text-accent transition-colors duration-300">
              {profileData.personal.name}
            </span>
            <span className="h-3.5 w-px bg-border-hairline" aria-hidden="true" />
            <span className="text-xs text-text-secondary font-sans transition-colors duration-300 group-hover:text-text-primary">
              Portfolio
            </span>
            <span
              className="w-1.5 h-1.5 rounded-full bg-accent shrink-0 transition-transform duration-300 group-hover:scale-125"
              aria-hidden="true"
            />
          </Link>

          {/* Center Pill: Primary Navigation with Scroll-Spy + Smooth Hover Glide */}
          <nav
            aria-label="Primary Navigation"
            className={`pointer-events-auto relative flex items-center gap-0.5 font-mono text-[11px] uppercase tracking-wider text-text-secondary ${pillSurfaceClass} px-2 py-1.5`}
            onMouseLeave={() => setHoveredNav(null)}
          >
            {navLinks.map((link) => {
              const isHighlighted = currentIndicatorHref === link.href;
              const isCurrentSection =
                (isWorkRoute && link.sectionId === "work") ||
                (!isWorkRoute && activeSection === link.sectionId);

              return (
                <a
                  key={link.href}
                  href={link.href}
                  onMouseEnter={() => setHoveredNav(link.href)}
                  aria-current={isCurrentSection ? "true" : undefined}
                  className={`relative transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center py-1.5 px-3.5 rounded-full focus-visible:outline-2 focus-visible:outline-accent ${
                    isHighlighted
                      ? "text-text-primary font-medium"
                      : "hover:text-text-primary"
                  }`}
                >
                  <AnimatePresence>
                    {isHighlighted && !shouldReduceMotion && (
                      <motion.span
                        layoutId="headerNavHover"
                        initial={{ opacity: 0, scale: 0.94 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.94 }}
                        transition={{
                          layout: {
                            type: "spring",
                            stiffness: 260,
                            damping: 26,
                            mass: 0.8,
                          },
                          opacity: { duration: 0.18, ease: "easeOut" },
                          scale: { duration: 0.18, ease: "easeOut" },
                        }}
                        className="absolute inset-0 bg-surface-subtle border border-border-hairline rounded-full -z-10 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.06)]"
                      />
                    )}
                  </AnimatePresence>
                  {isHighlighted && shouldReduceMotion && (
                    <span className="absolute inset-0 bg-surface-subtle border border-border-hairline rounded-full -z-10" />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </a>
              );
            })}
          </nav>

          {/* Right Pill: Search, Theme Toggle & Nested Primary Action */}
          <div
            className={`pointer-events-auto ${pillSurfaceClass} pl-3 pr-1.5 py-1.5 inline-flex items-center gap-2`}
          >
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="group font-mono text-[11px] text-text-muted hover:text-text-primary px-2.5 py-1 rounded-full hover:bg-surface-subtle transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-accent cursor-pointer"
              aria-label="Search portfolio and quick actions (Cmd + K)"
              title="Quick Search & Commands (⌘K / Ctrl+K)"
            >
              <svg
                className="w-3.5 h-3.5 text-text-muted group-hover:text-accent transition-colors duration-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <kbd className="text-[10px] font-mono leading-none text-text-secondary group-hover:text-text-primary transition-colors duration-300">
                ⌘K
              </kbd>
            </button>

            <span className="h-3.5 w-px bg-border-hairline" aria-hidden="true" />

            <ThemeToggle />

            <a
              href={profileData.contact.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group ml-0.5 rounded-full bg-text-primary text-canvas hover:bg-accent hover:text-on-accent px-4 py-1.5 font-mono text-[11px] uppercase tracking-wider font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] inline-flex items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-accent"
              aria-label="View or download resume (opens in new tab)"
            >
              <span>Resume</span>
              <span
                className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                →
              </span>
            </a>
          </div>
        </div>

        {/* Mobile / Tablet Floating Pill */}
        <div
          className={`pointer-events-auto flex lg:hidden items-center justify-between gap-2 ${pillSurfaceClass} px-4 py-1.5`}
        >
          <Link
            href="/"
            className="font-mono text-xs uppercase tracking-wider text-text-primary hover:text-accent transition-colors font-medium inline-flex items-center gap-2 py-1"
          >
            <span>{profileData.personal.name}</span>
            <span
              className="w-1.5 h-1.5 rounded-full bg-accent shrink-0"
              aria-hidden="true"
            />
          </Link>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setCommandPaletteOpen(true)}
              className="font-mono text-[11px] text-text-muted hover:text-text-primary px-2 py-1 rounded-full hover:bg-surface-subtle transition-colors inline-flex items-center gap-1 min-h-[38px] cursor-pointer"
              aria-label="Open command search"
            >
              <kbd className="text-[10px] font-mono text-text-secondary">⌘K</kbd>
            </button>
            <ThemeToggle />
            <motion.button
              ref={triggerRef}
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="font-mono text-[11px] uppercase tracking-wider text-text-primary bg-surface-subtle border border-border-hairline px-3 py-1.5 rounded-full focus-visible:outline-2 focus-visible:outline-accent cursor-pointer min-h-[36px] inline-flex items-center justify-center"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav-dialog"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            >
              {mobileMenuOpen ? "Close" : "Menu"}
            </motion.button>
          </div>
        </div>

        {/* Accessible Animated Mobile & Tablet Navigation Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              id="mobile-nav-dialog"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile Navigation"
              ref={menuRef}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 320, damping: 28 }
              }
              className="pointer-events-auto mt-2 overflow-hidden lg:hidden rounded-2xl border border-border-hairline bg-surface/95 backdrop-blur-md shadow-[0_16px_40px_-12px_rgba(0,0,0,0.15)] px-5 py-5 flex flex-col gap-4 font-mono text-xs uppercase tracking-wider"
            >
              <div className="flex items-center gap-2 text-[11px] text-text-muted pb-3 border-b border-border-hairline">
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-accent animate-pulse" />
                <span>{profileData.personal.status.statusText}</span>
              </div>

              <nav aria-label="Mobile Menu Navigation" className="flex flex-col gap-1">
                {navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={closeMobileMenu}
                    className="text-text-secondary hover:text-accent transition-colors min-h-[42px] flex items-center py-2 px-3 -mx-2 rounded-full hover:bg-surface-subtle/70"
                  >
                    <span className="mr-2 text-text-muted select-none">→</span>
                    <span>{link.label}</span>
                  </a>
                ))}

                <div className="pt-3 mt-2 border-t border-border-hairline">
                  <a
                    href={profileData.contact.resumeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="min-h-[42px] w-full flex items-center justify-between py-2 px-4 rounded-full bg-text-primary text-canvas hover:bg-accent hover:text-on-accent transition-colors"
                  >
                    <span>Download Resume</span>
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <ProjectManager
        isOpen={projectManagerOpen}
        onClose={() => setProjectManagerOpen(false)}
      />

      <CommandPalette
        isOpen={commandPaletteOpen}
        onClose={() => setCommandPaletteOpen(false)}
      />
    </header>
  );
}
