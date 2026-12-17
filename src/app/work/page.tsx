import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { profileData } from "@/content/profile";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Heading } from "@/components/primitives";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: `Selected Work — ${profileData.personal.name}`,
  description:
    "Curated archive of production systems, full-stack applications, and machine learning engineering case studies.",
  alternates: {
    canonical: `https://${profileData.personal.domain}/work`,
  },
};

const MINOR_WORDS = new Set(["and", "or", "for", "of", "the", "in", "on", "to", "a", "an", "with"]);

function formatDisplayTitle(title: string): string {
  if (title !== title.toLowerCase()) return title;
  return title
    .split(" ")
    .map((word, idx) => {
      if (idx !== 0 && MINOR_WORDS.has(word)) return word;
      return word.charAt(0).toUpperCase() + word.slice(1);
    })
    .join(" ");
}

export default function WorkIndexPage() {
  const projects = profileData.projects;
  const totalProjects = String(projects.length).padStart(2, "0");

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-text-primary">
      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pt-8 sm:pt-12 pb-20">
          {/* Top Bar */}
          <FadeIn>
            <div className="flex flex-wrap items-center justify-between gap-4 pb-5 mb-10 border-b border-border-hairline font-mono text-xs uppercase tracking-wider">
              <Link
                href="/"
                className="inline-flex items-center gap-2 text-text-muted hover:text-accent transition-colors py-1 px-1.5 -mx-1.5 rounded-xs"
              >
                <span>←</span>
                <span>Home</span>
              </Link>
              <span className="text-text-muted">
                Catalogue · {totalProjects} Systems
              </span>
            </div>
          </FadeIn>

          {/* Header */}
          <FadeIn delay={0.04}>
            <div className="mb-12 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-text-muted mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-text-secondary font-medium">01</span>
                  <span>/</span>
                  <span className="tracking-widest">Work Archive</span>
                </div>
                <Heading as="h1" size="display" className="max-w-3xl">
                  Selected Systems &amp; Case Studies
                </Heading>
              </div>
              <p className="text-sm sm:text-base text-text-secondary max-w-[46ch] font-light leading-relaxed">
                Engineering dossiers documenting architecture decisions, technical constraints, and delivered software across full-stack web systems and computer vision.
              </p>
            </div>
          </FadeIn>

          {/* Wide 2-Column Editorial Card Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {projects.map((project, index) => {
              const indexNum = String(index + 1).padStart(2, "0");
              const displayTitle = formatDisplayTitle(project.title);
              const thumb = project.images[0];

              return (
                <FadeIn key={project.slug} delay={0.03 * Math.min(index, 6)}>
                  <article className="corner-ticks group border border-border-hairline bg-surface/85 backdrop-blur-sm rounded-xs overflow-hidden flex flex-col h-full hover-glow">
                    {/* Card Top Bar */}
                    <div className="flex items-center justify-between px-4 py-2.5 border-b border-border-hairline bg-surface-subtle/60 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                      <div className="flex items-center gap-2">
                        <span className="text-accent font-medium">{indexNum}</span>
                        <span>/</span>
                        <span>{project.category}</span>
                      </div>
                      <span>{project.year}</span>
                    </div>

                    {/* Edge-to-Edge Thumbnail */}
                    <Link
                      href={`/work/${project.slug}`}
                      className="relative block w-full aspect-[16/10] bg-surface-subtle overflow-hidden border-b border-border-hairline"
                    >
                      {thumb ? (
                        <Image
                          src={thumb.src}
                          alt={thumb.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 680px"
                          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center font-mono text-[11px] uppercase tracking-wider text-text-muted">
                          No Preview
                        </div>
                      )}
                    </Link>

                    {/* Body */}
                    <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                      <div>
                        <h2 className="font-serif text-2xl sm:text-3xl text-text-primary font-normal mb-2">
                          <Link
                            href={`/work/${project.slug}`}
                            className="hover:text-accent transition-colors"
                          >
                            {displayTitle}
                          </Link>
                        </h2>
                        <p className="text-sm text-text-secondary leading-relaxed">
                          {project.tagline}
                        </p>
                      </div>

                      <div className="pt-4 border-t border-border-hairline flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap gap-1.5">
                          {project.technologies.slice(0, 4).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 font-mono text-[11px] bg-surface-subtle border border-border-hairline rounded-xs text-text-secondary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-center gap-3 font-mono text-xs uppercase tracking-wider shrink-0">
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-text-muted hover:text-accent transition-colors"
                            >
                              Live ↗
                            </a>
                          )}
                          <Link
                            href={`/work/${project.slug}`}
                            className="text-text-primary hover:text-accent transition-colors font-medium"
                          >
                            Dossier →
                          </Link>
                        </div>
                      </div>
                    </div>
                  </article>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
