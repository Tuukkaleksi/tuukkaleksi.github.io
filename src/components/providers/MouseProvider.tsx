"use client";

import { createContext, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useMotionValue, type MotionValue } from "motion/react";
import { useMediaQuery } from "@/hooks/useMediaQuery";

type MousePosition = {
  x: MotionValue<number>;
  y: MotionValue<number>;
};

const MouseContext = createContext<MousePosition | null>(null);

export function useMousePosition() {
  const pointer = useContext(MouseContext);
  if (!pointer) throw new Error("MouseProvider is missing");
  return pointer;
}

export function MouseProvider({ children }: { children: ReactNode }) {
  const enabled = useMediaQuery(
    "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
  );
  const x = useMotionValue(0.5);
  const y = useMotionValue(0.5);
  // Consumers subscribe to changes directly, without rendering React on mousemove.
  const position = useMemo(() => ({ x, y }), [x, y]);

  useEffect(() => {
    if (!enabled) return;
    const onMove = (event: MouseEvent) => {
      x.set(event.clientX / window.innerWidth);
      y.set(event.clientY / window.innerHeight);
    };
    window.addEventListener("mousemove", onMove, { passive: true });
    return () => window.removeEventListener("mousemove", onMove);
  }, [enabled, x, y]);

  return <MouseContext.Provider value={position}>{children}</MouseContext.Provider>;
}
