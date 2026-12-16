import { getTranslations } from "next-intl/server";
import { Button, Container, ListRow, Section, Tag } from "@/components/ui";
import { industriesWithCompanies } from "@/lib/content";
import { SectionIntro } from "./SectionIntro";
import { motion } from "@/lib/motion/attrs";

export async function IndustriesList() {
  const t = await getTranslations("Home.industries");
  const rows = industriesWithCompanies();

  return (
    <Section tone="cream">
      <Container>
        <SectionIntro
          eyebrow={t("eyebrow")}
          heading={t("heading")}
          intro={t("intro")}
          action={
            <Button href="/industries" variant="text">
              {t("viewAll")}
            </Button>
          }
        />
        <ul {...motion.stagger} className="mt-16 border-b border-line lg:mt-20">
          {rows.map((industry, i) => (
            <ListRow
              key={industry.slug}
              href={`/industries/${industry.slug}`}
              index={String(i + 1).padStart(2, "0")}
              title={industry.name}
              label={t("companies", { count: industry.companies.length })}
              description={industry.summary}
              meta={industry.countries.map((c) => (
                <Tag key={c}>{c}</Tag>
              ))}
              className="[&>a]:hover:bg-sand"
            />
          ))}
        </ul>
      </Container>
    </Section>
  );
}
