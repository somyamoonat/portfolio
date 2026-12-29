import type { Metadata } from "next";
import { profileData } from "@/content/profile";
import { Header } from "@/components/layout/Header";
import { Hero } from "@/components/sections/Hero";
import { ImpactMetrics } from "@/components/sections/ImpactMetrics";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Education } from "@/components/sections/Education";
import { Skills } from "@/components/sections/Skills";
import { Testimonials } from "@/components/sections/Testimonials";
import { Writing } from "@/components/sections/Writing";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Somya Moonat — CS Undergrad · Full-Stack & ML Systems",
  description: profileData.personal.statement,
  alternates: {
    canonical: `https://${profileData.personal.domain}`,
  },
  openGraph: {
    title: "Somya Moonat — CS Undergrad · Full-Stack & ML Systems",
    description: profileData.personal.statement,
    url: `https://${profileData.personal.domain}`,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: `${profileData.personal.name} — CS Undergrad · Full-Stack & ML Systems`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Somya Moonat — CS Undergrad · Full-Stack & ML Systems",
    description: profileData.personal.statement,
    images: ["/og-image.png"],
  },
};

export default function Home() {
  return (
    <div id="top" className="min-h-screen flex flex-col bg-transparent text-text-primary">
      {/* Accessible Skip-to-content Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:bg-surface focus:text-text-primary focus:border focus:border-border-strong focus:outline-accent font-mono text-xs uppercase tracking-wider shadow-sm"
      >
        Skip to content
      </a>

      {/* Header: Slim, quiet, sticky with border on scroll */}
      <Header />

      {/* Main Content Landmark */}
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
        {/* 00 / HERO: Large Typographic Statement */}
        <Hero />

        {/* Quantified Engineering Impact Ledger */}
        <ImpactMetrics />

        {/* 01 / SELECTED WORK: Editorial Numbered List with Hover Preview */}
        <SelectedWork />

        {/* 02 / ABOUT: Human Bio, 4:5 Refined Portrait Frame, and Currently List */}
        <About />

        {/* 03 / EXPERIENCE: Two-Column Timeline Ledger */}
        <Experience />

        {/* 04 / EDUCATION: Compact Typographic Degrees & Certifications */}
        <Education />

        {/* 05 / SKILLS: Plain Text Lists Grouped by Category */}
        <Skills />

        {/* 06 / ENDORSEMENTS: Peer, Mentor & Collaborator Endorsements */}
        <Testimonials />

        {/* 07 / PERSPECTIVES: Technical Writing & Insights */}
        <Writing />

        {/* 08 / CONTACT: Inquiries & Direct Conversion */}
        <Contact />
      </main>

      {/* Footer: Minimal Landmark */}
      <Footer />
    </div>
  );
}
