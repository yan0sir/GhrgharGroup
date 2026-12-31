"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import type { Value } from "@/lib/content";
import { swatch } from "@/lib/palette";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Scroll spent on each card's arrival and on reading it, in screens. */
const MOVE = 0.8;
const HOLD = 0.35;

/**
 * Values as full-screen colour cards that land on the same spot. The first
 * arrives from the bottom right as the section scrolls in; the page then
 * holds while the next come from the bottom left, bottom right and so on,
 * each covering the last. With reduced motion they simply follow each other
 * down the page.
 */
export function ValueStack({ values }: { values: Value[] }) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!document.documentElement.classList.contains("motion")) return;
      const el = root.current!;
      const [first, ...rest] = gsap.utils.toArray<HTMLElement>(
        "[data-value]",
        el,
      );
      const pinTop = () =>
        `top top+=${document.querySelector("header")?.offsetHeight ?? 56}`;

      // The page's own scroll brings it up; this brings it in from the right.
      gsap.fromTo(
        first,
        { xPercent: 100 },
        {
          xPercent: 0,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: pinTop,
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      gsap.set(rest, {
        xPercent: (i: number) => (i % 2 ? 100 : -100),
        yPercent: 100,
      });
      const tl = gsap.timeline({
        defaults: { ease: "power1.out", duration: MOVE },
        scrollTrigger: {
          trigger: el,
          start: pinTop,
          end: () =>
            `+=${window.innerHeight * (rest.length * (MOVE + HOLD) + HOLD)}`,
          pin: true,
          // The parent is a flex column, where pinSpacing defaults to off.
          pinSpacing: true,
          scrub: 0.4,
          invalidateOnRefresh: true,
        },
      });
      rest.forEach((card, i) =>
        tl.to(card, { xPercent: 0, yPercent: 0 }, HOLD + i * (MOVE + HOLD)),
      );
      tl.to({}, { duration: HOLD });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative overflow-hidden bg-mist [html.motion_&]:h-[calc(100svh-var(--header-h))]"
    >
      <ol>
        {values.map((v, i) => {
          const s = swatch([0, 3, 4, 1][i % 4]);
          return (
            <li
              key={v.key}
              data-value
              className="flex min-h-[60svh] flex-col justify-between overflow-hidden px-(--gutter) py-[clamp(1.25rem,4svh,2.5rem)] [html.motion_&]:absolute [html.motion_&]:inset-0 [html.motion_&]:min-h-0"
              style={{ backgroundColor: s.bg, color: s.fg }}
            >
              <div className="flex items-start justify-between gap-6 font-label text-label uppercase">
                <span aria-hidden className="tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden className="opacity-80">
                  {v.title}
                </span>
              </div>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <h3 className="font-display text-[clamp(2.25rem,12.5vw,6rem)] leading-[1.05] tracking-[-0.03em] lg:text-[clamp(5rem,min(11vw,26svh),13rem)]">
                  {v.title}
                </h3>
                <p className="max-w-[34ch] text-body-lg lg:mb-5 lg:w-[24ch] lg:shrink-0">
                  {v.statement}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
