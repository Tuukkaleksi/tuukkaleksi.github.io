import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Raleway } from "next/font/google";
import Script from "next/script";
import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { getMessages, getTranslations, setRequestLocale } from "next-intl/server";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { BackToTop } from "@/components/layout/BackToTop";
import { AppProviders } from "@/components/providers/AppProviders";
import { MouseAmbientLayer } from "@/components/ui/MouseAmbientLayer";
import { themeInitScript } from "@/components/theme/theme-init-script";
import { routing, type Locale } from "@/i18n/routing";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/site";
import "../globals.css";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const display = Raleway({
  variable: "--font-display",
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
    icons: { icon: "/images/favicon.png" },
  };
}

export default async function LocaleLayout({ children, params }: LayoutProps) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);
  // Keep the full articles, case studies and résumé on the server.
  const { site, nav, preferences, hero, impactMetrics, about, skills, portfolio, contact, gallery, market } =
    await getMessages();
  const messages = { site, nav, preferences, hero, impactMetrics, about, skills, portfolio, contact, gallery, market };

  return (
    <html
      lang={locale}
      className={`${sans.variable} ${display.variable}`}
      data-scroll-behavior="smooth"
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Script id="theme-init" strategy="beforeInteractive">
          {themeInitScript}
        </Script>
        <AppProviders locale={locale as Locale} messages={messages}>
          <MouseAmbientLayer />
          <SiteHeader />
          <div className="relative z-10 lg:pl-20 xl:pl-24">{children}</div>
          <BackToTop />
        </AppProviders>
      </body>
    </html>
  );
}
