"use client";

import { profileData } from "@/content/profile";
import { Container } from "@/components/primitives";
import { FadeIn } from "@/components/motion/FadeIn";
import { motion, useReducedMotion } from "motion/react";

export function ImpactMetrics() {
  const { metrics } = profileData;
  const shouldReduceMotion = useReducedMotion();

  if (!metrics || metrics.length === 0) return null;

  return (
    <section
      aria-label="Quantified Engineering Impact"
      className="border-b border-border-hairline bg-surface/55 backdrop-blur-xs relative overflow-hidden"
    >
      <Container>
        <FadeIn>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 sm:divide-x divide-border-hairline">
            {metrics.map((metric, idx) => (
              <motion.div
                key={metric.label}
                whileHover={
                  shouldReduceMotion
                    ? undefined
                    : {
                        backgroundColor: "var(--surface-subtle)",
                        transition: { duration: 0.15 },
                      }
                }
                className={`py-5 sm:py-6 px-4 sm:px-5 lg:px-6 flex flex-col justify-between transition-colors ${
                  idx === 0 ? "sm:pl-0" : ""
                } ${idx === metrics.length - 1 ? "sm:pr-0" : ""}`}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-2 mb-1">
                    <div className="font-serif text-3xl sm:text-4xl text-text-primary tracking-tight font-normal leading-none">
                      {metric.value}
                    </div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-accent font-semibold">
                      [{String(idx + 1).padStart(2, "0")}]
                    </span>
                  </div>

                  <div className="font-mono text-[11px] uppercase tracking-wider text-text-primary font-medium mt-2">
                    {metric.label}
                  </div>
                </div>

                <p className="text-xs text-text-secondary leading-relaxed mt-2">
                  {metric.description}
                </p>
              </motion.div>
            ))}
          </div>
        </FadeIn>
      </Container>
    </section>
  );
}
