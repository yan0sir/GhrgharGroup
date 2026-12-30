import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MotionScope } from "@/components/layout";
import { EnquiryForm, SplitHero } from "@/components/sections";
import { Button } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { industries, industriesWithCompanies } from "@/lib/content";
import { mailConfig } from "@/lib/enquiry/config";
import { motion } from "@/lib/motion/attrs";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Careers");
  return { title: t("title"), description: t("description") };
}

export default async function CareersPage() {
  const t = await getTranslations("Careers");
  const tHome = await getTranslations("Home.careers");
  const tForm = await getTranslations("Form.topics");

  return (
    <MotionScope>
      <SplitHero
        title={t("heading")}
        intro={t("intro")}
        image={{
          src: "/images/home/careers-flag-dubai.jpg",
          alt: tHome("imageAlt"),
        }}
        block="bg-powder text-ink"
      >
        <Button href="#apply">{t("cta")}</Button>
      </SplitHero>

      <section className="bg-paper pt-16 lg:pt-24">
        <h2
          {...motion.lines}
          className="px-(--gutter) font-display text-display-md uppercase"
        >
          {t("where")}
        </h2>
        <ul
          {...motion.stagger}
          className="mt-12 grid border-t border-line sm:grid-cols-2 lg:mt-16 lg:grid-cols-3"
        >
          {industriesWithCompanies().map((i) => (
            <li key={i.slug} className="border-b border-line sm:border-e">
              <Link
                href={`/industries/${i.slug}`}
                className="group/ind relative isolate flex h-full min-h-40 flex-col justify-between gap-8 px-(--gutter) py-6 focus-visible:-outline-offset-4"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-out-expo group-hover/ind:scale-y-100 group-focus-visible/ind:scale-y-100 motion-reduce:transition-none"
                />
                <span className="font-display text-[clamp(1.375rem,1.1rem+0.9vw,2rem)] leading-[1.05] uppercase">
                  {i.name}
                </span>
                <span className="text-small">
                  {t("count", { count: i.companies.length })}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="grid gap-8 bg-midnight px-(--gutter) section-y-sm text-paper lg:grid-cols-[5fr_7fr] lg:gap-20">
        <h2
          {...motion.lines}
          className="font-display text-display-md uppercase"
        >
          {t("roles")}
        </h2>
        <div {...motion.reveal} className="border-t-2 border-gold pt-6">
          <p className="font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] leading-tight">
            {t("empty")}
          </p>
          <p className="mt-4 max-w-[48ch] text-body-lg">{t("emptyBody")}</p>
        </div>
      </section>

      <section
        id="apply"
        className="grid scroll-mt-(--header-h) gap-12 bg-mist px-(--gutter) section-y-sm lg:grid-cols-[5fr_7fr] lg:gap-20"
      >
        <div>
          <h2
            {...motion.lines}
            className="font-display text-display-md uppercase"
          >
            {t("apply")}
          </h2>
          <p {...motion.reveal} className="mt-6 max-w-[42ch] text-body-lg">
            {t("applyBody")}
          </p>
        </div>
        <EnquiryForm
          kind="careers"
          open={mailConfig("careers") !== null}
          topics={[tForm("any"), ...industries.map((i) => i.name)]}
        />
      </section>
    </MotionScope>
  );
}
