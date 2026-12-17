"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { Icon, Logo } from "@/components/ui";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { headquarters, mainNav, menuImages, routes, socials } from "@/lib/site";
import { NavLink } from "./NavLink";

/**
 * Full-screen site menu, all screen sizes. Big display links on the left; on
 * large screens a photo on the right crossfades to the hovered link's image.
 * Native <dialog>: focus trap, Esc to close and an inert page for free.
 */
export function SiteMenu() {
  const t = useTranslations("Header");
  const nav = useTranslations("Nav");
  const dialog = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string>(mainNav[0]);
  const pathname = usePathname();

  const close = () => dialog.current?.close();

  useEffect(() => {
    close();
  }, [pathname]);

  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = open ? "hidden" : "";
    if (open) window.__lenis?.stop();
    else window.__lenis?.start();
    return () => {
      root.style.overflow = "";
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
        className="group/menu inline-flex h-8 items-center gap-2 px-1 font-label text-label uppercase"
      >
        <span className="sr-only sm:not-sr-only">{t("openMenu")}</span>
        <span aria-hidden className="flex w-5 flex-col gap-[5px]">
          <span className="h-px w-full bg-current transition-transform duration-300 ease-out-expo group-hover/menu:translate-x-0.5" />
          <span className="h-px w-full bg-current transition-transform duration-300 ease-out-expo group-hover/menu:-translate-x-0.5" />
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-label={t("menuLabel")}
        onClose={() => setOpen(false)}
        className="menu-dialog m-0 h-dvh max-h-none w-full max-w-none bg-midnight p-0 text-paper backdrop:bg-transparent"
      >
        <div className="flex min-h-full flex-col">
          <div className="grid h-14 grid-cols-[1fr_auto_1fr] items-center border-b border-paper/15 px-[var(--gutter)]">
            <span className="font-label text-label uppercase opacity-60">
              {t("menuLabel")}
            </span>
            <Link href="/" onClick={close} aria-label={t("home")}>
              <Logo tone="paper" className="h-6 md:h-7" />
            </Link>
            <button
              type="button"
              onClick={close}
              className="group/close inline-flex items-center gap-2 justify-self-end p-1 font-label text-label uppercase"
            >
              <span>{t("closeMenu")}</span>
              <Icon
                name="close"
                className="size-4 transition-transform duration-300 ease-out-expo group-hover/close:rotate-90"
              />
            </button>
          </div>

          <div className="grid flex-1 lg:grid-cols-2">
            <nav
              aria-label={t("mainNav")}
              className="flex flex-col justify-between gap-10 px-[var(--gutter)] py-8 lg:py-10"
            >
              <ul className="flex flex-col">
                {mainNav.map((key, i) => (
                  <li
                    key={key}
                    className="menu-item"
                    style={{ "--i": i } as React.CSSProperties}
                  >
                    <NavLink
                      href={routes[key]}
                      onClick={close}
                      onMouseEnter={() => setHovered(key)}
                      onFocus={() => setHovered(key)}
                      className="group/link flex items-center gap-4 py-1.5 font-display text-[clamp(2.25rem,1.75rem+2.2vw,3.625rem)] leading-[1.05] uppercase transition-colors duration-300 hover:text-powder aria-[current=page]:text-powder"
                    >
                      <span className="transition-transform duration-500 ease-out-expo group-hover/link:translate-x-3 rtl:group-hover/link:-translate-x-3">
                        {nav(key)}
                      </span>
                      <Icon
                        name="arrow-up-right"
                        className="size-6 -translate-x-2 opacity-0 transition-[opacity,transform] duration-300 ease-out-expo group-hover/link:translate-x-0 group-hover/link:opacity-100 rtl:-scale-x-100"
                      />
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-end justify-between gap-8 text-small">
                <address className="not-italic opacity-70">
                  {headquarters.lines.map((line) => (
                    <span key={line} className="block">
                      {line}
                    </span>
                  ))}
                </address>
                <div className="flex flex-col items-start gap-5">
                  <Link
                    href={routes.contact}
                    onClick={close}
                    className="bg-powder px-3 py-2 font-label text-label text-ink uppercase transition-colors hover:bg-paper"
                  >
                    {nav("contact")}
                  </Link>
                  <ul className="flex gap-5">
                    {socials.map((s) => (
                      <li key={s.name}>
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex transition-[opacity,transform] duration-200 hover:-translate-y-0.5 hover:opacity-70"
                        >
                          <Icon
                            name={s.icon}
                            label={s.name}
                            className="size-5"
                          />
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </nav>

            <div
              aria-hidden
              className="relative hidden overflow-hidden lg:block"
            >
              {mainNav
                .flatMap((key) => {
                  const src = menuImages[key];
                  return src ? [{ key, src }] : [];
                })
                .map(({ key, src }) => (
                  <Image
                    key={key}
                    src={src}
                    alt=""
                    fill
                    sizes="50vw"
                    className={cn(
                      "object-cover transition-[opacity,scale] duration-700 ease-out-expo",
                      hovered === key
                        ? "scale-100 opacity-100"
                        : "scale-105 opacity-0",
                    )}
                  />
                ))}
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
