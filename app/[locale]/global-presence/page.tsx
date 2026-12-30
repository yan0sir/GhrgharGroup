import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { MotionScope } from "@/components/layout";
import { LocalTime, PartnersCta, PresenceMap } from "@/components/sections";
import { Button } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { companies, countries, type CountrySlug } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";
import { headquarters } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Presence");
  return { title: t("title"), description: t("description") };
}

const timeZones: Record<CountrySlug, string> = {
  uae: "Asia/Dubai",
  libya: "Africa/Tripoli",
  egypt: "Africa/Cairo",
  uk: "Europe/London",
  france: "Europe/Paris",
};

export default async function GlobalPresencePage() {
  const t = await getTranslations("Presence");
  const tHome = await getTranslations("Home.presence");

  return (
    <MotionScope>
      <section
        {...motion.hero}
        className="grid bg-paper lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[5fr_7fr]"
      >
        <div className="flex flex-col justify-between gap-12 bg-gold px-(--gutter) pt-12 pb-10 text-ink lg:pt-[clamp(2rem,7svh,5rem)]">
          <h1
            {...motion.lines}
            className="font-display text-[clamp(2.5rem,1.6rem+3.2vw,4.75rem)] leading-[0.95] uppercase"
          >
            {t("heading")}
          </h1>
          <p {...motion.reveal} className="max-w-[36ch] text-body-lg">
            {t("intro")}
          </p>
        </div>
        <div
          {...motion.reveal}
          className="flex items-center px-(--gutter) py-10"
        >
          <PresenceMap label={tHome("mapLabel")} />
        </div>
      </section>

      <section className="bg-mist pt-16 lg:pt-24">
        <h2
          {...motion.lines}
          className="px-(--gutter) font-display text-display-md uppercase"
        >
          {t("countries")}
        </h2>
        <ul className="mt-12 border-b border-line lg:mt-16">
          {countries.map((c) => (
            <li
              key={c.slug}
              className="group/country relative isolate grid gap-x-8 gap-y-6 border-t border-line px-(--gutter) py-8 md:grid-cols-[5fr_2fr_5fr] lg:py-10"
            >
              <span
                aria-hidden
                className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-sand transition-transform duration-500 ease-out-expo group-hover/country:scale-y-100 motion-reduce:transition-none"
              />
              <h3 className="font-display text-[clamp(1.75rem,1.2rem+2vw,3rem)] leading-none text-balance uppercase">
                {c.name}
              </h3>
              <dl>
                <dt className="text-small opacity-75">{t("localTime")}</dt>
                <dd className="mt-1 text-body-lg">
                  <LocalTime timeZone={timeZones[c.slug]} />
                </dd>
              </dl>
              <ul className="flex flex-col items-start gap-2">
                {companies
                  .filter((company) => company.country === c.slug)
                  .map((company) => (
                    <li key={company.slug}>
                      <Link
                        href={`/companies/${company.slug}`}
                        className="link-underline"
                      >
                        {company.name}
                        {company.city && `, ${company.city}`}
                      </Link>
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
          <Image
            src="/images/home/careers-flag-dubai.jpg"
            alt={t("flagAlt")}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <PartnersCta padTop />
    </MotionScope>
  );
}
