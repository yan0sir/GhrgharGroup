"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Image from "next/image";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { swatch } from "@/lib/palette";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

type HeroSequenceProps = {
  headline: string;
  statement: string;
  image: { src: string; alt: string };
  /** Words on the chips; the first six are where the tiles land. */
  words: string[];
  /** Figures shown in the coloured blocks, in order. */
  stats: { value: string; label: string; caption: string }[];
};

// The six blocks of the grid, in reading order (3×2 from tablets). Ticked
// blocks flood with colour and become chips; the others turn the colour of
// the page and drop away.
const TICKED = [true, false, true, false, true, false];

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
 * The home page opening: a clear photo with the headline over it. Scrolling
 * pins the stage; the headline leaves and grid lines draw across the photo,
 * splitting it into six blocks. Three flood with colour while the others
 * turn the colour of the page; the photo fades, and the coloured blocks
 * shrink into chips that scatter round the group's statement as more chips
 * join and drift. Leaving the section, the statement shrinks out of focus.
 *
 * Without JS or with reduced motion it is two plain blocks: the photo under
 * its grid, then the statement among its chips.
 */
export function HeroSequence({
  headline,
  statement,
  image,
  words,
  stats,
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
      const lines = q("[data-gridline]");
      const tileWords = q("[data-tile-word]");
      const statEls = q("[data-stat]");
      const chips = q("[data-chip]");
      const ticked = tileEls.filter((_, i) => TICKED[i]);
      const blank = tileEls.filter((_, i) => !TICKED[i]);
      // Each ticked block lands on its own chip; the rest pop in later.
      const landing = chips.filter((_, i) => i < tileEls.length && TICKED[i]);
      const moreChips = chips.filter((c) => !landing.includes(c));

      const split = SplitText.create(q("[data-headline]"), {
        type: "lines",
        mask: "lines",
      });
      const splitStatement = SplitText.create(q("[data-statement]"), {
        type: "lines",
        mask: "lines",
      });

      // On load: the headline lines rise over the clear photo.
      gsap.set(q("[data-headline]"), { visibility: "visible" });
      gsap.from(split.lines, {
        yPercent: 110,
        duration: 1.3,
        stagger: 0.09,
        ease: "expo.out",
        delay: 0.15,
      });

      gsap.set(lines, { scale: 0 });
      gsap.set(after, { autoAlpha: 1 });
      gsap.set(landing, { autoAlpha: 0 });
      gsap.set(moreChips, { autoAlpha: 0, scale: 0.6 });
      gsap.set(splitStatement.lines, { yPercent: 110 });
      gsap.set(q("[data-statement]"), { visibility: "visible" });

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: el,
          // The photo runs up behind the see-through header.
          start: "top top",
          end: () => `+=${window.innerHeight * 4.2}`,
          pin: true,
          // The parent is a flex column, where pinSpacing defaults to off.
          pinSpacing: true,
          scrub: 0.8,
          invalidateOnRefresh: true,
        },
      });

      // 1. The headline leaves and the grid draws across the photo.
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
      ).to(
        lines,
        { scale: 1, duration: 0.55, stagger: 0.08, ease: "power2.inOut" },
        0.15,
      );

      // 2. Ticked blocks flood with colour; the rest turn the page colour.
      tl.to(
        q("[data-fill]"),
        {
          opacity: 1,
          duration: 0.35,
          stagger: { each: 0.12, from: "random" },
        },
        0.8,
      ).fromTo(
        statEls,
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.3, stagger: 0.08, ease: "power2.out" },
        1.15,
      );

      // The figures hold, then make way as the blocks start to shrink.
      tl.to(statEls, { opacity: 0, duration: 0.15 }, 2.0).to(
        tileWords,
        { opacity: 1, duration: 0.15 },
        2.85,
      );

      // 3. The photo and grid go; coloured blocks shrink into chips.
      tl.to(q("[data-photo]"), { opacity: 0, duration: 0.5 }, 2.05)
        .to(lines, { opacity: 0, duration: 0.3 }, 2.05)
        .to(stage, { backgroundColor: "#ffffff", duration: 0.5 }, 2.05)
        .set(blank, { autoAlpha: 0 }, 2.55);
      ticked.forEach((tile, i) => {
        const chip = landing[i];
        tl.to(
          tile,
          {
            left: () => chip.offsetLeft,
            top: () => after.offsetTop + chip.offsetTop,
            width: () => chip.offsetWidth,
            height: () => chip.offsetHeight,
            duration: 1,
            ease: "power3.inOut",
          },
          2.1 + i * 0.06,
        );
      });
      tl.set(ticked, { autoAlpha: 0 }, 3.3).set(landing, { autoAlpha: 1 }, 3.3);

      // 4. The statement rises; more chips join and everything drifts.
      tl.to(
        splitStatement.lines,
        {
          yPercent: 0,
          stagger: 0.08,
          duration: 0.6,
          ease: "power3.out",
        },
        2.95,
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
          2.9,
        )
        .to(
          chips,
          {
            y: (i: number) => -(30 + (i % 5) * 28),
            duration: 1.3,
          },
          3.3,
        )
        .to({}, { duration: 0.2 });

      // 5. As the opening scrolls away the statement recedes: smaller, out
      // of focus and lagging behind the page, while the chips fade.
      const leaving = () => ({
        trigger: el,
        start: () => tl.scrollTrigger!.end,
        end: () => tl.scrollTrigger!.end + stage.offsetHeight * 0.85,
        scrub: 0.4,
        invalidateOnRefresh: true,
      });
      gsap.fromTo(
        q("[data-statement]"),
        { scale: 1, y: 0, opacity: 1, filter: "blur(0px)" },
        {
          scale: 0.45,
          y: () => stage.offsetHeight * 0.28,
          opacity: 0,
          filter: "blur(18px)",
          ease: "none",
          immediateRender: false,
          scrollTrigger: leaving(),
        },
      );
      gsap.fromTo(
        q("[data-chips]"),
        { opacity: 1 },
        {
          opacity: 0,
          ease: "none",
          immediateRender: false,
          scrollTrigger: leaving(),
        },
      );

      return () => {
        split.revert();
        splitStatement.revert();
      };
    },
    { scope: root },
  );

  return (
    <div className="-mt-(--header-h)">
      <section
        ref={root}
        data-under-header=""
        className="hero-sequence relative"
      >
        <div
          data-stage
          data-header-bg="none"
          className="relative h-svh overflow-hidden bg-ink text-paper"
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
          {/* Six blocks: 2×3 on phones, 3×2 from tablets. No borders: the grid
            is drawn by the lines below. */}
          <ul aria-hidden className="absolute inset-0">
            {TICKED.map((tick, i) => {
              const s = swatch(i);
              // The n-th ticked block shows the n-th figure.
              const stat = tick
                ? stats[TICKED.slice(0, i).filter(Boolean).length]
                : undefined;
              return (
                <li
                  key={i}
                  data-tile
                  className="hero-tile absolute h-1/3 w-1/2 overflow-hidden md:h-1/2 md:w-1/3"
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
                    // The header follows the white blocks, not the coloured ones.
                    data-header-bg={tick ? "none" : ""}
                    className="absolute inset-0 opacity-0"
                    style={{ backgroundColor: tick ? s.bg : "#ffffff" }}
                  />
                  {stat && (
                    <span
                      data-stat
                      className={cn(
                        "absolute inset-0 flex flex-col p-4 opacity-0 md:p-6",
                        // The top row sits behind the header.
                        i < 2 && "max-md:pt-[calc(var(--header-h)+1rem)]",
                        i < 3 && "md:pt-[calc(var(--header-h)+1.5rem)]",
                      )}
                      style={{ color: s.fg }}
                    >
                      <span className="font-display text-[clamp(2.75rem,1.5rem+4vw,6rem)] leading-none">
                        {stat.value}
                      </span>
                      <span className="mt-auto border-t border-current/30 pt-3 md:pt-4">
                        <span className="block text-[clamp(1rem,0.8rem+0.8vw,1.75rem)] leading-tight">
                          {stat.label}
                        </span>
                        <span className="mt-1.5 block text-[0.8125rem] leading-snug opacity-80 max-md:hidden">
                          {stat.caption}
                        </span>
                      </span>
                    </span>
                  )}
                  {tick && (
                    <span
                      data-tile-word
                      className="absolute inset-0 grid place-items-center font-label text-[0.6875rem] leading-none tracking-[0.06em] whitespace-nowrap uppercase opacity-0"
                      style={{ color: s.fg }}
                    >
                      {words[i]}
                    </span>
                  )}
                </li>
              );
            })}
          </ul>

          {/* Grid lines, drawn in on scroll */}
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <span
              data-gridline
              className="absolute inset-y-0 start-1/2 w-px origin-top bg-paper/70 md:hidden"
            />
            <span
              data-gridline
              className="absolute inset-x-0 top-1/3 h-px origin-[0_0] bg-paper/70 md:hidden"
            />
            <span
              data-gridline
              className="absolute inset-x-0 top-2/3 h-px origin-[0_0] bg-paper/70 md:hidden"
            />
            <span
              data-gridline
              className="absolute inset-y-0 start-1/3 hidden w-px origin-top bg-paper/70 md:block"
            />
            <span
              data-gridline
              className="absolute inset-y-0 start-2/3 hidden w-px origin-bottom bg-paper/70 md:block"
            />
            <span
              data-gridline
              className="absolute inset-x-0 top-1/2 hidden h-px origin-[0_0] bg-paper/70 md:block"
            />
          </div>

          {/* The headline fits the bottom-left block; container units size it
            to the block at every width. */}
          <div className="@container pointer-events-none absolute start-0 bottom-0 flex h-1/3 w-1/2 items-end p-3 pb-6 md:h-1/2 md:w-1/3 md:p-4 md:pb-8">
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
            className="hero-statement absolute inset-x-0 top-1/2 mx-auto w-[min(17ch,84vw)] -translate-y-1/2 text-center font-display text-display-lg uppercase"
          >
            {statement}
          </h2>
          <ul aria-hidden data-chips>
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
    </div>
  );
}
