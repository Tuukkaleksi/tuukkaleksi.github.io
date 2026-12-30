export type ProjectCategory = "projects" | "react";

export type ProjectCaseStudy = {
  title: string;
  role: string;
  problem: string;
  approach: string;
  outcome: string;
  learnings: string[];
};

export type ProjectImage = {
  src: string;
  title?: string;
  alt?: string;
};

export type ProjectMeta = {
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  coverImage: string;
  images: ProjectImage[];
  meta: { label: string; value: string; href?: string }[];
  description: string;
  descriptionTitle?: string;
  caseStudy?: ProjectCaseStudy;
};

export type NoteMeta = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  publishedAt: string;
  tags: string[];
};

export type ResumeEntry = {
  title: string;
  period?: string;
  organization?: string;
  details?: string[];
  description?: string;
};

export type SocialLink = {
  name: string;
  href: string;
  icon: "github" | "linkedin" | "twitter" | "instagram" | "facebook" | "soundcloud";
};
