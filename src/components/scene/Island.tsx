"use client";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";
import Image from "next/image";
import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScene } from "./useScene";

const load = () => import("@/lib/scene/island");
type Labels = { label: string; hint: string; left: string; right: string };

export function Island({ labels }: { labels: Labels }) {
  const t = useTranslations("hero");
  const reduced = useReducedMotion();
  const [override, setOverride] = useState<boolean>();
  const playing = override ?? !reduced;
  const { ref, ready, rotate } = useScene(load, playing);
  const x = useRef(0);
  return (
    <figure className="island" aria-label={labels.label}>
      <div className="model">
        {!ready && <Image src="/images/island.webp" unoptimized fill loading="eager" alt={labels.label} />}
        <canvas
          ref={ref}
          role="img"
          aria-label={labels.label}
          aria-hidden={!ready}
          onPointerDown={(event) => {
            if (!event.isPrimary || !ready) return;
            x.current = event.clientX;
            event.currentTarget.setPointerCapture(event.pointerId);
          }}
          onPointerMove={(event) => {
            if (!event.currentTarget.hasPointerCapture(event.pointerId)) return;
            rotate((event.clientX - x.current) * .012);
            x.current = event.clientX;
          }}
        />
      </div>
      {ready && (
        <figcaption>
          <button type="button" className="icon-btn" aria-label={labels.left} onClick={() => rotate(-.52)}><ChevronLeft size={18} /></button>
          {labels.hint}
          <button type="button" className="icon-btn" aria-label={labels.right} onClick={() => rotate(.52)}><ChevronRight size={18} /></button>
          <button type="button" className="icon-btn" aria-label={t(playing ? "pause" : "play")} onClick={() => setOverride(!playing)}>
            {playing ? <Pause size={13} fill="currentColor" /> : <Play size={13} fill="currentColor" />}
          </button>
        </figcaption>
      )}
    </figure>
  );
}
