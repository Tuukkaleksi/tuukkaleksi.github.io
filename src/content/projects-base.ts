import type { ProjectCategory } from "@/types";

export type ProjectBase = {
  slug: string;
  category: ProjectCategory;
  coverImage: string;
  images: string[];
  playUrl?: string;
};

export const projectBases: ProjectBase[] = [
  {
    slug: "eternal-cry",
    category: "projects",
    coverImage: "/images/portfolio/eternal-cry/01-vigil.webp",
    images: [
      "/images/portfolio/eternal-cry/01-vigil.webp",
      "/images/portfolio/eternal-cry/02-the-nameless.webp",
      "/images/portfolio/eternal-cry/03-forgotten-chapel.webp",
      "/images/portfolio/eternal-cry/04-ashwell.webp",
      "/images/portfolio/eternal-cry/05-market.webp",
      "/images/portfolio/eternal-cry/06-hollow-woods.webp",
      "/images/portfolio/eternal-cry/07-the-cart.webp",
      "/images/portfolio/eternal-cry/08-mourning-stag.webp",
      "/images/portfolio/eternal-cry/09-encounter.webp",
      "/images/portfolio/eternal-cry/01-vigil-portrait.webp",
    ],
  },
  {
    slug: "neon-drift",
    playUrl: process.env.NEXT_PUBLIC_NEON_DRIFT_URL?.trim(),
    category: "projects",
    coverImage: "/images/portfolio/neon-drift.webp",
    images: ["/images/portfolio/neon-drift.webp"],
  },
  {
    slug: "nothing-pending",
    category: "react",
    coverImage: "/images/portfolio/nothing-pending/nothing-pending-1.png",
    images: [
      "/images/portfolio/nothing-pending/nothing-pending-0.png",
      "/images/portfolio/nothing-pending/nothing-pending-1.png",
    ],
  },
  {
    slug: "the-archive-incident",
    category: "react",
    coverImage: "/images/portfolio/the-archive-incident/the-archive-incident-0.png",
    images: [
      "/images/portfolio/the-archive-incident/the-archive-incident-0.png",
      "/images/portfolio/the-archive-incident/the-archive-incident-1.png",
      "/images/portfolio/the-archive-incident/the-archive-incident-2.png",
    ],
  },
];
