import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { Suspense } from "react";
import {
  IndustriesExplorer,
  IndustriesExplorerFallback,
} from "@/components/sections";
import { Container, Eyebrow, Grid, Heading, Img, Text } from "@/components/ui";
import {
  companies,
  countries,
  countryBySlug,
  industries,
  industryBySlug,
} from "@/lib/content";
import { motion } from "@/lib/motion/attrs";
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
      <section {...motion.hero} className="bg-paper pt-10 md:pt-14">
        <Container>
          <Grid className="items-end gap-y-6">
            <div className="col-span-4 md:col-span-8 lg:col-span-8">
              <Eyebrow {...motion.reveal} className="mb-5">
                {t("eyebrow")}
              </Eyebrow>
              <Heading as="h1" size="display-xl">
                {t("title")}
              </Heading>
            </div>
            <Text
              {...motion.reveal}
              muted
              className="col-span-4 md:col-span-6 lg:col-span-4"
            >
              {t("intro")}
            </Text>
          </Grid>
          <Img
            src="/images/industries/hero.jpg"
            alt={t("heroAlt")}
            priority
            frameClassName="mt-12 aspect-[16/9] rounded-xs md:aspect-[21/9] lg:mt-16"
            sizes="(min-width: 1440px) 1360px, 100vw"
          />
        </Container>
      </section>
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
