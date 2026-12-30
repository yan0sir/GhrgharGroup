import type { Stat, Value } from "./types";

export const stats: Stat[] = [
  {
    value: "6",
    label: "Countries",
    caption: "Across the Middle East, North Africa and Europe",
  },
  {
    value: "32",
    label: "Companies",
    caption: "Operating businesses across the group",
  },
  {
    value: "9",
    label: "Industries",
    caption: "From agriculture to digital solutions",
  },
  {
    value: "1992",
    label: "Founded",
    caption: "A family-led enterprise for three decades",
  },
];

// The three figures in the hero's coloured blocks.
export const heroStats: Stat[] = [
  {
    value: "6",
    label: "Countries",
    caption: "Across the Middle East, North Africa and Europe",
  },
  {
    value: "32",
    label: "Companies",
    caption: "Operating businesses across nine industries",
  },
  {
    value: "30+",
    label: "Years of experience",
    caption: "A family-led enterprise since 1992",
  },
];

// Condensed from ghrghar.com/about.
export const values: Value[] = [
  {
    key: "mission",
    title: "Mission",
    statement:
      "To drive sustainable growth and innovation, rooted in our cultural values and a commitment to excellence.",
  },
  {
    key: "vision",
    title: "Vision",
    statement:
      "To be a leading force in our industries, recognised for our values and for creating positive change.",
  },
  {
    key: "integrity",
    title: "Integrity",
    statement:
      "Transparency and trust in every interaction, with every partner.",
  },
  {
    key: "excellence",
    title: "Excellence",
    statement: "Products and services that consistently exceed expectations.",
  },
  {
    key: "innovation",
    title: "Innovation",
    statement: "Always looking for new ways to improve and advance.",
  },
  {
    key: "accountability",
    title: "Accountability",
    statement: "The philosophy that holds our values together.",
  },
];

/** The photo that stands for each value on the home page. */
const purposeImages: Record<string, string> = {
  mission: "/images/home/careers-flag-dubai.jpg",
  vision: "/images/home/value-vision.jpg",
  integrity: "/images/companies/general-trading-3.jpg",
  excellence: "/images/industries/manufacturing.jpg",
  innovation: "/images/home/value-innovation.jpg",
  accountability: "/images/companies/ghrghar-construction-1.jpg",
};
export const purpose = values.map((v) => ({
  ...v,
  image: { src: purposeImages[v.key], alt: "" },
  // Keeps the logo on the flag above the statement.
  raised: v.key === "mission",
}));

/**
 * Words on the hero chips (industries, places, values). The first six are
 * where the six menu tiles land as they shrink.
 */
export const heroKeywords = [
  "6 countries",
  "Real estate",
  "32 companies",
  "Agriculture",
  "30+ years",
  "Logistics",
  "Since 1992",
  "Cairo",
  "Hospitality",
  "Excellence",
  "Edinburgh",
  "Manufacturing",
  "Construction",
  "Innovation",
  "Benghazi",
  "Automotive",
  "Paris",
  "Trading",
  "Digital solutions",
  "Family-led",
  "Accountability",
  "Scotland",
  "Long term",
  "Six countries",
];
