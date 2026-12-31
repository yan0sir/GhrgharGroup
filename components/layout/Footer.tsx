import { getTranslations } from "next-intl/server";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { headquarters, mainNav, routes, socials } from "@/lib/site";
import { CurrentYear } from "./CurrentYear";
import { FooterShell } from "./FooterShell";

const small = "font-label text-label uppercase";
const link = `${small} transition-opacity duration-200 hover:opacity-55`;

/**
 * Links in short columns, the logo, then the legal line: compact enough to
 * be seen whole on one screen.
 */
export async function Footer() {
  const t = await getTranslations("Footer");
  const nav = await getTranslations("Nav");

  return (
    <FooterShell>
      <div className="grid grid-cols-[1fr_auto] gap-x-6 gap-y-8 px-(--gutter) pt-8 md:grid-cols-[auto_1fr_auto] lg:grid-cols-3 lg:pt-10">
        <nav
          aria-label={t("footerNav")}
          className="max-md:col-span-2 max-md:grid max-md:grid-cols-subgrid"
        >
          <ul className="grid grid-flow-col grid-rows-[repeat(4,auto)] gap-x-6 gap-y-1.5 whitespace-nowrap max-md:col-span-2 max-md:grid-cols-subgrid md:w-fit md:grid-cols-[auto_auto] md:gap-x-10">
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

      <div>
        <div className="px-(--gutter) pt-[clamp(2rem,6svh,4rem)] pb-2">
          <Image
            src="/brand/logo-gold.svg"
            alt="Ghrghar Group"
            width={4006}
            height={634}
            className="mx-auto h-auto max-h-[20svh] w-full object-contain"
          />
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
      </div>
    </FooterShell>
  );
}
