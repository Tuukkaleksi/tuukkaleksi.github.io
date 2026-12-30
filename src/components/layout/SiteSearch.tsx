"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ArrowUpRight, Search, X } from "lucide-react";
import { Link } from "@/i18n/navigation";

export type SearchItem = { title: string; href: string; keywords?: string; group: string };

function normalize(value: string) {
  return value.normalize("NFD").replace(/\p{Diacritic}/gu, "").toLowerCase();
}

export function SiteSearch({ items }: { items: SearchItem[] }) {
  const t = useTranslations("nav");
  const dialog = useRef<HTMLDialogElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const terms = normalize(query.trim()).split(/\s+/);
  const results = items.filter(({ title, group, keywords }) => {
    const text = normalize([title, group, keywords].join(" "));
    return terms.every((term) => text.includes(term));
  });

  function show() {
    dialog.current?.showModal();
    input.current?.focus();
  }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key.toLowerCase() === "k" && (event.ctrlKey || event.metaKey)) {
        event.preventDefault();
        show();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button className="icon-btn" aria-label={t("search")} title={t("search") + " (Ctrl + K)"} onClick={show}>
        <Search size={18} />
      </button>
      <dialog
        className="search-dialog"
        ref={dialog}
        aria-label={t("search")}
        onClose={() => setQuery("")}
        onClick={(event) => {
          if (event.target === dialog.current) dialog.current.close();
        }}
        onKeyDown={(event) => {
          const links = Array.from(event.currentTarget.querySelectorAll("a"));
          const i = links.indexOf(event.target as HTMLAnchorElement);
          if (event.key === "Enter" && event.target === input.current) links[0]?.click();
          if (event.key === "ArrowDown" || event.key === "ArrowUp") {
            event.preventDefault();
            const next = i + (event.key === "ArrowDown" ? 1 : -1);
            (links[next] ?? input.current)?.focus();
          }
        }}
      >
        <div className="search-row">
          <Search size={19} />
          <input ref={input} placeholder={t("placeholder")} aria-label={t("search")} value={query} onChange={(e) => setQuery(e.target.value)} />
          <button className="icon-btn" aria-label={t("close")} onClick={() => dialog.current?.close()}><X size={19} /></button>
        </div>
        <div className="results">
          {results.map(({ title, group, href }) => (
            <Link key={href} href={href} prefetch={false} onClick={() => dialog.current?.close()}>
              <span><small>{group}</small>{title}</span> <ArrowUpRight size={18} />
            </Link>
          ))}
          {!results.length && <p role="status">{t("empty")}</p>}
        </div>
      </dialog>
    </>
  );
}
