import { defineRouting } from "next-intl/routing";

/**
 * English only at launch. Arabic is planned: to enable it, add "ar" to
 * `locales` and add `messages/ar.json`. Direction is handled by `localeDirection`.
 */
export const routing = defineRouting({
  locales: ["en"],
  defaultLocale: "en",
  // Clean URLs for the default locale (/about, not /en/about), matching the
  // current ghrghar.com URLs. Other locales get a prefix (/ar/about).
  localePrefix: "as-needed",
});

export type Locale = (typeof routing.locales)[number];

export const localeDirection: Record<string, "ltr" | "rtl"> = {
  en: "ltr",
  ar: "rtl",
};
