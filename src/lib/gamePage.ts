import { gameSlugs } from "@/content/game-slugs";
import { getMessagesForLocale } from "@/i18n/messages";
import type { Locale } from "@/i18n/routing";
import { getProjectsFromMessages } from "@/lib/projects";
import { breadcrumbs, buildCreativeWorkJsonLd } from "@/lib/seo/jsonld";
import { buildPageMetadata } from "@/lib/seo/metadata";

type Game = typeof gameSlugs[number];
export type GamePageProps = { params: Promise<{ locale: Locale }> };

export function gamePage(locale: Locale, slug: Game) {
  const messages = getMessagesForLocale(locale);
  const projects = getProjectsFromMessages(messages);
  const game = projects.find(p => p.slug === slug)!;
  const next = projects[(projects.indexOf(game) + 1) % projects.length];
  const path = `/portfolio/${slug}`;
  const playUrl = game.meta.find(item => item.href)?.href;
  const metadata = buildPageMetadata({
    locale, path, title: `${game.title} — ${game.subtitle}`,
    description: game.description, images: [game.coverImage],
  });
  const jsonLd = [{
    ...buildCreativeWorkJsonLd(locale, game),
    "@type": "VideoGame",
    gamePlatform: slug === "eternal-cry" ? "Windows" : "Web browser",
    ...(playUrl && { potentialAction: { "@type": "PlayAction", target: playUrl } }),
  }, breadcrumbs(locale, [
    { name: messages.nav.portfolio, path: "/#portfolio" },
    { name: game.title, path },
  ])];
  function shot(name: string) {
    const image = game.images.find(image => image.src.endsWith(`/${name}.webp`));
    if (!image) throw new Error(`Missing ${slug} screenshot: ${name}`);
    return image;
  }
  return { messages, game, next, shot, metadata, jsonLd, playUrl };
}
