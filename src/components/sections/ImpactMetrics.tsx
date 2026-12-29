"use client";

import { useEffect, useRef, useState } from "react";
import { profileData } from "@/content/profile";
import { Container } from "@/components/primitives";
import { FadeIn } from "@/components/motion/FadeIn";
import { motion, useInView, useReducedMotion } from "motion/react";

function AnimatedMetricValue({ value }: { value: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });
  const shouldReduceMotion = useReducedMotion();

  const match = value.match(/^([^0-9]*)([0-9][0-9,]*(?:\.[0-9]+)?)(.*)$/);
  const [displayValue, setDisplayValue] = useState(value);

  useEffect(() => {
    if (!isInView || shouldReduceMotion || !match) {
      return;
    }

    const prefix = match[1];
    const numStr = match[2];
    const suffix = match[3];
    const hasComma = numStr.includes(",");
    const target = Number(numStr.replace(/,/g, ""));

    if (!Number.isFinite(target)) return;

    const durationMs = 750;
    const startTime = performance.now();
    let frameId = 0;

    const step = (now: number) => {
      const progress = Math.min((now - startTime) / durationMs, 1);
      // Cubic ease-out for crisp landing
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.round(target * eased);
      const formatted = hasComma ? current.toLocaleString("en-US") : String(current);
      setDisplayValue(`${prefix}${formatted}${suffix}`);

      if (progress < 1) {
        frameId = requestAnimationFrame(step);
      } else {
        setDisplayValue(value);
      }
    };

    frameId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frameId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isInView, shouldReduceMotion, value]);

  return (
    <div
      ref={ref}
      className="font-serif text-3xl sm:text-4xl text-text-primary tracking-tight font-normal leading-none tabular-nums"
    >
      {displayValue}
    </div>
  );
}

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
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-border-hairline">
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
                    <AnimatedMetricValue value={metric.value} />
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
