import type { Metadata } from "next";
import { routing } from "@/i18n/routing";
import { siteConfig } from "@/lib/site";

const DEFAULT_OG_IMAGE = "/images/og-default.png";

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
  images = [DEFAULT_OG_IMAGE],
}: {
  locale: string;
  path: string;
  title: string;
  description: string;
  images?: string[];
}): Metadata {
  const canonical = localeUrl(locale, path);
  const ogImages = images.map((url) => ({ url: absoluteUrl(url) }));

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
