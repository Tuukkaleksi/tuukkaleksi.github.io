import type { Metadata } from "next";
import { Inter, Space_Grotesk } from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BackToTop } from "@/components/layout/BackToTop";
import { AppProviders } from "@/components/providers/AppProviders";
import { getMessagesForLocale } from "@/i18n/messages";
import { getSearchItems } from "@/lib/search";
import { themeInitScript } from "@/components/theme/theme-init-script";
import { routing, type Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site";
import "../globals.css";

const sans = Inter({
  variable: "--body-face",
  subsets: ["latin"],
  display: "swap",
});

const display = Space_Grotesk({
  variable: "--heading-face",
  subsets: ["latin"],
  display: "swap",
});

type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "site" });

  const title = t("title");
  const description = t("description");

  return {
    ...buildPageMetadata({ locale, path: "", title, description }),
    metadataBase: new URL(siteConfig.url),
    title: {
      default: title,
      template: `%s | ${t("name")}`,
    },
    manifest: "/site.webmanifest",
    robots: { index: true, follow: true },
    icons: { icon: "/mark.svg", apple: "/images/touch-icon.png" },
    authors: [{ name: siteConfig.name, url: siteConfig.url }],
    verification: {
      google: process.env.GOOGLE_SITE_VERIFICATION || undefined,
      other: process.env.BING_SITE_VERIFICATION ? { "msvalidate.01": process.env.BING_SITE_VERIFICATION } : {},
    },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  // Keep the full articles, case studies and résumé on the server.
  const copy = getMessagesForLocale(locale);
  const { nav, preferences, hero, about, portfolio, contact, gallery } = copy;
  const messages = { nav, preferences, hero, about: { soundcloudTitle: about.soundcloudTitle, loadPlayer: about.loadPlayer }, portfolio, contact, gallery };

  return (
    <html
      lang={locale}
      className={`dark ${sans.variable} ${display.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <AppProviders locale={locale as Locale} messages={messages}>
          <SiteHeader items={getSearchItems(locale)} />
          <div id="content" tabIndex={-1}>{children}</div>
          <BackToTop />
        </AppProviders>
      </body>
    </html>
  );
}
