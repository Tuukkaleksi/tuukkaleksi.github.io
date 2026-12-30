"use client";

import { ArrowUp } from "lucide-react";
import { useTranslations } from "next-intl";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { useEffect, useState } from "react";

export function BackToTop() {
  const t = useTranslations("nav");
  const reducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: reducedMotion ? "instant" : "smooth" })}
      className="back-top icon-btn"
      aria-label={t("backToTop")}
    >
      <ArrowUp className="h-5 w-5" />
    </button>
  );
}
