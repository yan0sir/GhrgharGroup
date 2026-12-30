import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ExploreBand } from "@/components/home/ExploreBand";
import { MotionScope } from "@/components/layout";
import {
  EnquiryForm,
  FigureBand,
  SplitHero,
  StoryBand,
} from "@/components/sections";
import { Button } from "@/components/ui";
import { articles, heroStats } from "@/lib/content";
import { mailConfig } from "@/lib/enquiry/config";
import { motion } from "@/lib/motion/attrs";
import { routes } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Partners");
  return { title: t("title"), description: t("description") };
}

const story = articles.find((a) => a.type === "partnership")!;

export default async function PartnersPage() {
  const t = await getTranslations("Partners");
  const tNav = await getTranslations("Nav");
  const tHome = await getTranslations("Home.partners");
  const tForm = await getTranslations("Form.topics");
  const ways = t.raw("waysList") as { title: string; body: string }[];

  return (
    <MotionScope>
      <SplitHero
        title={t("heading")}
        intro={t("intro")}
        image={{
          src: "/images/home/partners-handshake.jpg",
          alt: tHome("imageAlt"),
        }}
        block="bg-midnight text-paper"
      >
        <Button href="#enquiry" variant="inverse">
          {t("cta")}
        </Button>
      </SplitHero>

      <section className="bg-mist pt-16 lg:pt-24">
        <h2
          {...motion.lines}
          className="px-(--gutter) font-display text-display-md uppercase"
        >
          {t("ways")}
        </h2>
        <ul {...motion.stagger} className="mt-12 lg:mt-16">
          {ways.map((w) => (
            <li
              key={w.title}
              className="group/way relative isolate grid items-baseline gap-x-6 gap-y-3 border-t border-line px-(--gutter) py-7 md:grid-cols-[7fr_5fr] lg:py-9"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-out-expo group-hover/way:scale-y-100 motion-reduce:transition-none"
              />
              <h3 className="font-display text-[clamp(1.625rem,1.2rem+1.7vw,2.75rem)] leading-none uppercase transition-transform duration-500 ease-out-expo group-hover/way:translate-x-3 rtl:group-hover/way:-translate-x-3">
                {w.title}
              </h3>
              <p className="max-w-[44ch]">{w.body}</p>
            </li>
          ))}
        </ul>
      </section>

      <FigureBand title={t("why")} stats={heroStats} />

      <StoryBand
        lead={<p className="text-body-lg">{t("caseLabel")}</p>}
        title={t("caseTitle")}
        body={t("caseBody")}
        link={{ href: `/news/${story.slug}`, label: t("caseLink") }}
        image={story.image}
        block="bg-paper text-ink"
      />

      <section
        id="enquiry"
        className="grid scroll-mt-(--header-h) gap-12 bg-mist px-(--gutter) section-y-sm lg:grid-cols-[5fr_7fr] lg:gap-20"
      >
        <div>
          <h2
            {...motion.lines}
            className="font-display text-display-md text-balance uppercase"
          >
            {t("enquiry")}
          </h2>
          <p {...motion.reveal} className="mt-6 max-w-[42ch] text-body-lg">
            {t("enquiryBody")}
          </p>
        </div>
        <EnquiryForm
          kind="partners"
          open={mailConfig("partners") !== null}
          topics={[
            tForm("distribution"),
            tForm("coInvestment"),
            tForm("supply"),
            tForm("government"),
          ]}
        />
      </section>

      <ExploreBand
        title={t("next")}
        items={[
          { href: routes.about, body: t("aboutBody"), label: tNav("about") },
          {
            href: routes.leadership,
            body: t("leadershipBody"),
            label: tNav("leadership"),
          },
          { href: routes.news, body: t("newsBody"), label: tNav("news") },
        ]}
      />
    </MotionScope>
  );
}
