import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { getMessagesForLocale } from "@/i18n/messages";
import { routing } from "@/i18n/routing";
import { getAllNoteSlugs, getNotesFromMessages } from "./notes";
import { getAllProjectSlugs, getProjectsFromMessages } from "./projects";
import { buildPageMetadata } from "./seo/metadata";
import { siteConfig } from "./site";

describe.each(routing.locales)("portfolio content (%s)", (locale) => {
  const messages = getMessagesForLocale(locale);
  const projects = getProjectsFromMessages(messages);
  const notes = getNotesFromMessages(messages);

  it("has translated detail pages and gallery assets for all published routes", () => {
    expect(notes.map((n) => n.slug).sort()).toEqual(getAllNoteSlugs().sort());
    expect(projects.map((p) => p.slug)).toEqual(getAllProjectSlugs());
    for (const project of projects) {
      expect(project.title).toBeTruthy();
      expect(project.images.length).toBeGreaterThan(0);
      for (const asset of [project.coverImage, ...project.images]) {
        expect(existsSync(join("public", asset)), asset).toBe(true);
      }
    }
  });

  it("keeps the Neon Drift category separate from the optional localized play link", () => {
    const neon = projects.find((project) => project.slug === "neon-drift")!;
    const copy = messages.projects.items["neon-drift"];
    expect(neon.meta.slice(0, 2)).toEqual(copy.meta);
    const playUrl = process.env.NEXT_PUBLIC_NEON_DRIFT_URL?.trim();
    expect(neon.meta.slice(2)).toEqual(playUrl ? [{ ...copy.play, href: playUrl }] : []);
  });

  it("gives each page its own canonical URL and matching language alternatives", () => {
    const entries = sitemap();
    const paths = [
      "", "/market", "/notes",
      ...notes.map((n) => `/notes/${n.slug}`),
      ...projects.map((p) => `/portfolio/${p.slug}`),
    ];
    expect(new Set(entries.map((entry) => entry.url)).size).toBe(paths.length * routing.locales.length);
    for (const path of paths) {
      const languages = { fi: siteConfig.url + path, en: siteConfig.url + "/en" + path };
      const metadata = buildPageMetadata({ locale, path, title: "Test", description: "Test" });
      expect(metadata.alternates).toEqual({ canonical: languages[locale], languages });
      expect(metadata.openGraph?.url).toBe(languages[locale]);
      expect(entries.find((entry) => entry.url === languages[locale])?.alternates?.languages).toEqual(languages);
    }
  });
});
