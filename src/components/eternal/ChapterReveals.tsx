"use client";

import { useEffect } from "react";

export function ChapterReveals() {
  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      for (const {target, isIntersecting} of entries) {
        if (!isIntersecting) continue;
        target.classList.add("ec-enter");
        observer.unobserve(target);
      }
    }, { rootMargin: "0px 0px -6%" });
    document.querySelectorAll(".ec-reveal").forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return null;
}
