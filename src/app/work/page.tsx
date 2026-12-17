import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { profileData } from "@/content/profile";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container, Section, Heading } from "@/components/primitives";
import { FadeIn } from "@/components/motion/FadeIn";

export const metadata: Metadata = {
  title: `Selected Work — ${profileData.personal.name}`,
  description:
    "Curated archive of production systems, full-stack applications, and machine learning engineering case studies.",
  alternates: {
    canonical: `https://${profileData.personal.domain}/work`,
  },
};

export default function WorkIndexPage() {
  const projects = profileData.projects;
  const totalProjects = String(projects.length).padStart(2, "0");

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-text-primary">
      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Section spacing="md" bordered className="pt-10 sm:pt-14">
          <Container>
            {/* Top Bar */}
            <FadeIn>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-border-hairline font-mono text-xs uppercase tracking-wider">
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
            <FadeIn delay={0.05}>
              <div className="mb-12">
                <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-wider text-text-muted mb-3">
                  <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                  <span className="text-text-secondary font-medium">01</span>
                  <span>/</span>
                  <span className="tracking-widest">Work Archive</span>
                </div>
                <Heading as="h1" size="display" className="mb-4 max-w-3xl">
                  Selected Systems &amp; Case Studies
                </Heading>
                <p className="text-base sm:text-lg text-text-secondary max-w-[62ch] font-light leading-relaxed">
                  Engineering dossiers documenting architecture decisions, technical constraints, and delivered software across full-stack web systems and computer vision.
                </p>
              </div>
            </FadeIn>

            {/* Editorial Catalogue List */}
            <div className="border-t border-border-hairline divide-y divide-border-hairline">
              {projects.map((project, index) => {
                const indexNum = String(index + 1).padStart(2, "0");
                const thumb = project.images[0];

                return (
                  <FadeIn key={project.slug} delay={0.03 * Math.min(index, 6)}>
                    <article className="group py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
                      {/* Index + Thumbnail */}
                      <div className="lg:col-span-4 flex items-start gap-4">
                        <span className="font-mono text-xs text-accent pt-1 shrink-0">
                          {indexNum}
                        </span>
                        <Link
                          href={`/work/${project.slug}`}
                          className="corner-ticks relative block w-full aspect-[16/10] border border-border-hairline bg-surface-subtle rounded-xs overflow-hidden hover-glow"
                        >
                          {thumb ? (
                            <Image
                              src={thumb.src}
                              alt={thumb.alt}
                              fill
                              sizes="(max-width: 1024px) 100vw, 360px"
                              className="object-contain p-1.5 transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center font-mono text-[11px] uppercase tracking-wider text-text-muted">
                              No Preview
                            </div>
                          )}
                        </Link>
                      </div>

                      {/* Title, Tagline & Stack */}
                      <div className="lg:col-span-6 space-y-3">
                        <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] uppercase tracking-wider text-text-muted">
                          <span className="text-accent font-medium">
                            {project.category}
                          </span>
                          <span>/</span>
                          <span>{project.year}</span>
                          <span>/</span>
                          <span>{project.role}</span>
                        </div>

                        <h2 className="font-serif text-2xl sm:text-3xl text-text-primary font-normal">
                          <Link
                            href={`/work/${project.slug}`}
                            className="hover:text-accent transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h2>

                        <p className="text-sm text-text-secondary leading-relaxed max-w-[60ch]">
                          {project.tagline}
                        </p>

                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {project.technologies.slice(0, 5).map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 font-mono text-[11px] bg-surface-subtle border border-border-hairline rounded-xs text-text-secondary"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="lg:col-span-2 flex lg:flex-col items-start lg:items-end justify-between gap-3 font-mono text-xs uppercase tracking-wider">
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 border border-border-hairline bg-surface hover:border-accent hover:text-accent rounded-xs transition-colors"
                        >
                          <span>Dossier</span>
                          <span>→</span>
                        </Link>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-muted hover:text-accent transition-colors px-1"
                          >
                            Live ↗
                          </a>
                        )}
                      </div>
                    </article>
                  </FadeIn>
                );
              })}
            </div>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
