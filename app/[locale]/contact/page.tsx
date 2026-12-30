import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MotionScope } from "@/components/layout";
import { EnquiryForm } from "@/components/sections";
import { Button, Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { companies } from "@/lib/content";
import { mailConfig } from "@/lib/enquiry/config";
import { motion } from "@/lib/motion/attrs";
import { headquarters, socials } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Contact");
  return { title: t("title"), description: t("description") };
}

export default async function ContactPage() {
  const t = await getTranslations("Contact");
  const tForm = await getTranslations("Form.topics");
  const reachable = companies.filter((c) => c.phones || c.email);

  return (
    <MotionScope>
      <section
        {...motion.hero}
        className="grid lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[5fr_7fr]"
      >
        <div className="flex flex-col justify-between gap-16 bg-navy px-(--gutter) pt-12 pb-10 text-paper lg:pt-[clamp(2rem,7svh,5rem)]">
          <h1
            {...motion.lines}
            className="max-w-[8ch] font-display text-[clamp(2.75rem,1.7rem+4vw,5.5rem)] leading-[0.95] uppercase"
          >
            {t("heading")}
          </h1>
          <div
            {...motion.reveal}
            className="grid gap-10 border-t-2 border-gold pt-6 sm:grid-cols-2"
          >
            <div>
              <h2 className="text-small opacity-80">{t("headOffice")}</h2>
              <address className="mt-3 not-italic">
                {headquarters.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <Button
                href={headquarters.mapUrl}
                variant="text"
                className="mt-4"
              >
                {t("map")}
              </Button>
            </div>
            <div>
              <h2 className="text-small opacity-80">{t("follow")}</h2>
              <ul className="mt-2">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-3 py-1.5"
                    >
                      <Icon name={s.icon} className="size-5" />
                      <span className="link-underline">{s.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="flex flex-col justify-center bg-mist px-(--gutter) py-12 lg:px-16">
          <h2 className="mb-8 font-display text-[2rem] leading-tight">
            {t("form")}
          </h2>
          <EnquiryForm
            kind="contact"
            open={mailConfig("contact") !== null}
            topics={[
              tForm("general"),
              tForm("partnership"),
              tForm("press"),
              tForm("careers"),
            ]}
          />
        </div>
      </section>

      <section className="bg-paper pt-16 lg:pt-24">
        <div className="grid gap-6 px-(--gutter) lg:grid-cols-[7fr_5fr] lg:items-end">
          <h2
            {...motion.lines}
            className="max-w-[16ch] font-display text-display-md uppercase"
          >
            {t("companies")}
          </h2>
          <p {...motion.reveal} className="max-w-[42ch] text-body-lg">
            {t("companiesBody")}
          </p>
        </div>
        <ul className="mt-12 lg:mt-16">
          {reachable.map((c) => (
            <li
              key={c.slug}
              className="grid gap-x-8 gap-y-3 border-t border-line px-(--gutter) py-6 transition-colors duration-300 hover:bg-sand md:grid-cols-[5fr_3fr_4fr] md:items-center"
            >
              <h3 className="font-display text-[clamp(1.375rem,1.2rem+0.7vw,1.875rem)] leading-tight">
                <Link href={`/companies/${c.slug}`} className="link-underline">
                  {c.name}
                </Link>
              </h3>
              <p>
                {c.phones && (
                  <a
                    href={`tel:${c.phones[0].number.replace(/\s/g, "")}`}
                    className="link-underline"
                    dir="ltr"
                  >
                    {c.phones[0].number}
                  </a>
                )}
              </p>
              <p className="break-words">
                {c.email && (
                  <a href={`mailto:${c.email}`} className="link-underline">
                    {c.email}
                  </a>
                )}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </MotionScope>
  );
}
