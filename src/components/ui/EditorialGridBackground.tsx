"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Subtle, high-craft Swiss architectural dot-and-crosshair background
 * with a soft cursor-following spotlight. Replaces the heavy 3D tile grid.
 */
export function EditorialGridBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Smooth cursor spotlight state
    const pointer = {
      x: width * 0.65,
      y: height * 0.3,
      targetX: width * 0.65,
      targetY: height * 0.3,
      active: false,
    };

    const isDarkTheme = () =>
      document.documentElement.classList.contains("dark") ||
      document.documentElement.getAttribute("data-theme") === "dark";

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = () => {
      const dark = isDarkTheme();

      // Smoothly interpolate pointer position
      if (!shouldReduceMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.08;
        pointer.y += (pointer.targetY - pointer.y) * 0.08;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle ambient top-right radial wash
      const ambientGrad = ctx.createRadialGradient(
        width * 0.78,
        height * 0.12,
        0,
        width * 0.78,
        height * 0.12,
        Math.max(width, height) * 0.65
      );
      if (dark) {
        ambientGrad.addColorStop(0, "rgba(232, 74, 39, 0.07)");
        ambientGrad.addColorStop(0.45, "rgba(232, 74, 39, 0.02)");
        ambientGrad.addColorStop(1, "rgba(13, 14, 17, 0)");
      } else {
        ambientGrad.addColorStop(0, "rgba(190, 53, 22, 0.055)");
        ambientGrad.addColorStop(0.45, "rgba(190, 53, 22, 0.015)");
        ambientGrad.addColorStop(1, "rgba(247, 246, 242, 0)");
      }
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Cursor-following soft spotlight
      if (!shouldReduceMotion) {
        const spotGrad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          340
        );
        if (dark) {
          spotGrad.addColorStop(0, "rgba(232, 74, 39, 0.065)");
          spotGrad.addColorStop(0.5, "rgba(255, 255, 255, 0.015)");
          spotGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else {
          spotGrad.addColorStop(0, "rgba(190, 53, 22, 0.045)");
          spotGrad.addColorStop(0.5, "rgba(18, 19, 22, 0.012)");
          spotGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        }
        ctx.fillStyle = spotGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 3. Precision architectural dot matrix + major crosshairs
      const spacing = 36;
      const majorEvery = 4; // Every 144px draw a subtle '+' crosshair
      const spotlightRadius = 260;

      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      for (let r = 0; r < rows; r++) {
        const y = r * spacing;
        const isMajorY = r % majorEvery === 0;

        for (let c = 0; c < cols; c++) {
          const x = c * spacing;
          const isMajorX = c % majorEvery === 0;
          const isMajor = isMajorX && isMajorY;

          const dx = x - pointer.x;
          const dy = y - pointer.y;
          const dist = Math.hypot(dx, dy);
          const proximity = shouldReduceMotion
            ? 0
            : Math.max(0, 1 - dist / spotlightRadius);

          if (isMajor) {
            const baseAlpha = dark ? 0.14 : 0.12;
            const alpha = baseAlpha + proximity * (dark ? 0.35 : 0.28);
            ctx.strokeStyle =
              proximity > 0.25
                ? dark
                  ? `rgba(232, 74, 39, ${alpha})`
                  : `rgba(190, 53, 22, ${alpha})`
                : dark
                  ? `rgba(142, 146, 158, ${alpha})`
                  : `rgba(85, 89, 100, ${alpha})`;
            ctx.lineWidth = 1;
            const arm = 3.5;
            ctx.beginPath();
            ctx.moveTo(x - arm, y);
            ctx.lineTo(x + arm, y);
            ctx.moveTo(x, y - arm);
            ctx.lineTo(x, y + arm);
            ctx.stroke();
          } else {
            const baseAlpha = dark ? 0.09 : 0.08;
            const alpha = baseAlpha + proximity * (dark ? 0.22 : 0.18);
            ctx.fillStyle = dark
              ? `rgba(142, 146, 158, ${alpha})`
              : `rgba(85, 89, 100, ${alpha})`;
            ctx.fillRect(x - 0.5, y - 0.5, 1.25, 1.25);
          }
        }
      }

      if (!shouldReduceMotion) {
        animationFrameId = window.requestAnimationFrame(draw);
      }
    };

    const handlePointerMove = (e: PointerEvent) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
      pointer.active = true;
    };

    resize();
    draw();

    window.addEventListener("resize", resize, { passive: true });
    if (!shouldReduceMotion) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
    }

    const observer = new MutationObserver(() => {
      if (shouldReduceMotion) {
        draw();
      }
    });
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme"],
    });

    return () => {
      window.cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      observer.disconnect();
    };
  }, [shouldReduceMotion]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none select-none"
    />
  );
}
