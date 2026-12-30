"use client";

import { motion, useTransform } from "motion/react";
import { useMousePosition } from "@/hooks/useMousePosition";

export function MouseAmbientLayer() {
  const mouse = useMousePosition();
  const x = useTransform(mouse.x, (v) => `${v * 100}vw`);
  const y = useTransform(mouse.y, (v) => `${v * 100}vh`);
  const orbX = useTransform(mouse.x, (v) => (v - 0.5) * 40);
  const orbY = useTransform(mouse.y, (v) => (v - 0.5) * 32);

  return (
    <div className="mouse-ambient-layer pointer-events-none fixed inset-0 z-[1] overflow-hidden" aria-hidden>
      <motion.div className="mouse-spotlight" style={{ x, y }} />
      <motion.div className="mouse-orb mouse-orb-1" style={{ x: orbX, y: orbY }} />
    </div>
  );
}
