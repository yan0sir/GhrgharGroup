"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button, Logo } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { mainNav, routes } from "@/lib/site";
import { Clocks, TodayDate } from "./Clocks";
import { MobileMenu } from "./MobileMenu";
import { NavLink } from "./NavLink";

/**
 * Two-row header (Varsity-style):
 * 1. clocks · centred logo · date + Contact (+ Menu below lg)
 * 2. main navigation spread across the width (lg and up)
 * Hides when scrolling down, comes back when scrolling up.
 */
export function Header() {
  const t = useTranslations("Header");
  const nav = useTranslations("Nav");
  const ref = useRef<HTMLElement>(null);
  const [hidden, setHidden] = useState(false);

  useEffect(() => {
    let lastY = window.scrollY;
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastY;
        const focusInside = ref.current?.contains(document.activeElement);
        if (y < 120 || delta < -4 || focusInside) setHidden(false);
        else if (delta > 4) setHidden(true);
        lastY = y;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <header
      ref={ref}
      onFocus={() => setHidden(false)}
      className={cn(
        "sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm transition-transform duration-300 ease-out-expo",
        hidden && "-translate-y-full",
      )}
    >
      <div className="container-site grid h-16 grid-cols-[1fr_auto_1fr] items-center gap-4">
        <Clocks />
        <Link href="/" aria-label={t("home")} className="justify-self-center">
          <Logo priority className="h-7 md:h-8" />
        </Link>
        <div className="flex items-center justify-end gap-6">
          <TodayDate className="hidden xl:inline" />
          <Button
            href={routes.contact}
            className="hidden px-4 py-2.5 sm:inline-flex"
          >
            {nav("contact")}
          </Button>
          <MobileMenu />
        </div>
      </div>

      <nav
        aria-label={t("mainNav")}
        className="hidden border-t border-line lg:block"
      >
        <ul className="container-site flex h-11 items-center justify-between">
          {mainNav.map((key) => (
            <li key={key}>
              <NavLink
                href={routes[key]}
                className="font-label text-label uppercase underline-offset-[6px] transition-opacity hover:opacity-60"
                activeClassName="underline decoration-1"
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
