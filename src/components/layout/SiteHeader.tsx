"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";
import { gameSlugs } from "@/content/game-slugs";
import { LocaleSwitcher } from "@/components/preferences/LocaleSwitcher";
import { ThemeToggle } from "@/components/preferences/ThemeToggle";
import { Link, usePathname } from "@/i18n/navigation";
import { Brand } from "./Brand";
import { SiteSearch, type SearchItem } from "./SiteSearch";

const sections = ["hero", "portfolio", "market", "about", "notes"] as const;
const anchors = ["hero", "portfolio", "services", "about", "resume", "notes", "contact"];

export function SiteHeader({ items }: { items: SearchItem[] }) {
  const pathname = usePathname();
  if (gameSlugs.some(slug => pathname === `/portfolio/${slug}`)) return null;
  return <PortfolioHeader items={items} pathname={pathname} />;
}

function PortfolioHeader({ items, pathname }: { items: SearchItem[]; pathname: string }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [section, setSection] = useState("hero");
  const menuButton = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  const home = pathname === "/";
  const current = home ? section : pathname.split("/")[1];

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      setSolid(window.scrollY > 24);
      if (!home) return;
      const active = anchors.findLast((id) => {
        const node = document.getElementById(id);
        return node && node.getBoundingClientRect().top <= window.innerHeight * 0.33;
      });
      setSection(active === "services" ? "market" : active === "resume" ? "about" : active ?? "hero");
    };
    const sync = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    sync();
    window.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    return () => {
      window.removeEventListener("scroll", sync);
      window.removeEventListener("resize", sync);
      cancelAnimationFrame(frame);
    };
  }, [home]);

  useEffect(() => {
    if (!open) return;
    function close(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        menuButton.current?.focus();
      }
    }
    function dismiss(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    window.addEventListener("keydown", close);
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    return () => {
      window.removeEventListener("keydown", close);
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
    };
  }, [open]);

  const contactHref = pathname === "/market" ? "/market#contact" : "/#contact";
  return (
    <header
      ref={header}
      className={`masthead ${!solid && home && !open ? "over-art" : "solid"}`}
      onClick={(event) => {
        if ((event.target as Element).closest("a")) setOpen(false);
      }}
    >
      <a className="skip" href="#content">{t("skip")}</a>
      <div className="mast-row wrap">
        <Brand />
        <nav id="navigation" aria-label={t("mainMenu")} className={`navigation ${open ? "is-open" : ""}`}>
          {sections.map((key) => (
            <Link
              key={key}
              href={key === "market" ? "/market" : `/#${key}`}
              aria-current={current === key ? "location" : undefined}
            >
              {t(key)}
            </Link>
          ))}
          <Link className="mobile-only" href="/#resume">{t("resume")}</Link>
          <Link className="mobile-only compact-contact" href={contactHref}>{t("contact")}</Link>
        </nav>
        <div className="head-tools">
          <LocaleSwitcher />
          <span className="tool-rule" />
          <SiteSearch items={items} />
          <ThemeToggle />
          <Link className="header-contact" href={contactHref}>
            {t("contact")} <ArrowUpRight size={16} aria-hidden />
          </Link>
          <button
            className="icon-btn mobile-only"
            ref={menuButton}
            aria-expanded={open}
            aria-controls="navigation"
            aria-label={t(open ? "closeMenu" : "openMenu")}
            onClick={() => {
              if (!open) requestAnimationFrame(() => header.current?.querySelector<HTMLAnchorElement>("nav a")?.focus());
              setOpen(!open);
            }}
          >
            {open ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>
    </header>
  );
}
