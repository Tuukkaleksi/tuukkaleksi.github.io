import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { formatNoteDate, getNotesFromMessages } from "@/lib/notes";
import { getMessagesForLocale } from "@/i18n/messages";
import type { Locale } from "@/i18n/routing";

export function NoteList({ locale, limit }: { locale: Locale; limit?: number }) {
  const notes = getNotesFromMessages(getMessagesForLocale(locale)).slice(0, limit);
  const Heading = limit ? "h3" : "h2";
  return (
    <ul className="note-list">
      {notes.map((note) => (
        <li key={note.slug}>
          <Link className="line-link" href={`/notes/${note.slug}`}>
            <time dateTime={note.publishedAt}>{formatNoteDate(note.publishedAt, locale)}</time>
            <div>
              <Heading>{note.title}</Heading>
              <p>{note.excerpt}</p>
            </div>
            <ArrowUpRight aria-hidden />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export async function Notes({ locale }: { locale: Locale }) {
  const t = await getTranslations("notes");
  return (
    <section id="notes" className="wrap block-section">
      <div className="section-head">
        <h2>{t("title")}</h2>
        <Link href="/notes" className="text-link">{t("viewAll")} <ArrowRight size={18} /></Link>
      </div>
      <NoteList locale={locale} limit={3} />
    </section>
  );
}
