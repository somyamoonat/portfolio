"use client";

import { profileData } from "@/content/profile";
import { Container, Link } from "@/components/primitives";
import { FadeIn } from "@/components/motion/FadeIn";

export function Footer() {
  const { personal, contact, socials } = profileData;

  const handleAdminTrigger = () => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(new CustomEvent("open-project-manager"));
    }
  };

  return (
    <footer
      role="contentinfo"
      className="py-12 border-t border-border-hairline bg-canvas/75 backdrop-blur-xs text-text-muted font-mono text-xs"
    >
      <Container>
        <FadeIn>
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pb-6 border-b border-border-hairline">
          {/* Email link */}
          <div>
            <Link
              href={`mailto:${contact.email}`}
              variant="editorial"
              className="text-xs text-text-secondary"
            >
              {contact.email}
            </Link>
          </div>

          {/* Social Links */}
          <div className="flex flex-wrap items-center gap-6">
            {socials.github && (
              <Link
                href={socials.github.url}
                variant="mono"
                external
              >
                GitHub
              </Link>
            )}
            {socials.linkedin && (
              <Link
                href={socials.linkedin.url}
                variant="mono"
                external
              >
                LinkedIn
              </Link>
            )}
            {socials.x && (
              <Link
                href={socials.x.url}
                variant="mono"
                external
              >
                X
              </Link>
            )}
            {socials.leetcode && (
              <Link
                href={socials.leetcode.url}
                variant="mono"
                external
              >
                LeetCode
              </Link>
            )}
            {socials.codeforces && (
              <Link
                href={socials.codeforces.url}
                variant="mono"
                external
              >
                Codeforces
              </Link>
            )}
            {socials.codechef && (
              <Link
                href={socials.codechef.url}
                variant="mono"
                external
              >
                CodeChef
              </Link>
            )}
          </div>
        </div>

          {/* Copyright notice - clicking © acts as a discrete access trigger for Somya */}
          <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[11px] text-text-muted">
            <button
              type="button"
              onClick={handleAdminTrigger}
              className="hover:text-text-secondary transition-colors text-left font-mono focus:outline-none"
              title=""
            >
              © 2026 {personal.name}
            </button>
            <div className="flex items-center gap-5">
              <a
                href="#top"
                className="hover:text-accent transition-colors font-mono uppercase tracking-wider"
              >
                Top ↑
              </a>
              <span>{personal.domain}</span>
            </div>
          </div>
        </FadeIn>
      </Container>
    </footer>
  );
}
