import { companies } from "./companies";
import { countryBySlug } from "./countries";
import { industries } from "./industries";
import type { ImageRef } from "./types";

export * from "./about";
export * from "./companies";
export * from "./countries";
export * from "./home";
export * from "./industries";
export * from "./leadership";
export * from "./news";
export * from "./privacy";
export * from "./sustainability";
export * from "./types";

/** Industries with their companies and the countries they operate in. */
export function industriesWithCompanies() {
  return industries.map((industry) => {
    const list = companies.filter((c) => c.industry === industry.slug);
    const countryNames = [
      ...new Set(
        list.flatMap((c) =>
          c.country ? [countryBySlug[c.country].short] : [],
        ),
      ),
    ];
    return { ...industry, companies: list, countries: countryNames };
  });
}

export type CompanyCard = {
  slug: string;
  name: string;
  summary: string;
  industry: string;
  place?: string;
  image: ImageRef;
};

/** The given companies, in that order, with what a photo card needs. */
export function companyCards(slugs: string[]): CompanyCard[] {
  return slugs.flatMap((slug) => {
    const c = companies.find((company) => company.slug === slug);
    if (!c) return [];
    return {
      slug: c.slug,
      name: c.name,
      summary: c.summary,
      industry: industries.find((i) => i.slug === c.industry)?.name ?? "",
      place: c.city ?? (c.country ? countryBySlug[c.country].name : undefined),
      image: c.images[0],
    };
  });
}

/** Number of group companies per country. */
export function companyCountByCountry() {
  return companies.reduce<Record<string, number>>((acc, c) => {
    if (c.country) acc[c.country] = (acc[c.country] ?? 0) + 1;
    return acc;
  }, {});
}

/**
 * Industry gallery: up to `count` images from its companies, taking one from
 * each company in turn and skipping the industry's hero image.
 */
export function industryGallery(slug: string, count = 4) {
  const industry = industries.find((i) => i.slug === slug);
  const sets = companies
    .filter((c) => c.industry === slug)
    .map((c) => c.images);
  const depth = Math.max(0, ...sets.map((s) => s.length));
  const interleaved = Array.from({ length: depth }, (_, i) =>
    sets.flatMap((s) => s[i] ?? []),
  );
  return interleaved
    .flat()
    .filter((img) => img.src !== industry?.image.src)
    .slice(0, count);
}
