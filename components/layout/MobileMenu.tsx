"use client";

import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Button, Icon, Logo } from "@/components/ui";
import { Link, usePathname } from "@/i18n/navigation";
import { headquarters, mainNav, routes, socials } from "@/lib/site";
import { NavLink } from "./NavLink";

/**
 * Full-screen menu for small screens. Uses the native <dialog> element, which
 * gives focus trapping, Esc to close and an inert background for free.
 */
export function MobileMenu() {
  const t = useTranslations("Header");
  const nav = useTranslations("Nav");
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  const close = () => dialog.current?.close();

  // Close when the route changes (e.g. browser back while open).
  useEffect(() => {
    close();
  }, [pathname]);

  // Lock page scroll while open.
  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    return () => {
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <button
        type="button"
        onClick={() => {
          dialog.current?.showModal();
          setOpen(true);
        }}
        aria-haspopup="dialog"
        aria-expanded={open}
        className="-me-2 inline-flex items-center gap-2 p-2 font-label text-label uppercase lg:hidden"
      >
        <span className="sr-only sm:not-sr-only">{t("openMenu")}</span>
        <Icon name="menu" className="size-5" />
      </button>

      <dialog
        ref={dialog}
        aria-label={t("menuLabel")}
        onClose={() => setOpen(false)}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-forest p-0 text-paper backdrop:bg-ink/50 lg:hidden"
      >
        <div className="container-site flex min-h-full flex-col">
          <div className="flex h-16 items-center justify-between border-b border-paper/20">
            <Link href="/" onClick={close} aria-label={t("home")}>
              <Logo tone="paper" className="h-7" />
            </Link>
            <button
              type="button"
              onClick={close}
              className="-me-2 inline-flex items-center gap-2 p-2 font-label text-label uppercase"
            >
              <span>{t("closeMenu")}</span>
              <Icon name="close" className="size-5" />
            </button>
          </div>

          <nav aria-label={t("mainNav")} className="flex-1 py-8">
            <ul className="flex flex-col">
              {mainNav.map((key) => (
                <li key={key} className="border-b border-paper/20">
                  <NavLink
                    href={routes[key]}
                    onClick={close}
                    className="flex items-center justify-between py-4 font-display text-display-md uppercase"
                    activeClassName="opacity-60"
                  >
                    {nav(key)}
                    <Icon
                      name="arrow-up-right"
                      className="size-5 rtl:-scale-x-100"
                    />
                  </NavLink>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href={routes.contact} variant="inverse" onClick={close}>
                {nav("contact")}
              </Button>
              <Button
                href={routes.partners}
                variant="secondary"
                onClick={close}
              >
                {nav("partners")}
              </Button>
            </div>
          </nav>

          <div className="flex flex-col gap-6 border-t border-paper/20 py-8 text-small">
            <address className="not-italic opacity-80">
              {headquarters.lines.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <ul className="flex gap-5">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer">
                    <Icon name={s.icon} label={s.name} className="size-5" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </dialog>
    </>
  );
}
