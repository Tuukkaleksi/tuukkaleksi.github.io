"use client";

import { useState } from "react";
import { Pause, Play } from "lucide-react";
import { useTranslations } from "next-intl";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScene } from "@/components/scene/useScene";

const load = () => import("@/lib/hero/particles");

export function HeroParticles() {
  const t = useTranslations("hero");
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const { ref, ready } = useScene(load, !paused, !reduced);
  const label = t(paused ? "play" : "pause");

  return (
    <>
      <div className="landscape effects" aria-hidden>
        <canvas ref={ref} />
      </div>
      {ready && (
        <div className="wrap vista-controls">
          <button type="button" className="scene-btn" aria-label={label} title={label} onClick={() => setPaused(!paused)}>
            {paused ? <Play size={14} fill="currentColor" /> : <Pause size={14} fill="currentColor" />}
          </button>
        </div>
      )}
    </>
  );
}
