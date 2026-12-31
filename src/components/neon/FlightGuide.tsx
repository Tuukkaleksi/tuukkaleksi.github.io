"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectImage } from "@/types";

type Copy = typeof import("../../../messages/en.json").neon;

export function FlightGuide({ shots, steps, label }: {
  shots: ProjectImage[]; steps: Copy["steps"]; label: string;
}) {
  const [index, setIndex] = useState(0);
  const current = steps[index];
  return (
    <div className="nd-guide">
      <div className="nd-options" role="group" aria-label={label}>
        {steps.map((step, i) => (
          <button key={step.tab} type="button" aria-pressed={i === index}
            onClick={() => setIndex(i)}><span>0{i+1}</span> {step.tab}</button>
        ))}
      </div>
      <div className="nd-capture">
        <Image key={index} src={shots[index].src} alt={shots[index].alt ?? ""} unoptimized fill />
      </div>
      <div className="nd-guidance" aria-live="polite" aria-atomic="true">
        <div key={index}>
          <h3>{current.title}</h3>
          <p>{current.body}</p>
        </div>
      </div>
    </div>
  );
}
