"use client";

import { useEffect, useRef, useState } from "react";

type Scene = {
  resize: (width: number, height: number) => void;
  draw: (seconds: number) => void;
  dispose: () => void;
  rotate?: (angle: number) => void;
};

type Loader = () => Promise<{
  createScene: (canvas: HTMLCanvasElement, context: WebGL2RenderingContext) => Scene;
}>;

// Keep GPU resources through short pauses, but never render a hidden scene.
export function useScene(load: Loader, playing: boolean, enabled = true) {
  const ref = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const time = useRef(0);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !enabled) return;
    let cancelled = false;
    let loading = false;
    let inView = false;
    let lostContext = false;
    let resize: ResizeObserver | undefined;
    let idle: number | undefined;

    async function init(target: HTMLCanvasElement) {
      if (!inView || document.hidden || cancelled || loading) return;
      loading = true;
      try {
        const gl = target.getContext("webgl2", {
          alpha: true, antialias: false, powerPreference: "low-power",
        });
        if (!gl) return;
        const { createScene } = await load();
        if (cancelled) return;
        const instance = createScene(target, gl);
        scene.current = instance;
        resize = new ResizeObserver(([entry]) => {
          const { width, height } = entry.contentRect;
          if (!width || !height || cancelled || lostContext) return;
          instance.resize(width, height);
          instance.draw(time.current);
          setReady(true);
        });
        resize.observe(target);
      } catch {
        // The illustration remains visible when WebGL or the module is unavailable.
        setReady(false);
      }
    }

    function sync() {
      const active = inView && !document.hidden;
      setVisible(active);
      if (active && !loading && canvas) {
        if (window.requestIdleCallback) {
          idle = window.requestIdleCallback(() => void init(canvas), { timeout: 800 });
        } else void init(canvas);
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      sync();
    });
    observer.observe(canvas);
    document.addEventListener("visibilitychange", sync);
    const lost = () => {
      lostContext = true;
      setReady(false);
    };
    const restored = () => {
      lostContext = false;
      // Wait until Three has rebuilt its renderer state, including on paused scenes.
      resize?.unobserve(canvas);
      resize?.observe(canvas);
    };
    canvas.addEventListener("webglcontextlost", lost);
    canvas.addEventListener("webglcontextrestored", restored);
    return () => {
      cancelled = true;
      if (idle !== undefined) window.cancelIdleCallback(idle);
      document.removeEventListener("visibilitychange", sync);
      canvas.removeEventListener("webglcontextlost", lost);
      canvas.removeEventListener("webglcontextrestored", restored);
      observer.disconnect();
      resize?.disconnect();
      scene.current?.dispose();
      scene.current = null;
      setReady(false);
    };
  }, [enabled, load]);

  useEffect(() => {
    if (!enabled || !ready || !visible || !playing) return;
    let last = performance.now();
    let frame = 0;
    const draw = (now: number) => {
      if (now - last >= 1000 / 30 - 1) {
        time.current += Math.min(0.1, (now - last) / 1000);
        last = now;
        scene.current?.draw(time.current);
      }
      frame = requestAnimationFrame(draw);
    };
    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [ready, visible, playing, enabled]);

  function rotate(angle: number) {
    scene.current?.rotate?.(angle);
    if (!playing) scene.current?.draw(time.current);
  }
  return { ref, ready: enabled && ready, rotate };
}
