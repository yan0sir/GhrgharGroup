import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import { MotionScope } from "@/components/layout";
import {
  DetailHero,
  IndustriesExplorer,
  IndustriesExplorerFallback,
  IndustryMosaic,
} from "@/components/sections";
import {
  companies,
  countries,
  countryBySlug,
  industries,
  industriesWithCompanies,
  industryBySlug,
} from "@/lib/content";
import { motion } from "@/lib/motion/attrs";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Industries");
  return { title: t("metaTitle"), description: t("metaDescription") };
}

// Plain, serialisable data for the client explorer.
const explorerData = {
  industries: industries.map(({ slug, name }) => ({ slug, name })),
  countries: countries.map(({ slug, short }) => ({ slug, short })),
  companies: companies.map((c) => ({
    slug: c.slug,
    name: c.name,
    industry: c.industry,
    country: c.country,
    meta: [
      industryBySlug[c.industry].name,
      c.city ?? (c.country && countryBySlug[c.country].short),
    ]
      .filter(Boolean)
      .join(", "),
    image: c.images[0],
  })),
};

export default async function IndustriesPage() {
  const t = await getTranslations("Industries");

  return (
    <MotionScope>
      <DetailHero
        title={t("title")}
        intro={t("intro")}
        image={{
          src: "/images/companies/ghrghar-logistics-1.jpg",
          alt: t("heroAlt"),
        }}
      />

      <section aria-label={t("title")} className="bg-paper px-2 pb-2">
        <IndustryMosaic
          items={industriesWithCompanies().map((i) => ({
            slug: i.slug,
            name: i.name,
            summary: i.summary,
            count: t("count", { count: i.companies.length }),
            image: i.image,
          }))}
        />
      </section>

      <section
        id="companies"
        className="scroll-mt-(--header-h) bg-paper px-(--gutter) section-y-sm"
      >
        <h2
          {...motion.lines}
          className="mb-10 font-display text-display-md uppercase lg:mb-14"
        >
          {t("companies")}
        </h2>
        <Suspense fallback={<IndustriesExplorerFallback {...explorerData} />}>
          <IndustriesExplorer {...explorerData} />
        </Suspense>
      </section>
    </MotionScope>
  );
}
