import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";

export function socialImage(locale: string) {
  return `/images/social-${locale}.jpg`;
}

export function localeUrl(locale: string, path = "") {
  const prefix = locale === routing.defaultLocale ? "" : `/${locale}`;
  return `${siteConfig.url}${prefix}${path}`;
}

export function languageUrls(path: string) {
  return Object.fromEntries(routing.locales.map((locale) => [locale, localeUrl(locale, path)]));
}

function absoluteUrl(path: string) {
  return path.startsWith("http") ? path : `${siteConfig.url}${path}`;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  images = [socialImage(locale)],
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  images?: string[];
}): Metadata {
  const canonical = localeUrl(locale, path);
  const ogImages = images.map((url) => ({ url: absoluteUrl(url), alt: title }));

  return {
    title,
    description,
    alternates: { canonical, languages: languageUrls(path) },
    openGraph: {
      url: canonical,
      siteName: siteConfig.name,
      locale: locale === "fi" ? "fi_FI" : "en_US",
      title,
      description,
      images: ogImages,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImages.map((img) => img.url),
    },
  };
}
