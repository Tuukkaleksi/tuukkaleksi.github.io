import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getMessagesForLocale } from "@/i18n/messages";
import type { Locale } from "@/i18n/routing";
import { formatNoteDate, getAllNoteSlugs, getNotesFromMessages } from "@/lib/notes";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbs, buildArticleJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllNoteSlugs().map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const messages = getMessagesForLocale(locale as Locale);
  const notes = getNotesFromMessages(messages);
  const note = notes.find((n) => n.slug === slug);
  const t = await getTranslations({ locale, namespace: "notes" });

  if (!note) return { title: t("notFound") };

  const metadata = buildPageMetadata({
    locale,
    path: `/notes/${slug}`,
    title: note.title,
    description: note.excerpt,
  });
  return { ...metadata, openGraph: { ...metadata.openGraph, type: "article", publishedTime: note.publishedAt } };
}

export default async function NotePage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const messages = getMessagesForLocale(locale as Locale);
  const notes = getNotesFromMessages(messages);
  const note = notes.find((n) => n.slug === slug);
  const t = await getTranslations("notes");

  if (!note) notFound();

  const next = notes[(notes.indexOf(note) + 1) % notes.length];
  const trail = breadcrumbs(locale as Locale, [
    { name: t("title"), path: "/notes" },
    { name: note.title, path: `/notes/${slug}` },
  ]);
  return (
    <>
      <JsonLd data={[buildArticleJsonLd(locale as Locale, note), trail]} />
      <main className="wrap subpage reading">
        <Link href="/notes" className="text-link"><ArrowLeft size={17} /> {t("back")}</Link>
        <article>
          <h1>{note.title}</h1>
          <time className="metadata" dateTime={note.publishedAt}>{formatNoteDate(note.publishedAt, locale)}</time>
          <ul className="tags">{note.tags.map((tag) => <li key={tag}>{tag}</li>)}</ul>
          {note.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        </article>
        <Link className="line-link next-project" href={`/notes/${next.slug}`}>
          <div><small>{t("readMore")}</small><h2>{next.title}</h2></div>
          <ArrowRight />
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
