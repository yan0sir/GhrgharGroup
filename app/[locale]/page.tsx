import { getTranslations } from "next-intl/server";
import { CompanyPortfolio } from "@/components/home/CompanyPortfolio";
import { ExploreBand } from "@/components/home/ExploreBand";
import { HeroSequence } from "@/components/home/HeroSequence";
import { Manifesto } from "@/components/home/Manifesto";
import { NewsletterBand } from "@/components/home/NewsletterBand";
import { NewsScatter } from "@/components/home/NewsScatter";
import { PeopleCross } from "@/components/home/PeopleCross";
import { Principles } from "@/components/home/Principles";
import { ValueStack } from "@/components/home/ValueStack";
import { MotionScope } from "@/components/layout";
import {
  companies,
  heroKeywords,
  industries,
  industryBySlug,
  latestArticles,
  values,
} from "@/lib/content";
import { routes } from "@/lib/site";

// Home page, laid out after varsity.vc. Content comes from lib/content and
// messages/en.json until Sanity (phase 4).
export default async function HomePage() {
  const t = await getTranslations("Home");
  const nav = await getTranslations("Nav");

  const tiles = (
    [
      "about",
      "industries",
      "leadership",
      "globalPresence",
      "news",
      "contact",
    ] as const
  ).map((key) => ({ href: routes[key], label: nav(key) }));

  return (
    <MotionScope>
      <HeroSequence
        headline={t("hero.headline")}
        statement={t("hero.statement")}
        image={{ src: "/images/home/hero-port.jpg", alt: t("hero.image") }}
        tiles={tiles}
        words={heroKeywords}
      />
      <Manifesto
        left={t("manifesto.left")}
        right={t("manifesto.right")}
        names={companies.map((c) => c.name)}
      />
      <Principles
        title={t("story.title")}
        paragraphs={t.raw("story.paragraphs") as string[]}
        link={{ href: routes.about, label: t("story.link") }}
      />
      <ValueStack
        values={values.filter((v) =>
          ["integrity", "excellence", "innovation", "accountability"].includes(
            v.key,
          ),
        )}
      />
      <CompanyPortfolio
        title={t("portfolio.title")}
        rows={companies.map((c) => ({
          slug: c.slug,
          name: c.name,
          industry: c.industry,
          industryName: industryBySlug[c.industry]?.name ?? "",
          summary: c.summary,
        }))}
        industries={industries.map((i) => ({ slug: i.slug, name: i.name }))}
        labels={{
          filter: t("portfolio.filter"),
          all: t("portfolio.all"),
          view: t("portfolio.view"),
        }}
      />
      <PeopleCross
        title={t("people.title")}
        tiles={[
          {
            href: routes.leadership,
            name: t("people.chairmanName"),
            role: t("people.chairmanRole"),
            image: {
              src: "/images/home/chairman.jpg",
              alt: t("chairman.imageAlt"),
            },
          },
          {
            href: routes.globalPresence,
            name: t("people.dubaiName"),
            role: t("people.dubaiRole"),
            image: {
              src: "/images/home/careers-flag-dubai.jpg",
              alt: t("people.dubaiAlt"),
            },
          },
          {
            href: "/companies/tripoli-hills",
            name: t("people.tripoliName"),
            role: t("people.tripoliRole"),
            image: {
              src: "/images/companies/tripoli-hills-1.jpg",
              alt: t("people.tripoliAlt"),
            },
          },
          {
            href: "/companies/lodge-hill-farms",
            name: t("people.scotlandName"),
            role: t("people.scotlandRole"),
            image: {
              src: "/images/companies/lodge-hill-farms-1.jpg",
              alt: t("people.scotlandAlt"),
            },
          },
        ]}
      />
      <ExploreBand
        title={t("explore.title")}
        items={[
          {
            href: routes.partners,
            body: t("explore.partners"),
            label: t("explore.partnersLabel"),
          },
          {
            href: routes.careers,
            body: t("explore.careers"),
            label: t("explore.careersLabel"),
          },
          {
            href: routes.sustainability,
            body: t("explore.sustainability"),
            label: t("explore.sustainabilityLabel"),
          },
        ]}
      />
      <NewsScatter
        title={t("news.title")}
        articles={latestArticles(3)}
        typeLabel={(type) => t(`news.types.${type}`)}
        all={{ href: routes.news, label: t("news.viewAll") }}
      />
      <NewsletterBand
        title={t("newsletter.title")}
        image={{
          src: "/images/home/partners-handshake.jpg",
          alt: t("partners.imageAlt"),
        }}
      />
    </MotionScope>
  );
}
