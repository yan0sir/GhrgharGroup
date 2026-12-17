import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import {
  DetailHero,
  IndustriesExplorer,
  IndustriesExplorerFallback,
} from "@/components/sections";
import { Container } from "@/components/ui";
import {
  companies,
  countries,
  countryBySlug,
  industries,
  industryBySlug,
} from "@/lib/content";
import { MotionScope } from "@/components/layout";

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
    summary: c.summary,
    industry: c.industry,
    industryName: industryBySlug[c.industry].name,
    country: c.country,
    countryShort: c.country ? countryBySlug[c.country].short : undefined,
    city: c.city,
  })),
};

export default async function IndustriesPage() {
  const t = await getTranslations("Industries");

  return (
    <MotionScope>
      <DetailHero
        title={t("title")}
        intro={t("intro")}
        image={{ src: "/images/industries/hero.jpg", alt: t("heroAlt") }}
      />
      <section className="bg-paper section-y-sm">
        <Container>
          <Suspense fallback={<IndustriesExplorerFallback {...explorerData} />}>
            <IndustriesExplorer {...explorerData} />
          </Suspense>
        </Container>
      </section>
    </MotionScope>
  );
}
