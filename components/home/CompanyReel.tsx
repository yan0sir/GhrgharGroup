"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { swatch } from "@/lib/palette";
import type { CompanyCard } from "@/lib/content";

/**
 * A full-bleed reel of photo panels, wide and narrow by turns, that scrolls
 * sideways by touch, trackpad, keyboard or the arrow buttons. The colour
 * plate under each photo rises to cover it on hover. The section fills the
 * screen under the header, so names and arrows are visible together.
 */
export function CompanyReel({
  title,
  companies,
  labels,
}: {
  title: string;
  companies: CompanyCard[];
  labels: { previous: string; next: string; reel: string };
}) {
  const track = useRef<HTMLUListElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false, progress: 0 });

  const measure = () => {
    const el = track.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    // scrollLeft runs negative in Arabic layouts.
    const x = Math.abs(el.scrollLeft);
    setEdge({
      start: x < 4,
      end: x > max - 4,
      progress: max > 0 ? x / max : 1,
    });
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const move = (step: 1 | -1) => {
    const el = track.current;
    if (!el) return;
    const rtl = getComputedStyle(el).direction === "rtl" ? -1 : 1;
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({
      left: step * rtl * el.clientWidth * 0.6,
      behavior: still ? "auto" : "smooth",
    });
  };

  const arrow =
    "grid size-12 place-items-center bg-navy text-paper transition-colors duration-200 hover:bg-ink disabled:bg-stone disabled:text-ink/40";

  return (
    <section className="flex h-[calc(100svh-var(--header-h))] min-h-[34rem] flex-col bg-paper py-[clamp(3.5rem,9svh,7rem)]">
      <div className="mb-[clamp(1.25rem,4svh,2.5rem)] flex items-end justify-between gap-6 px-(--gutter)">
        <h2
          data-m-lines=""
          className="max-w-[16ch] font-display text-display-md uppercase"
        >
          {title}
        </h2>
        <div className="flex gap-2">
          <button
            type="button"
            aria-label={labels.previous}
            disabled={edge.start}
            onClick={() => move(-1)}
            className={arrow}
          >
            <Icon name="arrow-left" className="size-5 rtl:-scale-x-100" />
          </button>
          <button
            type="button"
            aria-label={labels.next}
            disabled={edge.end}
            onClick={() => move(1)}
            className={arrow}
          >
            <Icon name="arrow-right" className="size-5 rtl:-scale-x-100" />
          </button>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={measure}
        aria-label={labels.reel}
        className="flex min-h-0 flex-1 snap-x snap-proximity [scrollbar-width:none] overflow-x-auto overscroll-x-contain"
      >
        {companies.map((c, i) => {
          const s = swatch(i);
          return (
            <li
              key={c.slug}
              className={cn(
                "shrink-0 snap-start",
                i % 2
                  ? "w-[68vw] md:w-[40vw] lg:w-[30vw] xl:w-[24vw]"
                  : "w-[82vw] md:w-[56vw] lg:w-[40vw]",
              )}
            >
              <Link
                href={`/companies/${c.slug}`}
                className="group/panel relative isolate block h-full overflow-hidden bg-ink focus-visible:-outline-offset-4"
                style={{ color: s.fg }}
              >
                <Image
                  src={c.image.src}
                  alt={c.image.alt}
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 768px) 56vw, 82vw"
                  className="-z-20 object-cover transition-transform duration-[1.2s] ease-out-expo group-hover/panel:scale-[1.04]"
                />
                {/* Clip rather than height, so nothing reflows. */}
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 transition-[clip-path] duration-700 ease-out-expo [clip-path:inset(calc(100%-8rem)_0_0_0)] group-hover/panel:[clip-path:inset(0)] group-focus-visible/panel:[clip-path:inset(0)] motion-reduce:transition-none"
                  style={{ backgroundColor: s.bg }}
                />
                <span className="absolute inset-x-0 top-0 p-5 text-body-lg opacity-0 transition-opacity duration-500 group-hover/panel:opacity-100 group-focus-visible/panel:opacity-100 md:p-6">
                  {c.summary}
                </span>
                <span className="absolute inset-x-0 bottom-0 flex h-32 flex-col justify-between p-5 md:px-6">
                  <span className="font-display text-h3 leading-tight uppercase">
                    {c.name}
                  </span>
                  <span className="flex justify-between gap-4 text-small">
                    <span>{c.industry}</span>
                    <span>{c.place}</span>
                  </span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
      <div aria-hidden className="h-0.5 bg-line">
        <div
          className="h-full origin-[0_50%] bg-gold rtl:origin-[100%_50%]"
          style={{ transform: `scaleX(${0.12 + edge.progress * 0.88})` }}
        />
      </div>
    </section>
  );
}
