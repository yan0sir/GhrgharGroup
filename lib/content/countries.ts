import type { Country } from "./types";

export const countries: Country[] = [
  {
    slug: "uae",
    name: "United Arab Emirates",
    short: "UAE",
    places: [{ name: "Dubai", lat: 25.2, lon: 55.27, hq: true }],
  },
  {
    slug: "libya",
    name: "Libya",
    short: "Libya",
    places: [
      { name: "Tripoli", lat: 32.89, lon: 13.19, label: "left" },
      { name: "Benghazi", lat: 32.12, lon: 20.09, label: "above" },
    ],
  },
  {
    slug: "egypt",
    name: "Egypt",
    short: "Egypt",
    places: [{ name: "Cairo", lat: 30.04, lon: 31.24 }],
  },
  {
    slug: "uk",
    name: "United Kingdom",
    short: "UK",
    places: [{ name: "Scotland", lat: 56.2, lon: -3.9 }],
  },
  {
    // TODO(client): exact town of Château De Bouillon; marker uses central France.
    slug: "france",
    name: "France",
    short: "France",
    places: [{ name: "France", lat: 46.8, lon: 2.4 }],
  },
];

export const countryBySlug = Object.fromEntries(
  countries.map((c) => [c.slug, c]),
) as Record<Country["slug"], Country>;
