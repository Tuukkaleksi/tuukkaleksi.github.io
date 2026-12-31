"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUpLeft, Menu, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "@/components/preferences/LocaleSwitcher";
import { Link } from "@/i18n/navigation";
import { Sigil } from "./Insignia";

export type GameCopy = typeof import("../../../messages/en.json").eternal;
const links = ["overview", "world", "blade", "gallery", "development"] as const;

export function GameHeader({ labels, portfolio }: { labels: GameCopy["nav"]; portfolio: string }) {
  const t = useTranslations("nav");
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const [active, setActive] = useState<string>("overview");
  const toggle = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLElement>(null);

  useEffect(() => {
    const sections = links.map(id => document.getElementById(id));
    let frame = 0;
    function update() {
      frame = 0;
      setSolid(scrollY > 24);
      const current = sections.findLast(el => el && el.getBoundingClientRect().top <= innerHeight * .42);
      const bottom = scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
      setActive(bottom ? "development" : current?.id ?? "overview");
    }
    const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    menu.current?.querySelector("a")?.focus();
    function close(e: Event) {
      if (!(e.target as Element).closest(".ec-header")) setOpen(false);
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, [open]);

  return (
    <header className={`ec-header ${solid || open ? "ec-opaque" : ""}`}
      onClick={e => { if ((e.target as Element).closest("a")) setOpen(false); }}
      onKeyDown={e => {
        if (e.key === "Escape" && open) { setOpen(false); toggle.current?.focus(); }
      }}>
      <a href="#overview" className="skip">{t("skip")}</a>
      <a href="#overview" className="ec-brand" aria-label="Eternal Cry">
        <Sigil /><span>Eternal Cry</span>
      </a>
      <nav ref={menu} className={open ? "ec-menu expanded-menu" : "ec-menu"} id="ec-nav" aria-label={t("mainMenu")}>
        {links.map(key => <a key={key} href={`#${key}`} aria-current={active === key ? "location" : undefined}>{labels[key]}</a>)}
      </nav>
      <div className="ec-tools">
        <LocaleSwitcher />
        <Link href="/#portfolio" className="ec-exit"><ArrowUpLeft size={16} />{portfolio}</Link>
        <button ref={toggle} type="button" className="ec-menu-toggle" aria-label={t(open ? "closeMenu" : "openMenu")}
          aria-expanded={open} aria-controls="ec-nav" onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
