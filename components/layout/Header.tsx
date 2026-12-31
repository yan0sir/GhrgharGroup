"use client";

import { useTranslations } from "next-intl";
import { useRef } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { mainNav, routes } from "@/lib/site";
import { NavLink } from "./NavLink";
import { SiteMenu } from "./SiteMenu";
import { useHeaderColor } from "./useHeaderColor";

/**
 * One row: the logo, the menu in the middle and a Contact button. It is
 * always visible: clear over the photo a page opens with, frosted over later
 * photos, and otherwise the colour of the section beneath it.
 */
export function Header() {
  const t = useTranslations("Header");
  const nav = useTranslations("Nav");
  const ref = useRef<HTMLElement>(null);
  const { background, dark, look } = useHeaderColor(ref);

  return (
    <header
      ref={ref}
      style={{ backgroundColor: background }}
      className={cn(
        "sticky top-0 z-40 transition-colors duration-500 ease-out",
        dark ? "text-paper" : "text-ink",
        look === "glass" && "backdrop-blur-lg",
      )}
    >
      {/* Shades the top of an opening photo so the menu stays readable. */}
      <div
        aria-hidden
        className={cn(
          "pointer-events-none absolute inset-x-0 top-0 -z-10 h-[190%] bg-linear-to-b from-midnight/75 via-midnight/60 via-35% to-transparent transition-opacity duration-500 ease-out",
          look !== "clear" && "opacity-0",
        )}
      />
      <div className="grid h-(--header-h) grid-cols-[1fr_auto] items-center gap-4 px-(--gutter) lg:grid-cols-[1fr_auto_1fr]">
        <Link
          href="/"
          aria-label={t("home")}
          className="justify-self-start py-2"
        >
          {/* The logo as a mask, so its colour can change with the header. */}
          <span
            aria-hidden
            className={cn(
              "block aspect-[4006/634] h-6 transition-colors duration-500 ease-out [mask:url(/brand/logo-gold.svg)_center/contain_no-repeat] md:h-7 lg:max-xl:h-6",
              dark ? "bg-paper" : "bg-navy",
            )}
          />
        </Link>
        <nav aria-label={t("mainNav")} className="hidden lg:block">
          <ul className="flex items-center gap-[clamp(0.75rem,3vw-1.15rem,2.25rem)]">
            {mainNav.map((key) => (
              <li key={key}>
                <NavLink
                  href={routes[key]}
                  className="relative inline-flex h-10 items-center font-label text-label whitespace-nowrap uppercase opacity-90 transition-opacity duration-200 after:absolute after:inset-x-0 after:bottom-1 after:h-0.5 after:origin-[0_50%] after:scale-x-0 after:bg-gold after:transition-transform after:duration-300 hover:opacity-100 hover:after:scale-x-100 rtl:after:origin-[100%_50%]"
                  activeClassName="opacity-100 after:scale-x-100"
                >
                  {nav(key)}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center justify-end gap-3 md:gap-5">
          <div className="lg:hidden">
            <SiteMenu />
          </div>
          <Link
            href={routes.contact}
            className={cn(
              "hidden h-9 items-center px-4 font-label text-label uppercase transition-colors duration-300 active:scale-[0.97] sm:inline-flex",
              dark
                ? "bg-gold text-ink hover:bg-paper"
                : "bg-navy text-paper hover:bg-gold hover:text-ink",
            )}
          >
            {nav("contact")}
          </Link>
        </div>
      </div>
    </header>
  );
}
