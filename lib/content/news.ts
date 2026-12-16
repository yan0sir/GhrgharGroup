import type { Article } from "./types";

// TODO(client): dates differ between the current news list and article pages;
// these use the list dates. Confirm before launch (brief §6.3).
export const articles: Article[] = [
  {
    slug: "badr-ghrghar-principal-managing-partner-at-ghrghar-group-prosperity-innovation-purpose",
    title:
      "Badr Ghrghar, Principal Managing Partner at Ghrghar Group: Prosperity, Innovation, Purpose",
    type: "press",
    date: "2025-11-15",
    source: "Forbes",
    image: {
      src: "/images/news/badr-ghrghar-forbes.jpg",
      alt: "Badr Ghrghar, Principal Managing Partner",
    },
  },
  {
    slug: "exclusive-mahmoud-ghrghar-ceo-of-ghrghar-group-is-blending-tradition-with-innovation-to-go-public",
    title:
      "Mahmoud Ghrghar, CEO of Ghrghar Group, is blending tradition with innovation to go public",
    type: "press",
    date: "2024-08-19",
    source: "Forbes",
    image: {
      src: "/images/news/mahmoud-ghrghar-forbes.jpg",
      alt: "Mahmoud Ghrghar, Chief Executive Officer",
    },
  },
  {
    slug: "ghrghar-group-and-alkorayef-sign-partnership-agreement-in-riyadh-saudi-arabia",
    title:
      "Ghargrow and Alkorayef sign partnership to bring pivot irrigation to Libya",
    type: "partnership",
    date: "2023-12-29",
    image: {
      src: "/images/news/ghargrow-alkorayef.jpg",
      alt: "Pivot irrigation system over a green field",
    },
  },
];

/** Newest first. */
export const latestArticles = (count: number) =>
  [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);
