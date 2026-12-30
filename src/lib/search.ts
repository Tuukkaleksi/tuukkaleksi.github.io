import { getMessagesForLocale } from "@/i18n/messages";
import type { Locale } from "@/i18n/routing";
import { getProjectsFromMessages } from "./projects";
import { getNotesFromMessages } from "./notes";

export const serviceKeys = ["brand", "saas", "templates"] as const;

export function getSearchItems(locale: Locale) {
  const copy = getMessagesForLocale(locale);
  const { nav } = copy;
  return [
    ...getProjectsFromMessages(copy).map(({ title, slug, meta, subtitle }) => ({
      title, href: `/portfolio/${slug}`, group: nav.portfolio,
      keywords: [subtitle, ...meta.map((row) => row.value)].join(" "),
    })),
    ...serviceKeys.map((key) => ({
      title: copy.market.services[key].title, href: `/market#${key}`, group: nav.market,
      keywords: copy.market.services[key].features.join(" "),
    })),
    ...getNotesFromMessages(copy).map(({ title, slug, tags }) => ({
      title, href: `/notes/${slug}`, group: nav.notes, keywords: tags.join(" "),
    })),
    ...(["about", "resume", "contact"] as const).map((id) => ({
      title: nav[id], href: `/#${id}`, group: copy.site.name,
    })),
  ];
}
