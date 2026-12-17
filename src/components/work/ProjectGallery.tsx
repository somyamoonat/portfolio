"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  type ReactNode,
} from "react";
import Image from "next/image";
import type { ProjectImage } from "@/content/profile";

interface LightboxContextValue {
  images: ProjectImage[];
  projectTitle: string;
  placeholder?: boolean;
  liveHost?: string;
  openAt: (index: number) => void;
}

const LightboxContext = createContext<LightboxContextValue | null>(null);

interface ProjectGalleryProviderProps {
  images: ProjectImage[];
  projectTitle: string;
  placeholder?: boolean;
  liveUrl?: string;
  children: ReactNode;
}

export function ProjectGalleryProvider({
  images,
  projectTitle,
  placeholder,
  liveUrl,
  children,
}: ProjectGalleryProviderProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const liveHost = liveUrl
    ? liveUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")
    : undefined;

  const close = useCallback(() => setActiveIndex(null), []);

  const prev = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current - 1 + images.length) % images.length
    );
  }, [images.length]);

  const next = useCallback(() => {
    setActiveIndex((current) =>
      current === null ? null : (current + 1) % images.length
    );
  }, [images.length]);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") prev();
      else if (e.key === "ArrowRight") next();
    };

    window.addEventListener("keydown", handleKeyDown);
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = originalOverflow;
    };
  }, [activeIndex, close, prev, next]);

  const padIndex = (idx: number) => String(idx + 1).padStart(2, "0");

  return (
    <LightboxContext.Provider
      value={{
        images,
        projectTitle,
        placeholder,
        liveHost,
        openAt: setActiveIndex,
      }}
    >
      {children}

      {activeIndex !== null && images[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} image viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-canvas/95 backdrop-blur-md"
          onClick={close}
        >
          <div
            className="flex items-center justify-between px-4 sm:px-8 py-4 border-b border-border-hairline font-mono text-xs uppercase tracking-wider"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-3 text-text-secondary">
              <span className="text-accent font-medium">
                FIG. {padIndex(activeIndex)}
              </span>
              <span className="text-text-muted">/</span>
              <span className="text-text-muted">
                {padIndex(images.length - 1)}
              </span>
              <span className="hidden sm:inline text-text-muted">·</span>
              <span className="hidden sm:inline text-text-primary truncate max-w-md">
                {projectTitle}
              </span>
            </div>

            <div className="flex items-center gap-2">
              {images.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={prev}
                    className="px-3 py-1.5 border border-border-hairline hover:border-accent hover:text-accent rounded-xs transition-colors cursor-pointer"
                    aria-label="Previous image"
                  >
                    ← Prev
                  </button>
                  <button
                    type="button"
                    onClick={next}
                    className="px-3 py-1.5 border border-border-hairline hover:border-accent hover:text-accent rounded-xs transition-colors cursor-pointer"
                    aria-label="Next image"
                  >
                    Next →
                  </button>
                </>
              )}
              <button
                type="button"
                onClick={close}
                className="px-3 py-1.5 border border-border-hairline hover:border-accent hover:text-accent rounded-xs transition-colors cursor-pointer"
                aria-label="Close image viewer"
              >
                Close [ESC]
              </button>
            </div>
          </div>

          <div
            className="relative flex-1 m-4 sm:m-8"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={images[activeIndex].src}
              alt={images[activeIndex].alt}
              fill
              sizes="100vw"
              className="object-contain"
              priority
            />
          </div>

          <div
            className="px-4 sm:px-8 py-3 border-t border-border-hairline font-mono text-xs text-text-muted text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {images[activeIndex].alt}
          </div>
        </div>
      )}
    </LightboxContext.Provider>
  );
}

export function HeroPlate() {
  const ctx = useContext(LightboxContext);
  if (!ctx || ctx.images.length === 0) {
    return (
      <div className="corner-ticks border border-border-hairline bg-surface/80 rounded-xs aspect-[16/10] flex flex-col items-center justify-center p-8 text-center">
        <span className="font-mono text-xs uppercase tracking-widest text-text-muted">
          No Interface Preview Available
        </span>
      </div>
    );
  }

  const heroImage = ctx.images[0];
  const total = String(ctx.images.length).padStart(2, "0");

  return (
    <div className="corner-ticks border border-border-hairline bg-surface rounded-xs overflow-hidden shadow-[0_20px_50px_-20px_rgba(0,0,0,0.12)]">
      {/* Studio Window Bar */}
      <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-border-hairline bg-surface-subtle/70 font-mono text-[11px] uppercase tracking-wider text-text-muted">
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
          <span className="text-text-primary font-medium shrink-0">
            FIG. 01
          </span>
          {ctx.liveHost && (
            <>
              <span className="text-border-strong">/</span>
              <span className="truncate lowercase text-text-secondary">
                {ctx.liveHost}
              </span>
            </>
          )}
        </div>
        <button
          type="button"
          onClick={() => ctx.openAt(0)}
          className="shrink-0 hover:text-accent transition-colors cursor-pointer"
        >
          Fullscreen ↗
        </button>
      </div>

      {/* Edge-to-Edge Screenshot (no sidebars) */}
      <button
        type="button"
        onClick={() => ctx.openAt(0)}
        className="group relative block w-full aspect-[16/10] bg-surface-subtle overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-accent"
        aria-label={`Inspect ${heroImage.alt || ctx.projectTitle} fullscreen`}
      >
        <Image
          src={heroImage.src}
          alt={heroImage.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 760px"
          className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
          priority
        />
      </button>

      {/* Footer Strip */}
      <div className="px-4 py-2.5 border-t border-border-hairline flex items-center justify-between gap-3 font-mono text-[11px] text-text-muted bg-surface">
        <span className="truncate">{heroImage.alt}</span>
        <div className="flex items-center gap-3 shrink-0">
          {ctx.placeholder && (
            <span className="text-accent uppercase tracking-wider">
              [Placeholder]
            </span>
          )}
          <span>01 / {total}</span>
        </div>
      </div>
    </div>
  );
}

export function SecondaryPlates() {
  const ctx = useContext(LightboxContext);
  if (!ctx || ctx.images.length <= 1) return null;

  const secondaryImages = ctx.images.slice(1);
  const padIndex = (idx: number) => String(idx + 1).padStart(2, "0");

  return (
    <div className="mt-14">
      <div className="flex items-center justify-between pb-3 border-b border-border-hairline mb-6 font-mono text-xs uppercase tracking-wider">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-accent" />
          <span className="text-text-primary font-medium">
            Interface Gallery
          </span>
        </div>
        <span className="text-text-muted">
          {secondaryImages.length}{" "}
          {secondaryImages.length === 1 ? "Additional View" : "Additional Views"}
        </span>
      </div>

      <div
        className={`grid grid-cols-1 ${
          secondaryImages.length > 1 ? "md:grid-cols-2" : ""
        } gap-6`}
      >
        {secondaryImages.map((image, idx) => {
          const globalIdx = idx + 1;
          return (
            <div
              key={globalIdx}
              className="corner-ticks group border border-border-hairline bg-surface rounded-xs overflow-hidden flex flex-col hover-glow"
            >
              <div className="flex items-center justify-between px-4 py-2 border-b border-border-hairline bg-surface-subtle/60 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                <span className="text-text-secondary font-medium">
                  FIG. {padIndex(globalIdx)}
                </span>
                <button
                  type="button"
                  onClick={() => ctx.openAt(globalIdx)}
                  className="hover:text-accent transition-colors cursor-pointer"
                >
                  Expand ↗
                </button>
              </div>

              <button
                type="button"
                onClick={() => ctx.openAt(globalIdx)}
                className="relative aspect-[16/10] w-full bg-surface-subtle overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-accent"
                aria-label={`Inspect ${image.alt || ctx.projectTitle} fullscreen`}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 680px"
                  className="object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                />
              </button>

              <div className="px-4 py-2.5 border-t border-border-hairline font-mono text-[11px] text-text-muted truncate bg-surface">
                {image.alt}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
