import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { ProjectCaseStudy } from "@/components/portfolio/ProjectCaseStudy";
import { ProjectGallery } from "@/components/portfolio/ProjectGallery";
import { Link } from "@/i18n/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { routing } from "@/i18n/routing";
import { getMessagesForLocale } from "@/i18n/messages";
import type { Locale } from "@/i18n/routing";
import { getAllProjectSlugs, getProjectsFromMessages } from "@/lib/projects";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbs, buildCreativeWorkJsonLd } from "@/lib/seo/jsonld";
import { JsonLd } from "@/components/seo/JsonLd";
import { gameSlugs } from "@/content/game-slugs";

type PageProps = {
  params: Promise<{ locale: string; slug: string }>;
};

export async function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    getAllProjectSlugs()
      .filter((slug) => !gameSlugs.some(game => game === slug))
      .map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const messages = getMessagesForLocale(locale as Locale);
  const projects = getProjectsFromMessages(messages);
  const project = projects.find((p) => p.slug === slug);
  const t = await getTranslations({ locale, namespace: "projectPage" });

  if (!project) return { title: t("notFound") };

  return buildPageMetadata({
    locale,
    path: `/portfolio/${slug}`,
    title: `${project.title} — ${project.subtitle}`,
    description: project.description,
    images: [project.coverImage],
  });
}

export default async function ProjectPage({ params }: PageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const messages = getMessagesForLocale(locale as Locale);
  const projects = getProjectsFromMessages(messages);
  const project = projects.find((p) => p.slug === slug);

  if (!project) notFound();

  const t = await getTranslations("projectPage");
  const next = projects[(projects.indexOf(project) + 1) % projects.length];
  const trail = breadcrumbs(locale as Locale, [
    { name: messages.nav.portfolio, path: "/#portfolio" },
    { name: project.title, path: `/portfolio/${slug}` },
  ]);

  return (
    <>
      <JsonLd data={[buildCreativeWorkJsonLd(locale as Locale, project), trail]} />
      <main className="wrap subpage">
        <Link className="text-link" href="/#portfolio"><ArrowLeft size={17} /> {t("back")}</Link>
        <h1>{project.title}</h1>
        <p className="lede">{project.subtitle}</p>
        <div className="showcase">
          <ProjectGallery images={project.images} title={project.title} />
          <div>
            <h2>{project.descriptionTitle || t("description")}</h2>
            <p className="copy">{project.description}</p>
            <dl aria-label={t("details")}>
              {project.meta.map(({ label, value, href }) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>
                    {href ? (
                      <a className="text-link" target="_blank" rel="noopener noreferrer" href={href}>
                        {value} <ArrowUpRight size={17} />
                      </a>
                    ) : value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        {project.caseStudy && <ProjectCaseStudy caseStudy={project.caseStudy} />}
        <Link className="line-link next-project" href={`/portfolio/${next.slug}`}>
          <div><small>{messages.portfolio.next}</small><h3>{next.title}</h3></div>
          <ArrowRight />
        </Link>
      </main>
      <SiteFooter />
    </>
  );
}
