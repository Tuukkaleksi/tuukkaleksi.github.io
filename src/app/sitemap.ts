import type { MetadataRoute } from "next";
import { routing } from "@/i18n/routing";
import { getAllNoteSlugs } from "@/lib/notes";
import { getAllProjectSlugs } from "@/lib/projects";
import { languageUrls, localeUrl } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1 },
    { path: "/notes", priority: 0.8 },
    { path: "/market", priority: 0.85 },
    ...getAllProjectSlugs().map((slug) => ({ path: `/portfolio/${slug}`, priority: 0.7 })),
    ...getAllNoteSlugs().map((slug) => ({ path: `/notes/${slug}`, priority: 0.6 })),
  ];

  return routing.locales.flatMap((locale) =>
    paths.map(({ path, priority }) => ({
      url: localeUrl(locale, path),
      changeFrequency: path.split("/").length > 2 ? "monthly" as const : "weekly" as const,
      priority,
      alternates: { languages: languageUrls(path) },
    })),
  );
}
