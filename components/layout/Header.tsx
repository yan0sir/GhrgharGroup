"use client";

import { useTranslations } from "next-intl";
import { Logo } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { mainNav, routes } from "@/lib/site";
import { Clocks, TodayDate } from "./Clocks";
import { NavLink } from "./NavLink";
import { SiteMenu } from "./SiteMenu";

/**
 * Varsity-style top bar: date and city clocks on the left, centred logo,
 * menu and a filled Contact button on the right. On desktop the menu links
 * sit in a row of their own underneath instead of behind the Menu button.
 * Always visible.
 */
export function Header() {
  const t = useTranslations("Header");
  const nav = useTranslations("Nav");

  return (
    <header className="sticky top-0 z-40 bg-paper text-ink">
      <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center gap-4 px-[var(--gutter)]">
        <div className="flex flex-col leading-tight">
          <TodayDate className="text-start" />
          <Clocks />
        </div>
        <Link href="/" aria-label={t("home")} className="justify-self-center">
          <Logo priority className="h-6 md:h-7" />
        </Link>
        <div className="flex items-center justify-end gap-3 md:gap-5">
          <div className="lg:hidden">
            <SiteMenu />
          </div>
          <Link
            href={routes.contact}
            className="hidden h-8 items-center bg-navy px-3 font-label text-label text-paper uppercase transition-colors duration-200 hover:bg-powder hover:text-ink active:scale-[0.97] sm:inline-flex"
          >
            {nav("contact")}
          </Link>
        </div>
      </div>
      <nav
        aria-label={t("mainNav")}
        className="hidden h-10 items-center justify-center border-t border-line px-[var(--gutter)] lg:flex"
      >
        <ul className="flex items-center gap-[clamp(1.25rem,0.2rem+2vw,2.5rem)]">
          {mainNav.map((key) => (
            <li key={key}>
              <NavLink
                href={routes[key]}
                className="relative inline-flex h-10 items-center font-label text-label uppercase opacity-70 transition-opacity duration-200 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-[0_50%] after:scale-x-0 after:bg-current after:transition-transform after:duration-300 hover:opacity-100 hover:after:scale-x-100 rtl:after:origin-[100%_50%]"
                activeClassName="opacity-100 after:scale-x-100"
              >
                {nav(key)}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
