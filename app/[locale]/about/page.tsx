import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { ExploreBand } from "@/components/home/ExploreBand";
import { GroupPurpose } from "@/components/home/GroupPurpose";
import { MotionScope } from "@/components/layout";
import { DetailHero, FigureBand } from "@/components/sections";
import { milestones, stats, values } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";
import { routes } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("About");
  return { title: t("title"), description: t("description") };
}

const isStatement = (key: string) => key === "mission" || key === "vision";

export default async function AboutPage() {
  const t = await getTranslations("About");
  const tNav = await getTranslations("Nav");
  const tHome = await getTranslations("Home");

  return (
    <MotionScope>
      <DetailHero
        title={t("heading")}
        image={{ src: "/images/home/hero-port.jpg", alt: t("imageAlt") }}
      />

      <section className="bg-paper px-(--gutter) section-y">
        <div className="grid gap-10 lg:grid-cols-[8fr_4fr] lg:items-end lg:gap-20">
          <p
            {...motion.lines}
            className="max-w-[26ch] font-display text-[clamp(1.75rem,1.2rem+2.2vw,3.25rem)] leading-[1.15] text-pretty"
          >
            {t("story")}
          </p>
          <p {...motion.reveal} className="max-w-[44ch] text-body-lg">
            {t("storyMore")}
          </p>
        </div>
      </section>

      <section className="bg-sand px-(--gutter) section-y-sm">
        <h2
          {...motion.lines}
          className="font-display text-display-md uppercase"
        >
          {t("timeline")}
        </h2>
        <div
          {...motion.draw}
          aria-hidden
          className="mt-14 h-0.5 origin-left bg-gold max-lg:hidden lg:mt-24 rtl:origin-right"
        />
        <ol
          {...motion.stagger}
          className="grid gap-y-12 max-lg:mt-14 md:grid-cols-2 lg:grid-cols-4"
        >
          {milestones.map((m) => (
            <li
              key={m.year}
              className="border-gold pe-8 pt-6 max-lg:border-t-2"
            >
              <p className="font-display text-[clamp(3.25rem,2.4rem+2.6vw,5rem)] leading-none text-navy">
                {m.year}
              </p>
              <h3 className="mt-8 font-display text-[1.5rem] leading-tight">
                {m.title}
              </h3>
              <p className="mt-3 max-w-[36ch]">{m.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <GroupPurpose
        title={t("purpose")}
        statements={values.filter((v) => isStatement(v.key))}
        values={values.filter((v) => !isStatement(v.key))}
        link={{ href: routes.leadership, label: t("leadershipLink") }}
        image={{
          src: "/images/home/careers-flag-dubai.jpg",
          alt: tHome("values.cardAlt"),
        }}
      />

      <FigureBand title={t("figures")} stats={stats} />

      <ExploreBand
        title={t("next")}
        items={[
          {
            href: routes.leadership,
            body: t("leadershipBody"),
            label: tNav("leadership"),
          },
          {
            href: routes.globalPresence,
            body: t("presenceBody"),
            label: tNav("globalPresence"),
          },
          {
            href: routes.partners,
            body: t("partnersBody"),
            label: tNav("partners"),
          },
        ]}
      />
    </MotionScope>
  );
}
