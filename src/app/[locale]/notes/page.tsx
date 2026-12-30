import type { Metadata } from "next";
import { ArrowLeft } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { NoteList } from "@/components/sections/Notes";
import type { Locale } from "@/i18n/routing";
import { breadcrumbs } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildPageMetadata } from "@/lib/seo/metadata";

type PageProps = {
  params: Promise<{ locale: string }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "notes" });
  const title = t("title");
  const description = t("description");

  return buildPageMetadata({ locale, path: "/notes", title, description });
}

export default async function NotesIndexPage({ params }: PageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("notes");
  return (
    <>
      <JsonLd data={breadcrumbs(locale as Locale, [{ name: t("title"), path: "/notes" }])} />
      <main className="wrap subpage">
        <Link href="/" className="text-link"><ArrowLeft size={17} /> {t("backHome")}</Link>
        <h1>{t("title")}</h1>
        <p className="lede">{t("description")}</p>
        <NoteList locale={locale as Locale} />
      </main>
      <SiteFooter />
    </>
  );
}
