"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";

type ProjectGalleryProps = { images: string[]; title: string };

export function ProjectGallery({ images, title }: ProjectGalleryProps) {
  const t = useTranslations("gallery");
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const start = useRef(0);

  function go(delta: number) {
    setIndex((i) => (i + delta + images.length) % images.length);
  }

  const controls = images.length > 1 && (
    <>
      <button type="button" className="scene-btn prev" aria-label={t("previous")} onClick={() => go(-1)}>
        <ChevronLeft size={20} />
      </button>
      <button type="button" className="scene-btn next" aria-label={t("next")} onClick={() => go(1)}>
        <ChevronRight size={20} />
      </button>
    </>
  );

  return (
    <div
      className="gallery"
      onKeyDown={(event) => {
        if (event.key === "ArrowLeft") go(-1);
        if (event.key === "ArrowRight") go(1);
      }}
      onTouchStart={(event) => { start.current = event.touches[0].clientX; }}
      onTouchEnd={(event) => {
        const distance = start.current - event.changedTouches[0].clientX;
        if (Math.abs(distance) > 60) go(Math.sign(distance));
      }}
    >
      <div className="slide">
        <button type="button" aria-haspopup="dialog" className="zoom"
          aria-label={t("openImage", { title })}
          onClick={() => {
            setOpen(true);
            dialog.current?.showModal();
          }}>
          <Image
            src={images[index]} fill alt={t("imageAlt", { title, index: index + 1 })}
            sizes="(max-width: 900px) 92vw, 55vw" loading="eager" fetchPriority="high"
          />
          <Maximize2 size={18} />
        </button>
        {controls}
      </div>
      {images.length > 1 && (
        <div className="thumbnails">
          {images.map((src, i) => (
            <button type="button" key={src} onClick={() => setIndex(i)}
              aria-label={t("slide", { index: i + 1 })} aria-current={index === i ? "true" : undefined}>
              <Image src={src} fill alt="" sizes="100px" />
            </button>
          ))}
        </div>
      )}
      <dialog ref={dialog} aria-label={t("dialog")} className="lightbox"
        onClose={() => setOpen(false)}
        onClick={(event) => {
          if (event.currentTarget === event.target) dialog.current?.close();
        }}>
        <button type="button" className="scene-btn close" aria-label={t("close")} onClick={() => dialog.current?.close()}>
          <X size={20} />
        </button>
        {open && (
          <div className="expanded">
            <Image src={images[index]} alt={t("imageAlt", { title, index: index + 1 })} fill sizes="100vw" />
          </div>
        )}
        {controls}
      </dialog>
    </div>
  );
}
