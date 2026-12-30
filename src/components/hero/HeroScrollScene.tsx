"use client";

import { useGSAP } from "@gsap/react";
import type { RefObject } from "react";
import { HeroParticles } from "./HeroParticles";
import { ensureGsapRegistered, gsap } from "@/lib/gsap/register";
import { heroScrollProgress } from "@/lib/hero/scrollProgress";
import { useReducedMotion } from "@/hooks/useReducedMotion";

type HeroScrollSceneProps = {
  triggerRef: RefObject<HTMLElement | null>;
  active: boolean;
};

export function HeroScrollScene({ triggerRef, active }: HeroScrollSceneProps) {
  const reducedMotion = useReducedMotion();

  useGSAP(
    () => {
      const trigger = triggerRef.current;
      if (!trigger || reducedMotion) return;

      ensureGsapRegistered();

      const scene = trigger.querySelector<HTMLElement>("[data-hero-scene]");
      if (!scene) return;

      gsap.fromTo(
        scene,
        { opacity: 0.55, scale: 1.15, rotateZ: -2 },
        {
          opacity: 0.2,
          scale: 1.35,
          rotateZ: 4,
          ease: "none",
          scrollTrigger: {
            trigger,
            start: "top top",
            end: "bottom top",
            scrub: 1,
            onUpdate: (self) => {
              heroScrollProgress.current = self.progress;
            },
          },
        },
      );
    },
    { dependencies: [reducedMotion, triggerRef], revertOnUpdate: true },
  );

  return (
    <div data-hero-scene className="pointer-events-none absolute inset-0 z-[1] opacity-45" aria-hidden>
      {!reducedMotion ? <HeroParticles active={active} /> : null}
    </div>
  );
}
