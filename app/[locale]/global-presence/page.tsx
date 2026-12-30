import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MotionScope } from "@/components/layout";
import {
  CompanyPhotoCard,
  GlobeHero,
  PartnersCta,
} from "@/components/sections";
import { Button } from "@/components/ui";
import { companies, countries, industryBySlug } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";
import { headquarters } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Presence");
  return { title: t("title"), description: t("description") };
}

const onGlobe = [
  { slug: "uae", lat: 24, lon: 54, timeZone: "Asia/Dubai" },
  { slug: "libya", lat: 27, lon: 17.5, timeZone: "Africa/Tripoli" },
  { slug: "egypt", lat: 26.6, lon: 29.6, timeZone: "Africa/Cairo" },
  { slug: "uk", lat: 54, lon: -2, timeZone: "Europe/London" },
  { slug: "france", lat: 46.6, lon: 2.4, timeZone: "Europe/Paris" },
].map((c) => {
  const { name, short } = countries.find((x) => x.slug === c.slug)!;
  return { ...c, name, label: short };
});

export default async function GlobalPresencePage() {
  const t = await getTranslations("Presence");

  return (
    <MotionScope>
      <GlobeHero
        title={t("heading")}
        intro={t("intro")}
        globeLabel={t("globe")}
        listLabel={t("pick")}
        countries={onGlobe}
      />

      <section className="bg-paper pt-16 lg:pt-24">
        <h2
          {...motion.lines}
          className="px-(--gutter) font-display text-display-md uppercase"
        >
          {t("countries")}
        </h2>
        <ul className="mt-12 lg:mt-16">
          {countries.map((c) => (
            <li
              key={c.slug}
              className="grid gap-x-8 gap-y-8 border-t border-line px-(--gutter) py-10 lg:grid-cols-[4fr_8fr] lg:py-14"
            >
              <h3
                {...motion.lines}
                className="font-display text-[clamp(1.75rem,1.2rem+2vw,3rem)] leading-none text-balance uppercase lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:self-start"
              >
                {c.name}
              </h3>
              <ul className="grid gap-x-5 gap-y-6 sm:grid-cols-2 xl:grid-cols-3">
                {companies
                  .filter((company) => company.country === c.slug)
                  .map((company) => (
                    <li key={company.slug} {...motion.wipe}>
                      <CompanyPhotoCard
                        slug={company.slug}
                        name={company.name}
                        meta={industryBySlug[company.industry].name}
                        image={company.images[0]}
                      />
                    </li>
                  ))}
              </ul>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid bg-midnight text-paper lg:grid-cols-[5fr_7fr]">
        <div className="flex flex-col justify-between gap-16 px-(--gutter) py-12 lg:py-16">
          <h2
            {...motion.lines}
            className="font-display text-display-md uppercase"
          >
            {t("headOffice")}
          </h2>
          <div {...motion.reveal} className="flex flex-col items-start gap-8">
            <address className="text-body-lg not-italic">
              {headquarters.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <Button href={headquarters.mapUrl} variant="inverse">
              {t("map")}
            </Button>
          </div>
        </div>
        <div
          {...motion.image}
          className="relative min-h-[24rem] overflow-hidden lg:min-h-[38rem]"
        >
          <div {...motion.pan} className="absolute inset-x-0 -inset-y-[9%]">
            <Image
              src="/images/home/careers-flag-dubai.jpg"
              alt={t("flagAlt")}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <PartnersCta padTop />
    </MotionScope>
  );
}
