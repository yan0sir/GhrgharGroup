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
    summary:
      "Badr Ghrghar spoke to Forbes about how the group is modernising its businesses, from agriculture to real estate.",
    body: [
      "Much of the interview is about water. As Managing Director of Ghargrow Agro-Industries, Badr Ghrghar leads the group's work on automated irrigation, which farmers can control from a phone or tablet. He puts the water savings at up to 45%.",
      "Ghargrow has also started using tractors and harvesters with built-in AI to produce more consistent crops, and is taking its expertise to neighbouring markets.",
      "In real estate, the group follows a principle set by its founder, Ismail Ghrghar: study a market closely, and invest for its long-term potential.",
      "Governance matters too. Each division has clear roles and responsibilities, so family members and outside managers work towards the same goals.",
    ],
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
    summary:
      "Forbes profiled Mahmoud Ghrghar on growing a family business, building homes in Libya and preparing the group for a public listing.",
    body: [
      "Housing in Libya is central to the story. Ghrghar Construction is developing Tajura Compound, with 470 homes, and Tripoli Hills, with 90 villas. A 14-storey commercial building is also planned for Nasr City in Egypt.",
      "Mahmoud Ghrghar joined the group in 2018 after studying mechanical engineering at the University of Strathclyde. The manufacturing plant had five engineers at the time. Its research and development team has since grown to 35 people, and the group now uses AI in its manufacturing.",
      "He also describes how the group works today: agile teams, and profit-sharing so that employees benefit when the business does well.",
      "At the time of the interview, the group's goal was to become a listed company by 2028.",
    ],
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
    summary:
      "Ghargrow is now the exclusive distributor of Aisco Solutions irrigation systems in Libya, after an agreement signed in Riyadh.",
    body: [
      "Aisco Solutions is a subsidiary of Alkorayef Group. The partnership brings its pivot irrigation systems to Libyan farms, where water is one of the biggest constraints on growing food.",
      "A pivot system moves in a circle around the field and controls how much water each area receives. Farmers can adjust settings, check water levels and follow crop growth from a single control panel.",
      "The aim is higher yields with less water, and a more sustainable future for agriculture in Libya.",
    ],
  },
];

/** Newest first. */
export const latestArticles = (count: number) =>
  [...articles].sort((a, b) => b.date.localeCompare(a.date)).slice(0, count);

export const articleBySlug = Object.fromEntries(
  articles.map((a) => [a.slug, a]),
) as Record<string, Article | undefined>;
