"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { swatch } from "@/lib/palette";

export type PortfolioRow = {
  slug: string;
  name: string;
  industry: string;
  industryName: string;
  summary: string;
};

type CompanyPortfolioProps = {
  title: string;
  rows: PortfolioRow[];
  industries: { slug: string; name: string }[];
  labels: { filter: string; all: string; view: string };
};

/**
 * The group's companies as Varsity-style rows, filterable by industry. A row
 * floods with colour on hover and a small tag follows the pointer.
 */
export function CompanyPortfolio({
  title,
  rows,
  industries,
  labels,
}: CompanyPortfolioProps) {
  const [industry, setIndustry] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<PortfolioRow | null>(null);
  const listId = useId();
  const section = useRef<HTMLElement>(null);
  const tag = useRef<HTMLDivElement>(null);
  const menu = useRef<HTMLDivElement>(null);

  const shown = industry ? rows.filter((r) => r.industry === industry) : rows;

  // Pointer-following tag, eased toward the pointer each frame.
  useEffect(() => {
    const el = section.current;
    const t = tag.current;
    if (!el || !t || !window.matchMedia("(hover: hover)").matches) return;
    let x = 0;
    let y = 0;
    let tx = 0;
    let ty = 0;
    let frame = 0;
    const loop = () => {
      x += (tx - x) * 0.2;
      y += (ty - y) * 0.2;
      t.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      frame = requestAnimationFrame(loop);
    };
    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      tx = e.clientX - r.left + 18;
      ty = e.clientY - r.top + 18;
    };
    el.addEventListener("pointermove", move);
    frame = requestAnimationFrame(loop);
    return () => {
      el.removeEventListener("pointermove", move);
      cancelAnimationFrame(frame);
    };
  }, []);

  // Close the industry menu on outside click or Escape.
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("pointerdown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const current = industries.find((i) => i.slug === industry);

  return (
    <section ref={section} className="relative bg-paper section-y">
      <h2
        data-m-lines=""
        className="container-site mx-auto mb-16 max-w-[16ch] text-center font-display text-display-lg uppercase md:mb-24"
      >
        {title}
      </h2>

      <div className="border-b border-line">
        <div
          ref={menu}
          className="relative container-site flex items-center gap-4 border-t border-line py-4"
        >
          <button
            type="button"
            aria-expanded={open}
            aria-controls={listId}
            onClick={() => setOpen((o) => !o)}
            className="inline-flex items-center gap-2 font-label text-label uppercase"
          >
            {current ? current.name : labels.filter}
            <Icon
              name="chevron-down"
              className={cn(
                "size-3.5 transition-transform duration-300",
                open && "rotate-180",
              )}
            />
          </button>
          {industry && (
            <button
              type="button"
              onClick={() => setIndustry(null)}
              className="font-label text-label uppercase opacity-60 transition-opacity hover:opacity-100"
            >
              {labels.all}
            </button>
          )}
          <div
            id={listId}
            hidden={!open}
            className="absolute top-full z-20 mt-px flex w-[min(100%,36rem)] flex-wrap gap-1.5 border border-line bg-paper p-3 shadow-[0_12px_40px_-12px_rgb(18_24_38/0.25)]"
          >
            {industries.map((ind) => (
              <button
                key={ind.slug}
                type="button"
                aria-pressed={industry === ind.slug}
                onClick={() => {
                  setIndustry(ind.slug);
                  setOpen(false);
                }}
                className="border border-line px-2.5 py-1.5 font-label text-label uppercase transition-colors hover:border-ink aria-pressed:bg-ink aria-pressed:text-paper"
              >
                {ind.name}
              </button>
            ))}
          </div>
        </div>

        <ul aria-live="polite" onPointerLeave={() => setActive(null)}>
          {shown.map((row, i) => {
            const s = swatch(rows.indexOf(row));
            return (
              <li
                key={row.slug}
                className="portfolio-row border-t border-line"
                style={
                  {
                    "--row-bg": s.bg,
                    "--row-fg": s.fg,
                    animationDelay: `${i * 0.03}s`,
                  } as React.CSSProperties
                }
              >
                <Link
                  href={`/companies/${row.slug}`}
                  onPointerEnter={() => setActive(row)}
                  onFocus={() => setActive(null)}
                  className="group/row container-site grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 py-5 transition-colors duration-300 hover:bg-(--row-bg) hover:text-(--row-fg) md:grid-cols-12 md:py-6"
                >
                  <div className="col-start-1 row-start-1 md:col-span-5 md:ps-[8%]">
                    <h3 className="font-display text-h3 uppercase transition-transform duration-500 ease-out-expo group-hover/row:translate-x-2 rtl:group-hover/row:-translate-x-2">
                      {row.name}
                    </h3>
                    <p className="mt-1.5 font-label text-[0.6875rem] tracking-[0.06em] uppercase opacity-70">
                      {row.industryName}
                    </p>
                  </div>
                  <p className="col-span-2 col-start-1 row-start-2 max-w-[48ch] font-label text-[0.6875rem] leading-[1.45] tracking-[0.06em] uppercase md:col-span-5 md:col-start-auto md:row-start-auto">
                    {row.summary}
                  </p>
                  <span className="col-start-2 row-start-1 justify-self-end md:col-span-2 md:col-start-auto md:row-start-auto md:pe-[20%]">
                    <Icon
                      name="arrow-up-right"
                      className="size-4 transition-transform duration-300 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:rotate-45 rtl:-scale-x-100"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Pointer tag (decorative; the row link carries the name) */}
      <div
        ref={tag}
        aria-hidden
        // Physical on purpose: it follows pointer coordinates.
        style={{ left: 0 }}
        className={cn(
          "pointer-events-none absolute top-0 z-30 hidden items-stretch font-label text-[0.625rem] tracking-[0.06em] whitespace-nowrap uppercase transition-opacity duration-200 [@media(hover:hover)]:flex",
          active ? "opacity-100" : "opacity-0",
        )}
      >
        <span className="bg-ink px-2 py-1.5 text-paper">{active?.name}</span>
        <span className="bg-paper px-2 py-1.5 text-ink">{labels.view}</span>
      </div>
    </section>
  );
}
