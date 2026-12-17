"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import type { ProjectImage } from "@/content/profile";

interface ProjectGalleryProps {
  images: ProjectImage[];
  projectTitle: string;
  placeholder?: boolean;
  children?: React.ReactNode;
}

export function ProjectGallery({
  images,
  projectTitle,
  placeholder,
  children,
}: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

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

  if (!images || images.length === 0) {
    return <>{children}</>;
  }

  const heroImage = images[0];
  const secondaryImages = images.slice(1);
  const padIndex = (idx: number) => String(idx + 1).padStart(2, "0");

  return (
    <>
      {/* Primary Hero Plate */}
      <div className="corner-ticks border border-border-hairline glass-card rounded-xs overflow-hidden">
        <div className="flex items-center justify-between gap-4 px-4 py-2.5 border-b border-border-hairline bg-surface-subtle/60 font-mono text-[11px] uppercase tracking-wider text-text-muted">
          <div className="flex items-center gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            <span className="text-text-primary font-medium">
              FIG. 01 — Primary Interface
            </span>
          </div>
          <button
            type="button"
            onClick={() => setActiveIndex(0)}
            className="hover:text-accent transition-colors cursor-pointer"
          >
            Inspect Fullscreen ↗
          </button>
        </div>

        <button
          type="button"
          onClick={() => setActiveIndex(0)}
          className="group relative block w-full aspect-[16/10] bg-surface-subtle overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-accent"
          aria-label={`Inspect ${heroImage.alt || projectTitle} fullscreen`}
        >
          <Image
            src={heroImage.src}
            alt={heroImage.alt}
            fill
            sizes="(max-width: 1024px) 100vw, 1152px"
            className="object-contain p-2 sm:p-4 transition-transform duration-500 ease-out group-hover:scale-[1.015]"
            priority
          />
        </button>

        <div className="px-4 py-2.5 border-t border-border-hairline flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-[11px] text-text-muted">
          <span className="truncate">{heroImage.alt}</span>
          <div className="flex items-center gap-3 shrink-0">
            {placeholder && (
              <span className="text-accent uppercase tracking-wider">
                [Placeholder Preview]
              </span>
            )}
            <span>
              01 / {padIndex(images.length - 1)}
            </span>
          </div>
        </div>
      </div>

      {/* Interleaved Case Study Dossier */}
      {children}

      {/* Secondary Plates Grid */}
      {secondaryImages.length > 0 && (
        <div className="mt-10">
          <div className="flex items-center justify-between pb-3 border-b border-border-hairline mb-6 font-mono text-xs uppercase tracking-wider">
            <span className="text-text-primary font-medium">
              Additional Interface Plates
            </span>
            <span className="text-text-muted">
              {secondaryImages.length}{" "}
              {secondaryImages.length === 1 ? "Plate" : "Plates"}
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
                  className="corner-ticks group border border-border-hairline glass-card rounded-xs overflow-hidden flex flex-col"
                >
                  <div className="flex items-center justify-between px-3.5 py-2 border-b border-border-hairline bg-surface-subtle/50 font-mono text-[10px] uppercase tracking-wider text-text-muted">
                    <span className="text-text-secondary font-medium">
                      FIG. {padIndex(globalIdx)}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActiveIndex(globalIdx)}
                      className="hover:text-accent transition-colors cursor-pointer"
                    >
                      Expand ↗
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => setActiveIndex(globalIdx)}
                    className="relative aspect-[16/10] w-full bg-surface-subtle overflow-hidden cursor-zoom-in focus-visible:outline-2 focus-visible:outline-accent"
                    aria-label={`Inspect ${image.alt || projectTitle} fullscreen`}
                  >
                    <Image
                      src={image.src}
                      alt={image.alt}
                      fill
                      sizes="(max-width: 768px) 100vw, 560px"
                      className="object-contain p-2 sm:p-3 transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                    />
                  </button>

                  <div className="px-3.5 py-2 border-t border-border-hairline font-mono text-[11px] text-text-muted truncate">
                    {image.alt}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Fullscreen Lightbox Modal */}
      {activeIndex !== null && images[activeIndex] && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectTitle} image viewer`}
          className="fixed inset-0 z-50 flex flex-col bg-canvas/95 backdrop-blur-md"
          onClick={close}
        >
          {/* Lightbox Top Bar */}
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

          {/* Lightbox Image Stage */}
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

          {/* Lightbox Caption */}
          <div
            className="px-4 sm:px-8 py-3 border-t border-border-hairline font-mono text-xs text-text-muted text-center"
            onClick={(e) => e.stopPropagation()}
          >
            {images[activeIndex].alt}
          </div>
        </div>
      )}
    </>
  );
}
