/**
 * Site-wide settings. Moves to the Sanity `siteSettings` document in phase 4;
 * until then this is the single place to change them.
 */

export type NavKey =
  | "about"
  | "leadership"
  | "industries"
  | "globalPresence"
  | "sustainability"
  | "news"
  | "careers"
  | "partners"
  | "contact"
  | "privacy";

export const routes: Record<NavKey, string> = {
  about: "/about",
  leadership: "/leadership",
  industries: "/industries",
  globalPresence: "/global-presence",
  sustainability: "/sustainability",
  news: "/news",
  careers: "/careers",
  partners: "/partners",
  contact: "/contact",
  privacy: "/privacy-policy",
};

/** Main navigation, in order (brief §4). Contact is a separate button. */
export const mainNav: NavKey[] = [
  "about",
  "leadership",
  "industries",
  "globalPresence",
  "sustainability",
  "news",
  "careers",
];

/** Footer link columns. */
export const footerNav: { heading: "group" | "explore"; items: NavKey[] }[] = [
  {
    heading: "group",
    items: ["about", "leadership", "industries", "globalPresence"],
  },
  {
    heading: "explore",
    items: ["sustainability", "news", "careers", "partners"],
  },
];

/** Live clocks in the topbar. The first one is the only one shown on mobile. */
export const clocks = [
  { city: "Dubai", timeZone: "Asia/Dubai" },
  { city: "Tripoli", timeZone: "Africa/Tripoli" },
  { city: "Cairo", timeZone: "Africa/Cairo" },
  { city: "Edinburgh", timeZone: "Europe/London" },
  { city: "Paris", timeZone: "Europe/Paris" },
] as const;

export const headquarters = {
  lines: [
    "9th Floor, O14 Tower",
    "Marasi Drive, Business Bay",
    "Dubai, United Arab Emirates",
  ],
  mapUrl: "https://maps.app.goo.gl/drErB4W75P4W3paN9",
};

export const socials = [
  {
    name: "LinkedIn",
    icon: "linkedin",
    href: "https://www.linkedin.com/company/ghrghar-group/",
  },
  {
    name: "Instagram",
    icon: "instagram",
    href: "https://www.instagram.com/ghrghar_group/",
  },
  {
    name: "Facebook",
    icon: "facebook",
    href: "https://www.facebook.com/people/Ghrghar-Group-%D9%85%D8%AC%D9%85%D9%88%D8%B9%D8%A9-%D8%BA%D8%B1%D8%BA%D8%A7%D8%B1/61550116543838/",
  },
] as const;

/** Used as the deterministic first render of the footer year (updated in the browser). */
export const BUILD_YEAR = 2026;

/** Photo shown beside each link in the site menu. */
export const menuImages: Partial<Record<NavKey, string>> = {
  about: "/images/home/hero-port.jpg",
  leadership: "/images/home/chairman.jpg",
  industries: "/images/industries/hero.jpg",
  globalPresence: "/images/home/careers-flag-dubai.jpg",
  sustainability: "/images/industries/agriculture.jpg",
  news: "/images/news/ghargrow-alkorayef.jpg",
  careers: "/images/home/partners-handshake.jpg",
};
