import { defineRouting } from "next-intl/routing";

export const defaultTimeZone = "Europe/Helsinki";

export const routing = defineRouting({
  locales: ["fi", "en"],
  defaultLocale: "fi",
  localePrefix: "as-needed",
  // Both canonical URLs should always serve their own language.
  localeDetection: false,
});

export type Locale = (typeof routing.locales)[number];
