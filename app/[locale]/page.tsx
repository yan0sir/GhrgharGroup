import { getTranslations } from "next-intl/server";
import { ChairmanMessage } from "@/components/home/ChairmanMessage";
import { CompanyReel } from "@/components/home/CompanyReel";
import { ExploreBand } from "@/components/home/ExploreBand";
import { HeroSequence } from "@/components/home/HeroSequence";
import { IndustriesGrid } from "@/components/home/IndustriesGrid";
import { Manifesto } from "@/components/home/Manifesto";
import { NewsletterBand } from "@/components/home/NewsletterBand";
import { NewsLedger } from "@/components/home/NewsLedger";
import { PurposeSequence } from "@/components/home/PurposeSequence";
import { TimeZones } from "@/components/home/TimeZones";
import { ValueStack } from "@/components/home/ValueStack";
import { MotionScope } from "@/components/layout";
import {
  companies,
  companyCards,
  coreValues,
  heroKeywords,
  heroStats,
  industries,
  latestArticles,
  purpose,
} from "@/lib/content";
import { routes } from "@/lib/site";

const featuredIndustries = [
  "hospitality",
  "real-estate",
  "logistics",
  "agriculture",
  "construction-cement",
];
// The reel shows every company: these first, then the rest.
const leadingCompanies = [
  "tripoli-hills",
  "ghrghar-towers",
  "ghrghar-construction",
  "acacus-restaurant",
  "ghargrow-agro-industries",
  "firststay",
  "ghrghar-logistics",
  "chateau-de-bouillon",
];
const reelCompanies = [
  ...new Set([...leadingCompanies, ...companies.map((c) => c.slug)]),
];

// Home page, laid out after varsity.vc. Content comes from lib/content and
// messages/en.json until Sanity (phase 4).
export default async function HomePage() {
  const t = await getTranslations("Home");

  return (
    <MotionScope>
      <HeroSequence
        headline={t("hero.headline")}
        statement={t("hero.statement")}
        image={{ src: "/images/home/hero-port.jpg", alt: t("hero.image") }}
        words={heroKeywords}
        stats={heroStats}
      />
      <Manifesto
        left={t("manifesto.left")}
        right={t("manifesto.right")}
        names={companies.map((c) => c.name)}
      />
      <ChairmanMessage
        eyebrow={t("chairman.eyebrow")}
        title={t("chairman.title")}
        quote={t.raw("chairman.quoteParts") as string[]}
        signOff={{
          name: t("chairman.name"),
          role: t("chairman.role"),
          portrait: {
            src: "/images/home/chairman.jpg",
            alt: t("chairman.imageAlt"),
          },
          signatureLabel: t("chairman.signature"),
        }}
        link={{ href: routes.leadership, label: t("chairman.link") }}
      />
      <PurposeSequence
        title={t("values.eyebrow")}
        items={purpose}
        link={{ href: routes.about, label: t("values.link") }}
      />
      <ValueStack values={coreValues} />
      <IndustriesGrid
        title={t("industries.heading")}
        all={{ href: routes.industries, label: t("industries.allIndustries") }}
        tiles={featuredIndustries.flatMap(
          (slug) => industries.find((i) => i.slug === slug) ?? [],
        )}
      />
      <CompanyReel
        title={t("reel.title")}
        companies={companyCards(reelCompanies)}
        labels={{
          reel: t("reel.label"),
          previous: t("reel.previous"),
          next: t("reel.next"),
        }}
      />
      <TimeZones
        lead={t("timeZones.lead")}
        title={t("timeZones.title")}
        cities={[
          {
            label: t("timeZones.cities.edinburgh"),
            timeZone: "Europe/London",
          },
          { label: t("timeZones.cities.paris"), timeZone: "Europe/Paris" },
          {
            label: t("timeZones.cities.dubai"),
            timeZone: "Asia/Dubai",
            hq: true,
          },
          { label: t("timeZones.cities.tripoli"), timeZone: "Africa/Tripoli" },
          { label: t("timeZones.cities.cairo"), timeZone: "Africa/Cairo" },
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
      <NewsLedger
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
