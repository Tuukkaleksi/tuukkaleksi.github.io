import { defineRouting } from "next-intl/routing";

export const defaultTimeZone = "Europe/Helsinki";

export const routing = defineRouting({
  locales: ["fi", "en"],
  defaultLocale: "fi",
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];
