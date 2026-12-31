"use client";

import Image from "next/image";
import { ChevronLeft, ChevronRight, Pause, Play, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useScene } from "@/components/scene/useScene";
import type { ProjectImage } from "@/types";
import type { GameCopy } from "./GameHeader";
import { Crest, Title } from "./Insignia";

const load = () => import("@/lib/eternal/atmosphere");

export function Opening({ shots, portrait, copy }: { shots: ProjectImage[]; portrait: ProjectImage; copy: GameCopy }) {
  const t = useTranslations("gallery");
  const [shot, setShot] = useState(0);
  const [paused, setPaused] = useState(false);
  const [showing, setShowing] = useState(false);
  const [failed, setFailed] = useState(false);
  const film = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const reduced = useReducedMotion();
  const { ref } = useScene(load, !paused && !showing, !reduced);

  function play() {
    const video = player.current;
    if (!video) return;
    film.current?.showModal();
    setShowing(true);
    setFailed(false);
    video.src = "/eternal-cry/showcase.mp4";
    void video.play().catch(() => { /* Native controls allow manual playback. */ });
  }

  return (
    <section className="ec-opening" id="overview" data-shot={shot} data-paused={paused || showing}>
      <div className="ec-stage">
        <picture key={shot}>
          {shot === 0 && <source media="(max-width: 700px)" srcSet={portrait.src} />}
          <Image unoptimized fill src={shots[shot].src} alt={shots[shot].alt ?? ""} loading="eager" fetchPriority="high" />
        </picture>
        {shot === 0 && <div className="ec-firelight" />}
      </div>
      <canvas className="ec-air" ref={ref} aria-hidden="true" data-rain={shot === shots.length - 1} />
      <div className="ec-lockup">
        <Crest />
        <Title />
        <p>{copy.tagline}</p>
        <div className="ec-actions">
          <button type="button" onClick={play} className="ec-cta ec-gold" aria-haspopup="dialog">
            <Play size={15} strokeWidth={1.6} fill="currentColor" />{copy.watch}
          </button>
          <a className="ec-cta" href="#world">{copy.explore}</a>
        </div>
      </div>
      <div className="ec-bottom">
        <span className="ec-platform">
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="currentColor">
            <path d="M0 2.2 6.6 1.3V7.5H0ZM7.6 1.2 16 0V7.5H7.6ZM0 8.5H6.6V14.7L0 13.8ZM7.6 8.5H16V16L7.6 14.8Z" />
          </svg>
          PC <i /> <span>{copy.status}</span>
        </span>
        <a className="ec-scroll" href="#world">{copy.scroll}<span /></a>
        <div className="ec-controls">
          {!reduced && (
            <button type="button" onClick={() => setPaused(!paused)} aria-label={paused ? copy.resume : copy.pause}
              title={paused ? copy.resume : copy.pause}>
              {paused ? <Play size={14} /> : <Pause size={14} />}
            </button>
          )}
          <button type="button" aria-label={t("previous")} onClick={() => setShot((shot + shots.length - 1) % shots.length)}>
            <ChevronLeft size={18} />
          </button>
          <span aria-live="polite"><b>0{shot + 1}</b><i />0{shots.length}<span className="sr-only">{shots[shot].title}</span></span>
          <button type="button" aria-label={t("next")} onClick={() => setShot((shot + 1) % shots.length)}>
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
      <dialog className="ec-cinema" ref={film} aria-label={copy.film}
        onClick={event => { if (event.currentTarget === event.target) film.current?.close(); }}
        onClose={() => {
          setShowing(false);
          const video = player.current;
          if (!video) return;
          video.pause();
          video.removeAttribute("src");
          video.load();
        }}>
        <button type="button" aria-label={t("close")} onClick={() => film.current?.close()}><X /></button>
        <video ref={player} controls playsInline preload="none" aria-label={copy.film} aria-describedby="film-description"
          onError={() => { if (film.current?.open) setFailed(true); }}
        />
        <p className="sr-only" id="film-description">{copy.filmDescription}</p>
        {failed && <p role="alert">{copy.filmError} <a href="/eternal-cry/showcase.mp4">{copy.filmAlt}</a></p>}
      </dialog>
    </section>
  );
}
