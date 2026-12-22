import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { headquarters, mainNav, routes, socials } from "@/lib/site";
import { CurrentYear } from "./CurrentYear";
import { FooterWordmark } from "./FooterWordmark";

const small = "font-label text-label uppercase";
const link = `${small} transition-opacity duration-200 hover:opacity-55`;

/** Varsity-style footer: link lists, the full-width wordmark, legal line. */
export async function Footer() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");

  return (
    <footer className="bg-midnight text-paper">
      <div className="grid gap-10 px-(--gutter) pt-10 pb-8 md:grid-cols-3">
        <nav aria-label={t("footerNav")}>
          <ul className="flex flex-col gap-1.5">
            {[...mainNav, "partners" as const].map((key) => (
              <li key={key}>
                <Link href={routes[key]} className={link}>
                  {nav(key)}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-3 md:items-center md:text-center">
          <address className="text-small not-italic opacity-70">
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
            className={link}
          >
            {t("viewMap")}
          </a>
        </div>

        <ul className="flex flex-col gap-1.5 md:items-end">
          {socials.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className={link}
              >
                {s.name}
              </a>
            </li>
          ))}
          <li>
            <Link href={routes.contact} className={link}>
              {nav("contact")}
            </Link>
          </li>
        </ul>
      </div>

      <div className="px-(--gutter) text-gold">
        <FooterWordmark text="Ghrghar" />
      </div>

      <div className="flex flex-col gap-2 px-(--gutter) py-5 text-[0.6875rem] tracking-[0.06em] uppercase opacity-60 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href={routes.privacy}
          className="transition-opacity hover:opacity-60"
        >
          {nav("privacy")}
        </Link>
        <p>
          © <CurrentYear /> {t("rights")}
        </p>
      </div>
    </footer>
  );
}
