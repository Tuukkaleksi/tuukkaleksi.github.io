"use client";

import { useState } from "react";
import Image from "next/image";
import { Globe2, Landmark, RotateCcw, Stamp } from "lucide-react";
import type { ProjectImage } from "@/types";

type Copy = typeof import("../../../messages/en.json").pending;

export function Inspection({ copy, photo }: { copy: Copy; photo: string }) {
  const [stamp, setStamp] = useState<0 | 1 | null>(null);
  return (
    <div className="np-desk">
      <div className="np-window">
        <div className="np-portrait" aria-hidden="true">
          <Image unoptimized fill src={photo} alt=""/>
        </div>
        <p>{copy.quote}</p>
      </div>
      <div className="np-table">
        <div className="np-bulletin"><b>{copy.board}</b>{copy.rule}</div>
        <div className="np-papers">
          <div className="np-passport">
            <h3><Globe2 size={18}/>{copy.passport}</h3>
            <dl>
              <dt>{copy.name}</dt><dd>Isaac Fenn</dd>
              <dt>{copy.country}</dt><dd>Norvik</dd>
              <dt>{copy.expires}</dt><dd>1985</dd>
            </dl>
          </div>
          <div className="np-permit">
            <h3><Landmark size={18}/>{copy.permit}</h3>
            <dl>
              <dt>{copy.name}</dt><dd>Isaac Dax</dd>
              <dt>{copy.purpose}</dt><dd>{copy.family}</dd>
              <dt>{copy.expires}</dt><dd>1985</dd>
            </dl>
            {stamp !== null && <span className="np-ink" data-result={stamp} aria-hidden="true">
              {stamp === 0 ? copy.accepted : copy.rejected}
            </span>}
          </div>
        </div>
      </div>
      <div className="np-answer">
        <p role="status">{stamp !== null && copy.outcomes[stamp]}</p>
        <div>
          <button type="button" className="np-button" disabled={stamp === 0} onClick={() => setStamp(0)}>
            <Stamp size={18}/>{copy.accept}
          </button>
          <button type="button" className="np-button" disabled={stamp === 1} onClick={() => setStamp(1)}>
            <Stamp size={18}/>{copy.reject}
          </button>
          <button type="button" aria-label={copy.retry} title={copy.retry} disabled={stamp === null} onClick={() => setStamp(null)}>
            <RotateCcw size={19}/>
          </button>
        </div>
      </div>
    </div>
  );
}

export function NightLog({ scenes, stills, label }: {
  scenes: Copy["scenes"]; stills: ProjectImage[]; label: string;
}) {
  const [index, setIndex] = useState(0);
  return (
    <div className="np-log">
      <div className="np-scene">
        <Image key={index} unoptimized src={stills[index].src} alt={stills[index].alt ?? ""} fill/>
      </div>
      <div className="np-log-body">
        <div role="group" aria-label={label} className="np-nights">
          {scenes.map(({ label }, i) => <button type="button" key={label} aria-pressed={i === index}
            onClick={() => setIndex(i)}>{label}</button>)}
        </div>
        <div aria-live="polite" aria-atomic="true">
          <h3>{scenes[index].title}</h3>
          <p>{scenes[index].text}</p>
        </div>
      </div>
    </div>
  );
}
