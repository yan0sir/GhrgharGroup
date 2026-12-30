import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import {
  CompanyRows,
  DetailHero,
  Gallery,
  SectionIntro,
  tileSizes,
} from "@/components/sections";
import {
  Container,
  Eyebrow,
  Grid,
  Heading,
  Icon,
  Section,
  Tag,
  Text,
} from "@/components/ui";
import { Link } from "@/i18n/navigation";
import {
  companies,
  countryBySlug,
  industries,
  industryBySlug,
  industryGallery,
} from "@/lib/content";
import { motion } from "@/lib/motion/attrs";
import { MotionScope } from "@/components/layout";

export function generateStaticParams() {
  return industries.map((i) => ({ industry: i.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/industries/[industry]">): Promise<Metadata> {
  const industry = industryBySlug[(await params).industry];
  if (!industry) return {};
  return { title: industry.name, description: industry.intro };
}

export default async function IndustryPage({
  params,
}: PageProps<"/[locale]/industries/[industry]">) {
  const industry = industryBySlug[(await params).industry];
  if (!industry) notFound();

  const t = await getTranslations("Industry");
  const tNav = await getTranslations("Nav");
  const list = companies.filter((c) => c.industry === industry.slug);
  const countryNames = [
    ...new Set(
      list.flatMap((c) => (c.country ? [countryBySlug[c.country].short] : [])),
    ),
  ];
  const index = industries.findIndex((i) => i.slug === industry.slug);
  const next = industries[(index + 1) % industries.length];

  return (
    <MotionScope>
      <DetailHero
        backHref="/industries"
        backLabel={tNav("industries")}
        title={industry.name}
        intro={industry.intro}
        image={industry.image}
        morph={{ name: `industry-${industry.slug}`, sizes: tileSizes }}
        tags={
          <>
            <Tag active>{t("count", { count: list.length })}</Tag>
            {countryNames.map((c) => (
              <Tag key={c}>{c}</Tag>
            ))}
          </>
        }
      />

      <Section tone="cream" spacing="sm">
        <Container>
          <SectionIntro
            eyebrow={t("companies")}
            heading={t("companiesIn", { industry: industry.name })}
          />
          <div className="mt-12">
            <CompanyRows companies={list} />
          </div>
        </Container>
      </Section>

      <Section tone="paper">
        <Container>
          <Grid className="gap-y-10">
            <div className="col-span-4 md:col-span-8 lg:col-span-5">
              <Eyebrow {...motion.reveal} className="mb-5">
                {industry.name}
              </Eyebrow>
              <Heading size="display-md">{t("capabilities")}</Heading>
            </div>
            <ul
              {...motion.stagger}
              className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7"
            >
              {industry.capabilities.map((c) => (
                <li
                  key={c}
                  className="flex items-baseline gap-4 border-t border-line py-4 text-body-lg last:border-b"
                >
                  <span
                    aria-hidden
                    className="size-1.5 shrink-0 translate-y-[-0.2em] bg-navy"
                  />
                  {c}
                </li>
              ))}
            </ul>
          </Grid>
          <div
            {...motion.stagger}
            className="mt-20 grid gap-10 md:grid-cols-3 md:gap-6 lg:mt-28"
          >
            {industry.pillars.map((p, i) => (
              <div
                key={p.title}
                className="flex flex-col gap-4 border-t border-ink pt-6"
              >
                <span className="font-label text-label tabular-nums opacity-50">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="font-display text-h3 uppercase">{p.title}</h3>
                <Text muted>{p.body}</Text>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      <Gallery title={t("gallery")} images={industryGallery(industry.slug)} />

      <Link
        href={`/industries/${next.slug}`}
        className="group/next block bg-navy text-paper transition-colors hover:bg-ink"
      >
        <Container
          {...motion.reveal}
          className="flex items-end justify-between gap-6 py-16 md:py-24"
        >
          <div>
            <p className="mb-4 font-label text-label uppercase opacity-70">
              {t("next")}
            </p>
            <p className="font-display text-display-lg uppercase max-sm:text-[2.125rem]">
              {next.name}
            </p>
          </div>
          <Icon
            name="arrow-right"
            className="size-8 shrink-0 transition-transform group-hover/next:translate-x-2 md:size-12 rtl:-scale-x-100"
          />
        </Container>
      </Link>
    </MotionScope>
  );
}
