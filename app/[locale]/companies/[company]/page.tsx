import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import {
  CompanyRows,
  DetailHero,
  FactsPanel,
  Gallery,
  PartnersCta,
  SectionIntro,
  cardSizes,
} from "@/components/sections";
import {
  Button,
  Container,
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
  companyBySlug,
  countryBySlug,
  industryBySlug,
} from "@/lib/content";
import { motion } from "@/lib/motion/attrs";
import { MotionScope } from "@/components/layout";

export function generateStaticParams() {
  return companies.map((c) => ({ company: c.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/companies/[company]">): Promise<Metadata> {
  const company = companyBySlug[(await params).company];
  if (!company) return {};
  return { title: company.name, description: company.summary };
}

const displayUrl = (url: string) =>
  url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default async function CompanyPage({
  params,
}: PageProps<"/[locale]/companies/[company]">) {
  const company = companyBySlug[(await params).company];
  if (!company) notFound();

  const t = await getTranslations("Company");
  const tNav = await getTranslations("Nav");
  const industry = industryBySlug[company.industry];
  const country = company.country ? countryBySlug[company.country] : null;
  const [hero, ...gallery] = company.images;
  const siblings = companies.filter(
    (c) => c.industry === company.industry && c.slug !== company.slug,
  );
  const linkClass = "link-underline";

  return (
    <MotionScope>
      <DetailHero
        backHref="/industries#companies"
        backLabel={tNav("industries")}
        title={company.name}
        intro={company.summary}
        image={hero}
        morph={{ name: `company-${company.slug}`, sizes: cardSizes }}
        tags={
          <>
            <Link href={`/industries/${industry.slug}`} className="rounded-xs">
              <Tag active>{industry.name}</Tag>
            </Link>
            {country && <Tag>{country.short}</Tag>}
          </>
        }
      />

      <Section tone="paper" spacing="sm">
        <Container>
          <Grid className="gap-y-12">
            <div className="col-span-4 flex flex-col items-start gap-6 md:col-span-8 lg:col-span-7">
              <Heading size="display-md">
                {t("about", { company: company.name })}
              </Heading>
              {company.description.map((p) => (
                <Text {...motion.reveal} key={p} size="lg">
                  {p}
                </Text>
              ))}
              {company.website && (
                <Button
                  {...motion.reveal}
                  href={company.website}
                  variant="primary"
                  icon="arrow-up-right"
                >
                  {t("visit")}
                </Button>
              )}
            </div>
            <div className="col-span-4 md:col-span-6 lg:col-span-4 lg:col-start-9">
              <FactsPanel
                title={t("facts")}
                facts={[
                  {
                    label: t("industry"),
                    value: (
                      <Link
                        href={`/industries/${industry.slug}`}
                        className={linkClass}
                      >
                        {industry.name}
                      </Link>
                    ),
                  },
                  { label: t("hq"), value: company.hq },
                  {
                    label: t("phone"),
                    value: company.phones && (
                      <ul className="flex flex-col gap-1.5">
                        {company.phones.map(({ number, label }) => (
                          <li key={number}>
                            {label && `${label}: `}
                            <a
                              href={`tel:${number.replace(/\s/g, "")}`}
                              className={linkClass}
                              dir="ltr"
                            >
                              {number}
                            </a>
                          </li>
                        ))}
                      </ul>
                    ),
                  },
                  {
                    label: t("whatsapp"),
                    value: company.whatsapp && (
                      <a
                        href={`https://wa.me/${company.whatsapp.replace(/\D/g, "")}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                        dir="ltr"
                      >
                        {company.whatsapp}
                      </a>
                    ),
                  },
                  {
                    label: t("email"),
                    value: company.email && (
                      <a href={`mailto:${company.email}`} className={linkClass}>
                        {company.email}
                      </a>
                    ),
                  },
                  {
                    label: t("website"),
                    value: company.website && (
                      <a
                        href={company.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={linkClass}
                      >
                        {displayUrl(company.website)}
                      </a>
                    ),
                  },
                  {
                    label: t("social"),
                    value: company.social && (
                      <ul className="flex flex-wrap gap-x-6">
                        {company.social.map(({ platform, url }) => (
                          <li key={platform}>
                            <a
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group/social inline-flex items-center gap-2 py-2"
                            >
                              <Icon
                                name={platform}
                                className="size-5 transition-transform duration-500 ease-out-expo group-hover/social:-translate-y-0.5"
                              />
                              <span className="link-underline">
                                {t(`platforms.${platform}`)}
                              </span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    ),
                  },
                ]}
              />
            </div>
          </Grid>
        </Container>
      </Section>

      <Gallery title={t("gallery")} images={gallery} />

      <Section tone="cream" spacing="sm">
        <Container>
          <SectionIntro
            eyebrow={industry.name}
            heading={t("more", { industry: industry.name })}
            action={
              <Button href={`/industries/${industry.slug}`} variant="text">
                {t("viewIndustry", { industry: industry.name })}
              </Button>
            }
          />
          {siblings.length > 0 && (
            <div className="mt-12">
              <CompanyRows companies={siblings} />
            </div>
          )}
        </Container>
      </Section>

      <PartnersCta padTop />
    </MotionScope>
  );
}
