import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { profileData } from "@/content/profile";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Container, Section, Heading } from "@/components/primitives";
import { DevPlaceholderBadge } from "@/components/ui/DevPlaceholderBadge";
import { FadeIn } from "@/components/motion/FadeIn";
import { ProjectGallery } from "@/components/work/ProjectGallery";

interface ProjectPageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return profileData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = profileData.projects.find((p) => p.slug === slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  const pageTitle = `${project.title} — ${profileData.personal.name}`;
  const pageDescription = `${project.tagline} ${project.problem}`;
  const ogImageUrl = project.images[0]?.src || "/og-image.png";

  return {
    title: {
      absolute: pageTitle,
    },
    description: pageDescription,
    alternates: {
      canonical: `https://${profileData.personal.domain}/work/${project.slug}`,
    },
    openGraph: {
      title: pageTitle,
      description: pageDescription,
      url: `https://${profileData.personal.domain}/work/${project.slug}`,
      siteName: profileData.personal.name,
      type: "article",
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: pageTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: pageTitle,
      description: pageDescription,
      creator: "@somyamoonat",
      images: [ogImageUrl],
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const projectIndex = profileData.projects.findIndex((p) => p.slug === slug);

  if (projectIndex === -1) {
    notFound();
  }

  const project = profileData.projects[projectIndex];
  const prevProject =
    projectIndex > 0 ? profileData.projects[projectIndex - 1] : null;
  const nextProject =
    projectIndex < profileData.projects.length - 1
      ? profileData.projects[projectIndex + 1]
      : null;

  const dossierNumber = String(projectIndex + 1).padStart(2, "0");
  const totalProjects = String(profileData.projects.length).padStart(2, "0");

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: `https://${profileData.personal.domain}`,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Work",
            item: `https://${profileData.personal.domain}/work`,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: project.title,
            item: `https://${profileData.personal.domain}/work/${project.slug}`,
          },
        ],
      },
      {
        "@type": "SoftwareSourceCode",
        name: project.title,
        headline: project.tagline,
        description: `${project.tagline} ${project.problem}`,
        url: `https://${profileData.personal.domain}/work/${project.slug}`,
        author: {
          "@type": "Person",
          name: profileData.personal.name,
          url: `https://${profileData.personal.domain}`,
        },
        image: project.images[0]?.src
          ? project.images[0].src.startsWith("http")
            ? project.images[0].src
            : `https://${profileData.personal.domain}${project.images[0].src}`
          : `https://${profileData.personal.domain}/og-image.png`,
        programmingLanguage: project.technologies,
        codeRepository: project.githubUrl,
      },
    ],
  };

  return (
    <div className="min-h-screen flex flex-col bg-transparent text-text-primary">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />

      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        <Section spacing="md" bordered className="pt-10 sm:pt-14">
          <Container>
            {/* Top Editorial Bar: Breadcrumb + Dossier Index */}
            <FadeIn>
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 mb-10 border-b border-border-hairline font-mono text-xs uppercase tracking-wider">
                <div className="flex items-center gap-3 text-text-muted">
                  <Link
                    href="/#work"
                    className="inline-flex items-center gap-2 hover:text-accent transition-colors py-1 px-1.5 -mx-1.5 rounded-xs focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    <span>←</span>
                    <span>Selected Work</span>
                  </Link>
                  <span className="text-border-strong">/</span>
                  <Link
                    href="/work"
                    className="hover:text-text-primary transition-colors py-1 px-1.5 -mx-1.5 rounded-xs"
                  >
                    Archive
                  </Link>
                </div>

                <div className="flex items-center gap-3 text-text-muted">
                  <span className="text-text-secondary">
                    Dossier {dossierNumber} / {totalProjects}
                  </span>
                  <span className="text-border-strong">·</span>
                  <span>{project.year}</span>
                </div>
              </div>
            </FadeIn>

            {/* Asymmetrical Editorial Hero + Technical Spec Sheet */}
            <FadeIn delay={0.05}>
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start mb-12">
                {/* Left: Title, Tagline, Primary Actions */}
                <div className="lg:col-span-7">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-xs mb-4">
                    <span className="inline-flex items-center gap-2 text-accent uppercase tracking-wider font-medium">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                      {project.category}
                    </span>
                    <span className="text-text-muted">/</span>
                    <span className="text-text-secondary">{project.year}</span>
                    <DevPlaceholderBadge placeholder={project.placeholder} />
                  </div>

                  <Heading as="h1" size="display" className="mb-5">
                    {project.title}
                  </Heading>

                  <p className="text-base sm:text-xl text-text-secondary max-w-[60ch] font-light leading-relaxed mb-8">
                    {project.tagline}
                  </p>

                  {(project.liveUrl || project.githubUrl) && (
                    <div className="flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-5 py-2.5 font-mono text-xs uppercase tracking-wider bg-accent text-on-accent hover:bg-accent-hover rounded-xs transition-colors font-medium shadow-xs focus-visible:outline-2 focus-visible:outline-accent"
                        >
                          <span>Launch Live App</span>
                          <span>↗</span>
                        </a>
                      )}
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs uppercase tracking-wider bg-surface border border-border-hairline text-text-primary hover:border-accent hover:text-accent rounded-xs transition-colors focus-visible:outline-2 focus-visible:outline-accent"
                        >
                          <svg
                            className="w-4 h-4 fill-current"
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                          >
                            <path
                              fillRule="evenodd"
                              clipRule="evenodd"
                              d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                            />
                          </svg>
                          <span>Source Code</span>
                          <span className="text-text-muted">↗</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>

                {/* Right: Swiss Tabular Specification Sheet */}
                <div className="lg:col-span-5">
                  <div className="corner-ticks border border-border-hairline glass-card rounded-xs font-mono text-xs">
                    <div className="px-4 py-2.5 border-b border-border-hairline bg-surface-subtle/60 flex items-center justify-between text-[11px] uppercase tracking-wider text-text-muted">
                      <span>Specification Sheet</span>
                      <span className="text-text-secondary">REF #{dossierNumber}</span>
                    </div>

                    <dl className="divide-y divide-border-hairline">
                      <div className="grid grid-cols-3 gap-3 px-4 py-3">
                        <dt className="text-text-muted uppercase tracking-wider text-[11px]">
                          Role
                        </dt>
                        <dd className="col-span-2 text-text-primary">
                          {project.role}
                        </dd>
                      </div>

                      <div className="grid grid-cols-3 gap-3 px-4 py-3">
                        <dt className="text-text-muted uppercase tracking-wider text-[11px]">
                          Timeline
                        </dt>
                        <dd className="col-span-2 text-text-primary">
                          {project.year}
                        </dd>
                      </div>

                      <div className="grid grid-cols-3 gap-3 px-4 py-3">
                        <dt className="text-text-muted uppercase tracking-wider text-[11px]">
                          Status
                        </dt>
                        <dd className="col-span-2 flex items-center gap-2 text-text-primary">
                          <span
                            className={`w-1.5 h-1.5 rounded-full ${
                              project.liveUrl ? "bg-emerald-500" : "bg-accent"
                            }`}
                          />
                          <span>
                            {project.liveUrl ? "Live Deployment" : "Repository"}
                          </span>
                        </dd>
                      </div>

                      <div className="grid grid-cols-3 gap-3 px-4 py-3 items-start">
                        <dt className="text-text-muted uppercase tracking-wider text-[11px] pt-0.5">
                          Stack
                        </dt>
                        <dd className="col-span-2 flex flex-wrap gap-1.5">
                          {project.technologies.map((tech) => (
                            <span
                              key={tech}
                              className="px-2 py-0.5 bg-surface-subtle border border-border-hairline rounded-xs text-[11px] text-text-secondary"
                            >
                              {tech}
                            </span>
                          ))}
                        </dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>
            </FadeIn>

            {/* Primary Plate + Interleaved Dossier + Secondary Plates */}
            <FadeIn delay={0.1}>
              <ProjectGallery
                images={project.images}
                projectTitle={project.title}
                placeholder={project.placeholder}
              >
                {/* Case Study Dossier Grid */}
                <div className="my-14 sm:my-16 border-t border-b border-border-hairline">
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* 01 / The Problem */}
                    <div className="lg:col-span-5 py-10 lg:pr-10 border-b lg:border-b-0 lg:border-r border-border-hairline">
                      <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted mb-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                        <span className="text-text-secondary font-medium">
                          01
                        </span>
                        <span>/ The Problem</span>
                      </div>
                      <h2 className="font-serif text-2xl sm:text-3xl text-text-primary font-normal mb-4">
                        Technical Constraints &amp; Motivation
                      </h2>
                      <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-[65ch]">
                        {project.problem}
                      </p>
                    </div>

                    {/* 02 / What I Built & 03 / Outcome */}
                    <div className="lg:col-span-7 py-10 lg:pl-10 space-y-10">
                      <div>
                        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted mb-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          <span className="text-text-secondary font-medium">
                            02
                          </span>
                          <span>/ Architecture &amp; Implementation</span>
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl text-text-primary font-normal mb-4">
                          What I Built
                        </h2>
                        <p className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-[65ch]">
                          {project.description}
                        </p>

                        {project.highlights && project.highlights.length > 0 && (
                          <ol className="mt-6 border-t border-border-hairline divide-y divide-border-hairline max-w-[65ch]">
                            {project.highlights.map((highlight, idx) => (
                              <li
                                key={idx}
                                className="flex items-start gap-4 py-3 text-xs sm:text-sm text-text-secondary leading-relaxed"
                              >
                                <span className="font-mono text-[11px] text-accent shrink-0 pt-0.5">
                                  {String(idx + 1).padStart(2, "0")}
                                </span>
                                <span>{highlight}</span>
                              </li>
                            ))}
                          </ol>
                        )}
                      </div>

                      <div className="pt-8 border-t border-border-hairline">
                        <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-text-muted mb-3">
                          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
                          <span className="text-text-secondary font-medium">
                            03
                          </span>
                          <span>/ Outcome &amp; Results</span>
                        </div>
                        <h2 className="font-serif text-2xl sm:text-3xl text-text-primary font-normal mb-4">
                          Delivered System
                        </h2>
                        <blockquote className="border-l-2 border-accent pl-4 sm:pl-5 text-sm sm:text-base text-text-primary leading-relaxed max-w-[65ch]">
                          {project.outcome}
                        </blockquote>
                      </div>
                    </div>
                  </div>
                </div>
              </ProjectGallery>
            </FadeIn>

            {/* Monograph Footer Navigation: Previous / Index / Next */}
            <FadeIn delay={0.15}>
              <nav
                aria-label="Project navigation"
                className="mt-16 grid grid-cols-1 sm:grid-cols-3 border border-border-hairline glass-card rounded-xs divide-y sm:divide-y-0 sm:divide-x divide-border-hairline"
              >
                {prevProject ? (
                  <Link
                    href={`/work/${prevProject.slug}`}
                    className="group flex flex-col justify-center p-5 hover:bg-surface-subtle/50 transition-colors focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted group-hover:text-accent transition-transform duration-150 group-hover:-translate-x-1 inline-block">
                      ← Previous Dossier
                    </span>
                    <span className="font-serif text-lg text-text-primary group-hover:text-accent mt-1 line-clamp-1">
                      {prevProject.title}
                    </span>
                  </Link>
                ) : (
                  <div className="p-5 flex items-center font-mono text-[11px] uppercase tracking-wider text-text-muted/60">
                    Start of Archive
                  </div>
                )}

                <Link
                  href="/work"
                  className="flex flex-col items-center justify-center p-5 text-center hover:bg-surface-subtle/50 transition-colors focus-visible:outline-2 focus-visible:outline-accent"
                >
                  <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    Catalogue
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-text-primary hover:text-accent mt-1">
                    All Projects ({totalProjects})
                  </span>
                </Link>

                {nextProject ? (
                  <Link
                    href={`/work/${nextProject.slug}`}
                    className="group flex flex-col items-end justify-center text-right p-5 hover:bg-surface-subtle/50 transition-colors focus-visible:outline-2 focus-visible:outline-accent"
                  >
                    <span className="font-mono text-[10px] uppercase tracking-wider text-text-muted group-hover:text-accent transition-transform duration-150 group-hover:translate-x-1 inline-block">
                      Next Dossier →
                    </span>
                    <span className="font-serif text-lg text-text-primary group-hover:text-accent mt-1 line-clamp-1">
                      {nextProject.title}
                    </span>
                  </Link>
                ) : (
                  <div className="p-5 flex items-center justify-end font-mono text-[11px] uppercase tracking-wider text-text-muted/60">
                    End of Archive
                  </div>
                )}
              </nav>
            </FadeIn>
          </Container>
        </Section>
      </main>

      <Footer />
    </div>
  );
}
