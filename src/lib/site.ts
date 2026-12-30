export const siteConfig = {
  name: "Tuukka Pitkänen",
  url: process.env.NEXT_PUBLIC_SITE_URL?.trim().replace(/\/+$/, "") || "https://www.tuukkadev.com",
} as const;
