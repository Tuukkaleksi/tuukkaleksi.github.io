"use client";

import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play, RotateCcw } from "lucide-react";
import { useRef, useState } from "react";
import { useScene } from "./useScene";
import { useReducedMotion } from "@/hooks/useReducedMotion";

const models = {
  mournblade: () => import("@/lib/eternal/mournblade"),
  drifter: () => import("@/lib/neon/drifter"),
};

type Props = {
  model: keyof typeof models;
  fallback: string;
  alt: string;
  labels: { drag: string; left: string; right: string; reset: string; pause: string; resume: string };
};

export function ModelViewer({ model, fallback, alt, labels }: Props) {
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  const { ref, ready, rotate } = useScene(models[model], !reduce && !paused);
  const x = useRef(0);
  const rotation = useRef(0);
  const prefix = model === "drifter" ? "nd" : "ec";

  function turn(delta: number) {
    rotation.current += delta;
    rotate(delta);
  }

  return (
    <div className={`${prefix}-model`} data-ready={ready}
      onKeyDown={e => {
        if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
          e.preventDefault();
          turn((e.key === "ArrowRight" ? 1 : -1) * Math.PI / 10);
        }
      }}>
      {!ready && <Image src={fallback} fill unoptimized alt={alt} />}
      <canvas
        ref={ref} role="img" aria-label={alt} aria-hidden={!ready}
        onPointerDown={(e) => {
          if (!ready || !e.isPrimary) return;
          x.current = e.clientX;
          e.currentTarget.setPointerCapture(e.pointerId);
        }}
        onPointerMove={(e) => {
          if (!e.currentTarget.hasPointerCapture(e.pointerId)) return;
          turn((e.clientX - x.current)*.016);
          x.current = e.clientX;
        }}
      />
      {ready && <div className={`${prefix}-drag`}>
        <button type="button" aria-label={labels.left} onClick={() => turn(-Math.PI/5)}><ArrowLeft size={17} /></button>
        {labels.drag}
        <button type="button" aria-label={labels.right} onClick={() => turn(Math.PI/5)}><ArrowRight size={17} /></button>
        <button type="button" aria-label={labels.reset} onClick={() => turn(-rotation.current)}><RotateCcw size={15} /></button>
        {!reduce && <button type="button" aria-label={paused ? labels.resume : labels.pause} onClick={() => setPaused(!paused)}>
          {paused ? <Play size={15}/> : <Pause size={15}/>}
        </button>}
      </div>}
    </div>
  );
}
