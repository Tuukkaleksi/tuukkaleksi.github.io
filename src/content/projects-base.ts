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
    playUrl: "https://playneondrift.me/",
    category: "projects",
    coverImage: "/images/portfolio/neon-drift/01-hangar.webp",
    images: [
      "/images/portfolio/neon-drift/01-hangar.webp",
      "/images/portfolio/neon-drift/02-wake.webp",
      "/images/portfolio/neon-drift/03-coil-regent.webp",
      "/images/portfolio/neon-drift/04-endless.webp",
      "/images/portfolio/neon-drift/05-fleet.webp",
      "/images/portfolio/neon-drift/06-upgrade.webp",
      "/images/portfolio/neon-drift/07-triangulation.webp",
      "/images/portfolio/neon-drift/08-solar-crown.webp",
      "/images/portfolio/neon-drift/09-overdrive.webp",
      "/images/portfolio/neon-drift/10-storm-relay.webp",
      "/images/portfolio/neon-drift/11-salt-basin.webp",
      "/images/portfolio/neon-drift/12-soundtrack.webp",
      "/images/portfolio/neon-drift/13-achievements.webp",
      "/images/portfolio/neon-drift/14-interference.webp",
    ],
  },
  {
    slug: "nothing-pending",
    category: "react",
    coverImage: "/images/portfolio/nothing-pending/shift/01-title.webp",
    images: [
      "/images/portfolio/nothing-pending/shift/01-title.webp",
      "/images/portfolio/nothing-pending/shift/02-inspection-desk.webp",
      "/images/portfolio/nothing-pending/shift/03-compare-names.webp",
      "/images/portfolio/nothing-pending/shift/04-approved.webp",
      "/images/portfolio/nothing-pending/shift/04-rejected.webp",
      "/images/portfolio/nothing-pending/shift/05-rulebook.webp",
      "/images/portfolio/nothing-pending/shift/06-shift-summary.webp",
      "/images/portfolio/nothing-pending/shift/07-mobile-menu.webp",
      "/images/portfolio/nothing-pending/shift/08-mobile-desk.webp",
      "/images/portfolio/nothing-pending/shift/09-mobile-rejected.webp",
      "/images/portfolio/nothing-pending/shift/10-last-train.webp",
      "/images/portfolio/nothing-pending/shift/11-mobile-train.webp",
      "/images/portfolio/nothing-pending/shift/12-radio-room.webp",
      "/images/portfolio/nothing-pending/shift/13-oren-lin.webp",
      "/images/portfolio/nothing-pending/shift/14-siding-nine.webp",
      "/images/portfolio/nothing-pending/shift/15-alba-vale.webp",
      "/images/portfolio/nothing-pending/shift/16-dawn.webp",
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
