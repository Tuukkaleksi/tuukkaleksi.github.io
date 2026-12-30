"use client";

import { useTranslations } from "next-intl";
import { motion, useSpring, useTransform } from "motion/react";
import { useEffect, useState } from "react";
import { useInView } from "@/hooks/useInView";
import { HeroKineticTitle } from "@/components/hero/HeroKineticTitle";
import { HeroScrollScene } from "@/components/hero/HeroScrollScene";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { useMousePosition } from "@/hooks/useMousePosition";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import { Link } from "@/i18n/navigation";
import { heroParallaxSpring } from "@/lib/motion";
import { socialLinks } from "@/content/social-links";

function HeroRole({ animate }: { animate: boolean }) {
  const tSite = useTranslations("site");
  const roles = tSite.raw("typedRoles") as string[];
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    if (!animate || roles.length < 2) return;
    const interval = setInterval(() => {
      setRoleIndex((i) => (i + 1) % roles.length);
    }, 3500);
    return () => clearInterval(interval);
  }, [animate, roles.length]);

  return (
    <p className="mt-6 text-lg text-white/85 sm:text-xl">
      <span className={`inline-block min-w-[10ch] font-medium text-sky-300 dark:text-sky-400 ${animate && roles.length > 1 ? "hero-role" : ""}`}>
        {roles[roleIndex]}
      </span>
    </p>
  );
}

export function Hero() {
  const t = useTranslations("hero");
  const tSite = useTranslations("site");
  const reducedMotion = useReducedMotion();
  const mouse = useMousePosition();
  const { ref: heroRef, isInView } = useInView<HTMLElement>({ threshold: 0, once: false });
  const animate = isInView && !reducedMotion;

  const springX = useSpring(mouse.x, heroParallaxSpring);
  const springY = useSpring(mouse.y, heroParallaxSpring);
  const parallaxX = useTransform(springX, (v) => (v - 0.5) * 56);
  const parallaxY = useTransform(springY, (v) => (v - 0.5) * 40);
  const glowX = useTransform(mouse.x, (v) => `${v * 100}vw`);
  const glowY = useTransform(mouse.y, (v) => `${v * 100}vh`);

  return (
    <section
      ref={heroRef}
      id="hero"
      className="hero-section relative flex min-h-[100svh] items-center justify-center overflow-hidden px-4 pt-16 text-white lg:pt-0"
    >
      <HeroScrollScene triggerRef={heroRef} active={animate} />
      <motion.div
        className="hero-gradient pointer-events-none absolute inset-0 z-[2]"
        aria-hidden
        style={animate ? { x: parallaxX, y: parallaxY } : undefined}
      />
      {animate ? (
        <motion.div
          className="hero-mouse-glow pointer-events-none absolute z-[2] lg:-ml-20 xl:-ml-24"
          style={{ x: glowX, y: glowY }}
          aria-hidden
        />
      ) : null}
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-32 bg-gradient-to-t from-background to-transparent"
        aria-hidden
      />
      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-white/70">
          {t("eyebrow")}
        </p>
        <HeroKineticTitle text={tSite("name")} />
        <HeroRole animate={animate} />
        <Link
          href="/portfolio/eternal-cry"
          className="group/announce mt-5 inline-flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-xs font-medium uppercase tracking-[0.15em] text-white/60 transition-colors hover:text-white/80 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white/50"
        >
          <span>
            <span className="text-sky-300/90">Eternal Cry</span>
            {t("announcement").replace(/^Eternal Cry/i, "")}
          </span>
          <span className="normal-case tracking-normal text-white/45 transition-colors group-hover/announce:text-sky-300/80">
            {t("announcementLink")} →
          </span>
        </Link>
        <SocialLinks
          links={socialLinks}
          className="mt-8 justify-center"
          iconClassName="border-white/20 bg-white/10 text-white hover:bg-primary hover:border-primary"
        />
        <MagneticButton
          href="#about"
          className="mt-12 inline-flex items-center gap-2 rounded-full border border-white/25 px-5 py-2.5 text-sm font-medium text-white/90 transition hover:border-white hover:bg-white/10"
        >
          {t("cta")}
          <span aria-hidden>↓</span>
        </MagneticButton>
      </div>
    </section>
  );
}
