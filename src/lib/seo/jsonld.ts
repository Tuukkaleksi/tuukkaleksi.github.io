import { socialLinks } from "@/content/social-links";
import { getMessagesForLocale } from "@/i18n/messages";
import { serviceKeys } from "@/lib/search";
import type { Locale } from "@/i18n/routing";
import { localeUrl, socialImage } from "./metadata";
import { siteConfig } from "@/lib/site";

function author(locale: Locale) {
  return {
    "@type": "Person",
    "@id": `${siteConfig.url}/#tuukka`,
    name: siteConfig.name,
    url: localeUrl(locale),
  };
}

export function breadcrumbs(locale: Locale, items: { name: string; path: string }[]) {
  const { nav } = getMessagesForLocale(locale);
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: nav.home, path: "" }, ...items].map(({ name, path }, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: localeUrl(locale, path),
    })),
  };
}

export function buildMarketJsonLd(locale: Locale) {
  const { market, nav } = getMessagesForLocale(locale);
  const url = localeUrl(locale, "/market");
  return [
    breadcrumbs(locale, [{ name: nav.market, path: "/market" }]),
    {
      "@context": "https://schema.org",
      "@type": "ItemList",
      name: market.meta.title,
      url,
      itemListElement: serviceKeys.map((key, index) => ({
        "@type": "ListItem",
        position: index + 1,
        item: {
          "@type": "Service",
          name: market.services[key].title,
          description: market.services[key].description,
          url: `${url}#${key}`,
          provider: author(locale),
        },
      })),
    },
  ];
}

export function buildHomeJsonLd(locale: Locale, name: string, description: string) {
  const url = localeUrl(locale);

  return [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      "@id": `${siteConfig.url}/#website`,
      creator: author(locale),
      name,
      description,
      url,
      inLanguage: locale === "fi" ? "fi-FI" : "en-US",
    },
    {
      "@context": "https://schema.org",
      ...author(locale),
      name,
      url,
      jobTitle: "Web Developer",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Oulu",
        addressCountry: "FI",
      },
      sameAs: socialLinks.map((link) => link.href),
    },
  ];
}

export function buildArticleJsonLd(
  locale: Locale,
  article: { title: string; excerpt: string; slug: string; publishedAt: string },
) {
  const url = localeUrl(locale, `/notes/${article.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    image: siteConfig.url + socialImage(locale),
    description: article.excerpt,
    datePublished: article.publishedAt,
    author: author(locale),
    url,
    inLanguage: locale === "fi" ? "fi-FI" : "en-US",
  };
}

export function buildCreativeWorkJsonLd(
  locale: Locale,
  project: { title: string; description: string; slug: string; coverImage: string },
) {
  const url = localeUrl(locale, `/portfolio/${project.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.description,
    url,
    image: project.coverImage.startsWith("http")
      ? project.coverImage
      : `${siteConfig.url}${project.coverImage}`,
    author: author(locale),
    inLanguage: locale === "fi" ? "fi-FI" : "en-US",
  };
}
