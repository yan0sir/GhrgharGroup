import { companies } from "./companies";
import { countryBySlug } from "./countries";
import { industries } from "./industries";

export * from "./companies";
export * from "./countries";
export * from "./home";
export * from "./industries";
export * from "./news";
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

/** Number of group companies per country. */
export function companyCountByCountry() {
  return companies.reduce<Record<string, number>>((acc, c) => {
    if (c.country) acc[c.country] = (acc[c.country] ?? 0) + 1;
    return acc;
  }, {});
}
