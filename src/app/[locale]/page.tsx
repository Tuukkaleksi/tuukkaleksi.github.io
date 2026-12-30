import { SiteFooter } from "@/components/layout/SiteFooter";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Hero } from "@/components/sections/Hero";
import { MarketTeaser } from "@/components/sections/MarketTeaser";
import { Notes } from "@/components/sections/Notes";
import { Portfolio } from "@/components/sections/Portfolio";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildHomeJsonLd } from "@/lib/seo/jsonld";
import { getMessagesForLocale } from "@/i18n/messages";
import { getProjectsFromMessages } from "@/lib/projects";
import type { Locale } from "@/i18n/routing";
import { setRequestLocale, getTranslations } from "next-intl/server";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("site");
  const projects = getProjectsFromMessages(getMessagesForLocale(locale as Locale)).map(
    ({ slug, title, subtitle, category, coverImage }) => ({ slug, title, subtitle, category, coverImage }),
  );

  return (
    <>
      <JsonLd data={buildHomeJsonLd(locale as Locale, t("name"), t("description"))} />
      <main>
        <Hero />
        <Portfolio projects={projects} />
        <MarketTeaser />
        <About />
        <Notes locale={locale as Locale} />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
