"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import type { ProjectMeta } from "@/types";

type Preview = Pick<ProjectMeta, "slug" | "title" | "subtitle" | "category" | "coverImage">;
const categories = ["all", "projects", "react"] as const;

export function Portfolio({ projects }: { projects: Preview[] }) {
  const t = useTranslations("portfolio");
  const [filter, setFilter] = useState<(typeof categories)[number]>("all");
  const visible = projects.filter((item) => filter === "all" || item.category === filter);

  return (
    <section id="portfolio" className="wrap block-section">
      <div className="section-head">
        <h2>{t("title")}</h2>
        <div className="filters" role="group" aria-label={t("title")}>
          {categories.map((category) => (
            <button type="button" key={category} aria-pressed={filter === category}
              onClick={() => setFilter(category)}>
              {t(`filters.${category}`)}
            </button>
          ))}
        </div>
      </div>
      <ul className="projects" aria-live="polite">
        {visible.map(({ slug, title, subtitle, coverImage }) => (
          <li key={slug}>
            <Link href={`/portfolio/${slug}`} className="project-preview">
              <div className="cover">
                <Image src={coverImage} fill alt="" sizes="(max-width: 700px) 92vw, (max-width: 1450px) 43vw, 615px" />
              </div>
              <div className="project-info">
                <div><h3>{title}</h3><p>{subtitle}</p></div>
                <ArrowUpRight aria-hidden />
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
