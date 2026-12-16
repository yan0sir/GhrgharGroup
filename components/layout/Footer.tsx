import { getTranslations } from "next-intl/server";
import { Button, Container, Icon, Logo } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { footerNav, headquarters, routes, socials } from "@/lib/site";
import { CurrentYear } from "./CurrentYear";

const heading = "mb-5 font-label text-label uppercase opacity-60";
const link = "link-underline";
const iconLink =
  "inline-flex transition-[opacity,transform] duration-200 hover:-translate-y-0.5 hover:opacity-70";

export async function Footer() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");

  return (
    <footer className="bg-navy text-paper">
      <Container className="section-y-sm">
        <div className="grid gap-12 md:grid-cols-8 lg:grid-cols-12">
          <div className="flex flex-col items-start gap-6 md:col-span-8 lg:col-span-4">
            <Logo tone="paper" className="h-9" />
            <p className="max-w-[36ch] text-small opacity-80">{t("tagline")}</p>
            <Button
              href={routes.contact}
              variant="inverse"
              icon="arrow-up-right"
            >
              {t("getInTouch")}
            </Button>
          </div>

          <nav
            aria-label={t("footerNav")}
            className="grid grid-cols-2 gap-8 md:col-span-4 lg:col-span-4 lg:col-start-6"
          >
            {footerNav.map((col) => (
              <div key={col.heading}>
                <h2 className={heading}>{t(col.heading)}</h2>
                <ul className="flex flex-col gap-3 text-small">
                  {col.items.map((key) => (
                    <li key={key}>
                      <Link href={routes[key]} className={link}>
                        {nav(key)}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <div className="flex flex-col gap-8 md:col-span-4 lg:col-span-3 lg:col-start-10">
            <div>
              <h2 className={heading}>{t("headquarters")}</h2>
              <address className="text-small not-italic">
                {headquarters.lines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>
              <a
                href={headquarters.mapUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`mt-3 inline-flex items-center gap-1.5 font-label text-label uppercase ${link}`}
              >
                {t("viewMap")}
                <Icon
                  name="arrow-up-right"
                  className="size-3.5 rtl:-scale-x-100"
                />
              </a>
            </div>
            <div>
              <h2 className={heading}>{t("follow")}</h2>
              <ul className="flex gap-5">
                {socials.map((s) => (
                  <li key={s.name}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={iconLink}
                    >
                      <Icon name={s.icon} label={s.name} className="size-5" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-3 border-t border-paper/20 pt-6 font-label text-label uppercase opacity-70 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {t("rights")}
          </p>
          <Link href={routes.privacy} className={link}>
            {nav("privacy")}
          </Link>
        </div>
      </Container>
    </footer>
  );
}
