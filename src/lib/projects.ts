import { projectBases } from "@/content/projects-base";
import type { ProjectCaseStudy, ProjectMeta } from "@/types";

type ProjectTranslation = {
  title: string;
  subtitle: string;
  description: string;
  descriptionTitle?: string;
  meta: { label: string; value: string }[];
  stills?: Record<string, { title: string; alt: string }>;
  play?: { label: string; value: string };
  caseStudy?: ProjectCaseStudy;
};

export function getProjectsFromMessages(
  messages: { projects: { items: Record<string, ProjectTranslation> } },
): ProjectMeta[] {
  return projectBases.map((base) => {
    const translation = messages.projects.items[base.slug];
    const sources = [base.coverImage, ...base.images.filter((url) => url !== base.coverImage)];
    const meta: ProjectMeta["meta"] = [...translation.meta];
    if (translation.play && base.playUrl) {
      meta.push({ ...translation.play, href: base.playUrl });
    }

    return {
      slug: base.slug,
      category: base.category,
      coverImage: base.coverImage,
      images: sources.map((src) => {
        const key = src.slice(src.lastIndexOf("/") + 1, src.lastIndexOf("."));
        return { src, ...translation.stills?.[key] };
      }),
      title: translation.title,
      subtitle: translation.subtitle,
      description: translation.description,
      descriptionTitle: translation.descriptionTitle,
      caseStudy: translation.caseStudy,
      meta,
    };
  });
}

export function getAllProjectSlugs(): string[] {
  return projectBases.map((p) => p.slug);
}
