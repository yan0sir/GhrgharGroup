import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ExploreBand } from "@/components/home/ExploreBand";
import { MotionScope } from "@/components/layout";
import { DetailHero, PillarList, StoryBand } from "@/components/sections";
import { articles, pillars } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";
import { routes } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Sustainability");
  return { title: t("title"), description: t("description") };
}

const story = articles.find((a) => a.slug.startsWith("badr-ghrghar"))!;

export default async function SustainabilityPage() {
  const t = await getTranslations("Sustainability");
  const tNav = await getTranslations("Nav");

  return (
    <MotionScope>
      <DetailHero
        title={t("heading")}
        intro={t("intro")}
        image={{ src: "/images/home/field-tree.jpg", alt: t("imageAlt") }}
      />

      <section className="bg-paper">
        <h2
          {...motion.lines}
          className="px-(--gutter) pb-12 font-display text-display-md uppercase"
        >
          {t("pillars")}
        </h2>
        <PillarList pillars={pillars} />
      </section>

      <StoryBand
        lead={
          <p className="font-display text-[clamp(5rem,3rem+7vw,10rem)] leading-[0.85]">
            <span className="mb-3 block font-sans text-body-lg">
              {t("caseUpTo")}
            </span>
            {t("caseFigure")}
          </p>
        }
        title={t("caseTitle")}
        body={t("caseBody")}
        link={{ href: `/news/${story.slug}`, label: t("caseLink") }}
        image={{
          src: "/images/news/ghargrow-alkorayef.jpg",
          alt: t("caseAlt"),
        }}
        block="bg-paper text-ink"
      />

      <ExploreBand
        title={t("next")}
        items={[
          {
            href: routes.partners,
            body: t("partnersBody"),
            label: tNav("partners"),
          },
          {
            href: routes.careers,
            body: t("careersBody"),
            label: tNav("careers"),
          },
          {
            href: "/industries/agriculture",
            body: t("agricultureBody"),
            label: t("agricultureLabel"),
          },
        ]}
      />
    </MotionScope>
  );
}
