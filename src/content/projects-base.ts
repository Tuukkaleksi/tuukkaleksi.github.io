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
    slug: "neon-drift",
    playUrl: process.env.NEXT_PUBLIC_NEON_DRIFT_URL?.trim(),
    category: "projects",
    coverImage: "/images/portfolio/neon-drift-cover.svg",
    images: ["/images/portfolio/neon-drift-cover.svg"],
  },
  {
    slug: "eternal-cry",
    category: "projects",
    coverImage: "/images/portfolio/eternal-cry/eternalcry0.png",
    images: [
      "/images/portfolio/eternal-cry/eternalcry0.png",
      "/images/portfolio/eternal-cry/eternalcry1.png",
      "/images/portfolio/eternal-cry/eternalcry2.png",
      "/images/portfolio/eternal-cry/eternalcry3.png",
      "/images/portfolio/eternal-cry/eternalcry4.png",
      "/images/portfolio/eternal-cry/eternalcry5.png",
    ],
  },
  {
    slug: "nothing-pending",
    category: "react",
    coverImage: "/images/portfolio/nothing-pending/nothing-pending-0.png",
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
