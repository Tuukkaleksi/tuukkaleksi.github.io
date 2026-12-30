"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "@/components/providers/ThemeProvider";
import { useMousePosition } from "@/hooks/useMousePosition";
import type { createParticles } from "@/lib/hero/particles";

export function HeroParticles({ active }: { active: boolean }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const field = useRef<ReturnType<typeof createParticles> | null>(null);
  const mouse = useMousePosition();
  const { resolvedTheme } = useTheme();

  useEffect(() => () => {
    field.current?.dispose();
    field.current = null;
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!active || !canvas) return;

    let cancelled = false;
    let timer: ReturnType<typeof setInterval> | undefined;
    const observer = new ResizeObserver(([entry]) => {
      field.current?.resize(entry.contentRect.width, entry.contentRect.height);
    });

    async function start(target: HTMLCanvasElement) {
      if (!field.current) {
        const context = target.getContext("webgl2", { alpha: true, powerPreference: "low-power" });
        if (!context) return;
        // Only fetch Three.js when the hero is visible and WebGL2 is available.
        const { createParticles } = await import("@/lib/hero/particles");
        if (cancelled) return;
        field.current = createParticles(target, context);
      }

      const particles = field.current;
      const color = getComputedStyle(target).getPropertyValue("--primary").trim();
      particles.setColor(color || "#0563bb");
      observer.observe(target);
      timer = setInterval(() => {
        particles.draw(performance.now() / 1000, mouse.x.get() - 0.5, mouse.y.get() - 0.5);
      }, 1000 / 30);
    }

    const init = () => {
      // A failed GPU initialization or chunk download should leave the gradient intact.
      void start(canvas).catch(() => observer.disconnect());
    };
    const idle = window.requestIdleCallback?.(init, { timeout: 1000 });
    if (idle === undefined) init();

    return () => {
      cancelled = true;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      clearInterval(timer);
      observer.disconnect();
    };
  }, [active, mouse, resolvedTheme]);

  return <canvas ref={canvasRef} className="block h-full w-full" aria-hidden />;
}
