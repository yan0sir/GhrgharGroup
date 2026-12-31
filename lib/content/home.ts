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

/** Mission and vision, each with its photo. */
export const purpose = [
  {
    ...values[0],
    image: { src: "/images/home/careers-flag-dubai.jpg", alt: "" },
    // Keeps the logo on the flag above the statement.
    raised: true,
  },
  {
    ...values[1],
    image: { src: "/images/home/value-vision.jpg", alt: "" },
  },
];

/** The four values themselves. */
export const coreValues = values.slice(2);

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
