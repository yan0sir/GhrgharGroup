"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Image from "next/image";
import { useRef } from "react";
import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { swatch } from "@/lib/palette";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

export type HeroTile = { href: string; label: string };

type HeroSequenceProps = {
  headline: string;
  statement: string;
  image: { src: string; alt: string };
  /** Six navigation tiles over the photo. */
  tiles: HeroTile[];
  /** Words on the chips; the first six are where the tiles land. */
  words: string[];
};

// Chip positions in % of the stage, clear of the centred statement. The
// first six are the tiles' landing spots, near where each tile starts.
const CHIP_POSITIONS: [number, number][] = [
  [17, 19],
  [50, 8],
  [81, 26],
  [12, 62],
  [55, 88],
  [83, 64],
  [6, 7],
  [30, 5],
  [72, 8],
  [91, 15],
  [4, 33],
  [27, 31],
  [68, 33],
  [90, 44],
  [7, 46],
  [84, 80],
  [5, 80],
  [24, 74],
  [70, 74],
  [93, 90],
  [15, 92],
  [36, 88],
  [74, 93],
  [40, 70],
];

/**
 * The home page opening, after Varsity's: a photo split into six menu tiles
 * with the headline over it. Scrolling pins the stage; the tiles fill with
 * colour one by one, the headline leaves, the photo fades, and the tiles
 * shrink into chips that scatter round the group's statement as more chips
 * join and drift.
 *
 * Without JS or with reduced motion it is two plain blocks: the tile grid,
 * then the statement among its chips.
 */
export function HeroSequence({
  headline,
  statement,
  image,
  tiles,
  words,
}: HeroSequenceProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!document.documentElement.classList.contains("motion")) return;
      const el = root.current!;
      const q = <T extends Element = HTMLElement>(s: string) =>
        Array.from(el.querySelectorAll<T & HTMLElement>(s));

      const stage = q("[data-stage]")[0];
      const after = q("[data-after]")[0];
      const tileEls = q("[data-tile]");
      const fills = q("[data-fill]");
      const tileText = q("[data-tile-text]");
      const tileWords = q("[data-tile-word]");
      const chips = q("[data-chip]");
      const tileChips = chips.slice(0, tileEls.length);
      const moreChips = chips.slice(tileEls.length);

      const split = SplitText.create(q("[data-headline]"), {
        type: "lines",
        mask: "lines",
      });
      const splitStatement = SplitText.create(q("[data-statement]"), {
        type: "lines",
        mask: "lines",
      });

      // On load: headline lines rise, tile labels fade in.
      gsap.set(q("[data-headline]"), { visibility: "visible" });
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.09,
        ease: "expo.out",
        delay: 0.15,
      });
      gsap.from(tileText, {
        opacity: 0,
        y: 12,
        duration: 1,
        stagger: 0.06,
        ease: "expo.out",
        delay: 0.5,
      });

      gsap.set(after, { autoAlpha: 1 });
      gsap.set(tileChips, { autoAlpha: 0 });
      gsap.set(moreChips, { autoAlpha: 0, scale: 0.6 });
      gsap.set(splitStatement.lines, { yPercent: 110 });
      gsap.set(q("[data-statement]"), { visibility: "visible" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          start: "top top+=56",
          end: () => `+=${window.innerHeight * 3.2}`,
          pin: true,
          // The parent is a flex column, where pinSpacing defaults to off.
          pinSpacing: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // 1. Colour floods the tiles; the headline leaves.
      // `y` here, `yPercent` on load: separate properties, so the two
      // tweens never fight over the same value.
      tl.to(
        split.lines,
        {
          y: (_: number, line: HTMLElement) => -line.offsetHeight * 1.15,
          stagger: 0.06,
          duration: 0.45,
          ease: "power2.in",
        },
        0,
      )
        .to(
          fills,
          {
            opacity: 1,
            duration: 0.35,
            stagger: { each: 0.13, from: "random" },
          },
          0.1,
        )
        .to(q("[data-shade]"), { opacity: 0.55, duration: 0.6 }, 0.1)
        .to(tileText, { opacity: 0, duration: 0.2 }, 0.85);

      // 2. The photo goes; tiles shrink into chips.
      tl.to(q("[data-photo]"), { opacity: 0, duration: 0.5 }, 1.05)
        .to(q("[data-shade]"), { opacity: 0, duration: 0.5 }, 1.05)
        .to(stage, { backgroundColor: "#ffffff", duration: 0.6 }, 1.05);
      tileEls.forEach((tile, i) => {
        const chip = tileChips[i];
        tl.to(
          tile,
          {
            left: () => chip.offsetLeft,
            top: () => chip.offsetTop,
            width: () => chip.offsetWidth,
            height: () => chip.offsetHeight,
            borderColor: "rgba(255,255,255,0)",
            duration: 1,
            ease: "power3.inOut",
          },
          1 + i * 0.05,
        );
      });
      tl.to(tileWords, { opacity: 1, duration: 0.15 }, 1.9)
        .set(tileEls, { autoAlpha: 0 }, 2.3)
        .set(tileChips, { autoAlpha: 1 }, 2.3);

      // 3. The statement rises; more chips join and everything drifts.
      tl.to(
        splitStatement.lines,
        {
          yPercent: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: "power3.out",
        },
        1.95,
      )
        .to(
          moreChips,
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.3,
            stagger: { each: 0.035, from: "random" },
            ease: "back.out(2)",
          },
          1.9,
        )
        .to(
          chips,
          {
            y: (i: number) => -(30 + (i % 5) * 28),
            duration: 1.3,
          },
          2.3,
        )
        .to({}, { duration: 0.2 });

      return () => {
        split.revert();
        splitStatement.revert();
      };
    },
    { scope: root },
  );

  return (
    <section ref={root} className="hero-sequence relative">
      <div
        data-stage
        className="relative h-[calc(100svh-3.5rem)] overflow-hidden bg-ink text-paper"
      >
        <div data-photo className="absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-linear-to-t from-ink/55 via-transparent to-ink/10" />
        </div>
        <div
          data-shade
          className="pointer-events-none absolute inset-0 bg-ink opacity-0"
        />

        {/* Navigation tiles: 2×3 on phones, 3×2 from tablets */}
        <ul className="absolute inset-0">
          {tiles.map((tile, i) => {
            const s = swatch(i);
            return (
              <li
                key={tile.href}
                data-tile
                className={cn(
                  "hero-tile absolute overflow-hidden border-paper/70",
                  "h-1/3 w-1/2 md:h-1/2 md:w-1/3",
                  i % 2 === 0 ? "border-e" : "max-md:border-e-0 md:border-e",
                  i % 3 === 2 && "md:border-e-0",
                  "border-b",
                )}
                style={
                  {
                    "--col": i % 3,
                    "--row": Math.floor(i / 3),
                    "--mcol": i % 2,
                    "--mrow": Math.floor(i / 2),
                  } as React.CSSProperties
                }
              >
                <span
                  data-fill
                  className="absolute inset-0 opacity-0"
                  style={{ backgroundColor: s.bg }}
                />
                <span
                  data-tile-word
                  aria-hidden
                  className="absolute inset-0 grid place-items-center font-label text-[0.6875rem] leading-none tracking-[0.06em] whitespace-nowrap uppercase opacity-0"
                  style={{ color: s.fg }}
                >
                  {words[i]}
                </span>
                <Link
                  href={tile.href}
                  className="group/tile absolute inset-0 flex items-end justify-between p-3 transition-colors duration-300 hover:bg-ink/25 md:p-4"
                >
                  <span
                    data-tile-text
                    className="font-label text-label uppercase"
                  >
                    {tile.label}
                  </span>
                  <span data-tile-text>
                    <Icon
                      name="arrow-right"
                      className="size-4 transition-transform duration-300 ease-out-expo group-hover/tile:translate-x-1 rtl:-scale-x-100"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>

        {/* The headline sits inside the bottom-left tile, above its label;
            container units size it to the tile at every width. */}
        <div className="@container pointer-events-none absolute start-0 bottom-0 flex h-1/3 w-1/2 items-end p-3 pb-10 md:h-1/2 md:w-1/3 md:p-4 md:pb-14">
          <h1
            data-headline
            className="hero-headline font-display text-[min(13cqw,calc((50svh-1.75rem-5rem)/6))] leading-[0.92] uppercase max-md:text-[min(11.5cqw,calc((33svh-1.2rem-3.5rem)/6))]"
          >
            {headline}
          </h1>
        </div>
      </div>

      {/* After-layer: the statement and its chips. In motion mode it sits
            inside the pinned stage; otherwise it is its own block below. */}
      <div
        data-after
        className="hero-after pointer-events-none relative h-svh overflow-hidden bg-paper text-ink"
      >
        <h2
          data-statement
          className="hero-statement absolute inset-x-0 top-1/2 mx-auto w-[min(14ch,80vw)] -translate-y-1/2 text-center font-display text-display-lg uppercase"
        >
          {statement}
        </h2>
        <ul aria-hidden>
          {words.slice(0, CHIP_POSITIONS.length).map((word, i) => {
            const s = swatch(i);
            return (
              <li
                key={word}
                data-chip
                className={cn(
                  "absolute px-2 py-1 font-label text-[0.6875rem] leading-none tracking-[0.06em] whitespace-nowrap uppercase",
                  i >= 16 && "hidden md:block",
                )}
                style={{
                  // Right-hand chips hang from the right so they never clip.
                  ...(CHIP_POSITIONS[i][0] > 60
                    ? { right: `${100 - CHIP_POSITIONS[i][0]}%` }
                    : { left: `${CHIP_POSITIONS[i][0]}%` }),
                  top: `${CHIP_POSITIONS[i][1]}%`,
                  backgroundColor: s.bg,
                  color: s.fg,
                }}
              >
                {word}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
