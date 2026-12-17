"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

/**
 * Interactive Swiss architectural square-grid and crosshair pattern background
 * inspired by Framer's Interactive Pattern & Scaling Square Grid components.
 * Renders a crisp hairline square grid with cursor-reactive '+' intersections
 * and subtle active-cell framing in Atelier Vermilion.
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

    const pointer = {
      x: width * 0.65,
      y: height * 0.3,
      targetX: width * 0.65,
      targetY: height * 0.3,
      active: false,
      intensity: 0,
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

      if (!shouldReduceMotion) {
        pointer.x += (pointer.targetX - pointer.x) * 0.1;
        pointer.y += (pointer.targetY - pointer.y) * 0.1;
        const targetIntensity = pointer.active ? 1 : 0.35;
        pointer.intensity += (targetIntensity - pointer.intensity) * 0.06;
      }

      ctx.clearRect(0, 0, width, height);

      // 1. Subtle ambient editorial wash (top-right)
      const ambientGrad = ctx.createRadialGradient(
        width * 0.8,
        height * 0.12,
        0,
        width * 0.8,
        height * 0.12,
        Math.max(width, height) * 0.6
      );
      if (dark) {
        ambientGrad.addColorStop(0, "rgba(232, 74, 39, 0.06)");
        ambientGrad.addColorStop(0.5, "rgba(232, 74, 39, 0.015)");
        ambientGrad.addColorStop(1, "rgba(13, 14, 17, 0)");
      } else {
        ambientGrad.addColorStop(0, "rgba(190, 53, 22, 0.045)");
        ambientGrad.addColorStop(0.5, "rgba(190, 53, 22, 0.01)");
        ambientGrad.addColorStop(1, "rgba(247, 246, 242, 0)");
      }
      ctx.fillStyle = ambientGrad;
      ctx.fillRect(0, 0, width, height);

      // 2. Architectural square grid lines
      const spacing = 48;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      ctx.lineWidth = 1;
      ctx.strokeStyle = dark
        ? "rgba(255, 255, 255, 0.042)"
        : "rgba(140, 137, 122, 0.11)";

      ctx.beginPath();
      for (let c = 0; c <= cols; c++) {
        const x = c * spacing + 0.5;
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let r = 0; r <= rows; r++) {
        const y = r * spacing + 0.5;
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // 3. Cursor-reactive active cell highlight & spotlight glow
      if (!shouldReduceMotion && pointer.active) {
        const cellCol = Math.floor(pointer.x / spacing);
        const cellRow = Math.floor(pointer.y / spacing);
        const cellX = cellCol * spacing;
        const cellY = cellRow * spacing;

        ctx.fillStyle = dark
          ? `rgba(232, 74, 39, ${0.045 * pointer.intensity})`
          : `rgba(190, 53, 22, ${0.032 * pointer.intensity})`;
        ctx.fillRect(cellX + 1, cellY + 1, spacing - 1, spacing - 1);

        ctx.strokeStyle = dark
          ? `rgba(232, 74, 39, ${0.22 * pointer.intensity})`
          : `rgba(190, 53, 22, ${0.18 * pointer.intensity})`;
        ctx.strokeRect(cellX + 0.5, cellY + 0.5, spacing, spacing);

        const spotGrad = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          260
        );
        if (dark) {
          spotGrad.addColorStop(0, "rgba(232, 74, 39, 0.055)");
          spotGrad.addColorStop(0.55, "rgba(255, 255, 255, 0.012)");
          spotGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        } else {
          spotGrad.addColorStop(0, "rgba(190, 53, 22, 0.04)");
          spotGrad.addColorStop(0.55, "rgba(18, 19, 22, 0.008)");
          spotGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        }
        ctx.fillStyle = spotGrad;
        ctx.fillRect(0, 0, width, height);
      }

      // 4. Interactive '+' crosshairs at grid intersections
      const spotlightRadius = 240;
      for (let r = 0; r <= rows; r++) {
        const y = r * spacing + 0.5;
        for (let c = 0; c <= cols; c++) {
          const x = c * spacing + 0.5;

          let proximity = 0;
          if (!shouldReduceMotion) {
            const dist = Math.hypot(x - pointer.x, y - pointer.y);
            const raw = Math.max(0, 1 - dist / spotlightRadius);
            // Smooth cubic falloff
            proximity = raw * raw * (3 - 2 * raw) * pointer.intensity;
          }

          const isMajor = r % 3 === 0 && c % 3 === 0;
          const baseAlpha = dark
            ? isMajor
              ? 0.16
              : 0.075
            : isMajor
              ? 0.18
              : 0.085;
          const alpha = baseAlpha + proximity * (dark ? 0.52 : 0.45);
          const arm = (isMajor ? 3.5 : 2.25) + proximity * 2.5;

          if (proximity > 0.18) {
            ctx.strokeStyle = dark
              ? `rgba(232, 74, 39, ${alpha})`
              : `rgba(190, 53, 22, ${alpha})`;
          } else {
            ctx.strokeStyle = dark
              ? `rgba(142, 146, 158, ${alpha})`
              : `rgba(85, 89, 100, ${alpha})`;
          }

          ctx.lineWidth = proximity > 0.4 ? 1.25 : 1;
          ctx.beginPath();
          ctx.moveTo(x - arm, y);
          ctx.lineTo(x + arm, y);
          ctx.moveTo(x, y - arm);
          ctx.lineTo(x, y + arm);
          ctx.stroke();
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

    const handlePointerLeave = () => {
      pointer.active = false;
    };

    resize();
    draw();

    window.addEventListener("resize", resize, { passive: true });
    if (!shouldReduceMotion) {
      window.addEventListener("pointermove", handlePointerMove, { passive: true });
      document.addEventListener("mouseleave", handlePointerLeave);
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
      document.removeEventListener("mouseleave", handlePointerLeave);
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
