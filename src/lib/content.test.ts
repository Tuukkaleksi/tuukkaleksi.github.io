import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { getMessagesForLocale } from "@/i18n/messages";
import { gameSlugs } from "@/content/game-slugs";
import { routing } from "@/i18n/routing";
import { getAllNoteSlugs, getNotesFromMessages } from "./notes";
import { getAllProjectSlugs, getProjectsFromMessages } from "./projects";
import { getSearchItems, serviceKeys } from "./search";
import { buildMarketJsonLd } from "./seo/jsonld";
import { buildPageMetadata, localeUrl, socialImage } from "./seo/metadata";
import { siteConfig } from "./site";

describe.each(routing.locales)("portfolio content (%s)", (locale) => {
  const messages = getMessagesForLocale(locale);
  const projects = getProjectsFromMessages(messages);
  const notes = getNotesFromMessages(messages);

  it("indexes all local projects, articles and service sections once", () => {
    const results = getSearchItems(locale);
    const links = results.map((item) => item.href);
    expect(new Set(links).size).toBe(links.length);
    for (const [prefix, items] of [["portfolio", projects], ["notes", notes]] as const) {
      for (const { slug, title } of items) {
        expect(results).toContainEqual(expect.objectContaining({ title, href: `/${prefix}/${slug}` }));
      }
    }
    const [, services] = buildMarketJsonLd(locale);
    for (const key of serviceKeys) {
      const { title, description } = messages.market.services[key];
      const href = `/market#${key}`;
      expect(results).toContainEqual(expect.objectContaining({ title, href }));
      expect(services.itemListElement).toContainEqual(expect.objectContaining({
        item: expect.objectContaining({ name: title, description, url: localeUrl(locale, href) }),
      }));
    }
  });

  it("ships localized share images and a static alternative to both scenes", () => {
    for (const asset of [socialImage(locale), "/images/island.webp", "/images/twilight.webp"]) {
      expect(existsSync(join("public", asset)), asset).toBe(true);
    }
  });

  it("has translated detail pages and gallery assets for all published routes", () => {
    expect(notes.map((n) => n.slug).sort()).toEqual(getAllNoteSlugs().sort());
    expect(projects.map((p) => p.slug)).toEqual(getAllProjectSlugs());
    for (const project of projects) {
      expect(project.title).toBeTruthy();
      expect(project.images.length).toBeGreaterThan(0);
      expect(project.images[0].src).toBe(project.coverImage);
      for (const { src: asset } of project.images) {
        expect(existsSync(join("public", asset)), asset).toBe(true);
      }
    }
  });

  it.each(gameSlugs)("pairs %s stills with localized captions and descriptions", (slug) => {
    const game = projects.find((project) => project.slug === slug)!;
    const titles = new Set(game.images.map((image) => image.title));
    expect(titles.size).toBe(Object.keys(messages.projects.items[slug].stills).length);
    for (const image of game.images) {
      expect(image.title).toBeTruthy();
      expect(image.alt).toBeTruthy();
    }
  });

  it("links to the released Neon Drift game and ships the complete WebP gallery", () => {
    const neon = projects.find((project) => project.slug === "neon-drift")!;
    const copy = messages.projects.items["neon-drift"];
    expect(neon.meta.slice(0, 2)).toEqual(copy.meta);
    expect(neon.meta.slice(2)).toEqual([{ ...copy.play, href: "https://playneondrift.me/" }]);
    expect(neon.images).toHaveLength(14);
    expect(neon.images.every(({ src }) => src.endsWith(".webp"))).toBe(true);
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
