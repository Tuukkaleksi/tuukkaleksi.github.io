"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProjectImage } from "@/types";
import type { GameCopy } from "./GameHeader";

export function World({ places, heading, shots }: { places: GameCopy["places"]; heading: string; shots: ProjectImage[] }) {
  const [active, setActive] = useState(0);
  const place = places[active];
  return (
    <section id="world" className="ec-world ec-reveal" aria-label={heading}>
      <div className="ec-world-art">
        <Image key={active} src={shots[active].src} alt={shots[active].alt ?? ""} unoptimized fill />
      </div>
      <div className="ec-inner">
        <div className="ec-chapter">
          <p className="ec-label">{heading}</p>
          <div aria-live="polite" className="ec-narration">
            <div key={active}>
              <h2>{place.name}</h2>
              <p>{place.description}</p>
            </div>
          </div>
          <div className="ec-places" role="group" aria-label={heading}>
            {places.map(({name}, i) => (
              <button type="button" title={name} key={name}
                onClick={() => setActive(i)} aria-pressed={i === active}>
                <span>{["I","II","III","IV"][i]}<span className="sr-only"> — {name}</span></span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
