/**
 * Content types. They mirror the Sanity schemas planned for phase 4
 * (docs/IMPLEMENTATION-PLAN.md), so swapping the static data in this folder
 * for GROQ queries only changes where the data comes from.
 */

export type CountrySlug = "uae" | "libya" | "egypt" | "uk" | "france";

export type Country = {
  slug: CountrySlug;
  name: string;
  /** Short label for tags, e.g. "UAE". */
  short: string;
  /** Places shown on the presence map, with real coordinates. */
  places: {
    name: string;
    lat: number;
    lon: number;
    hq?: boolean;
    /** Map label side when the default (right) would collide. */
    label?: "left" | "above";
  }[];
};

export type ImageRef = { src: string; alt: string };

export type Industry = {
  slug: string;
  name: string;
  /** One line for list rows. */
  summary: string;
  /** Opening paragraph on the industry page. */
  intro: string;
  image: ImageRef;
  /** Short bullet list ("solutions" on the current site). */
  capabilities: string[];
  /** Three short columns: expertise, partnerships, services. */
  pillars: { title: string; body: string }[];
};

export type SocialPlatform = "facebook" | "instagram" | "linkedin" | "tiktok";

export type Company = {
  slug: string;
  name: string;
  industry: Industry["slug"];
  /** null = not stated on the current site (open question for the client). */
  country: CountrySlug | null;
  city?: string;
  /** One line for list rows. */
  summary: string;
  /** Paragraphs for the company page. */
  description: string[];
  /** Head office as written on the current site. */
  hq?: string;
  /** Main number first; the label says which office it reaches. */
  phones?: { number: string; label?: string }[];
  email?: string;
  website?: string;
  /** Number that takes WhatsApp messages. */
  whatsapp?: string;
  social?: { platform: SocialPlatform; url: string }[];
  /** First image is the hero; the rest form the gallery. */
  images: ImageRef[];
};

export type ArticleType = "press" | "partnership" | "announcement";

export type Article = {
  slug: string;
  title: string;
  type: ArticleType;
  /** ISO date. */
  date: string;
  source?: string;
  image: ImageRef;
  /** One or two sentences, set large under the headline. */
  summary: string;
  body: string[];
};

export type Value = {
  key: string;
  title: string;
  statement: string;
};

export type Stat = { value: string; label: string; caption: string };
