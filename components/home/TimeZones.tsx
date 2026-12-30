"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import { useNow } from "@/lib/use-now";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type City = {
  label: string;
  timeZone: string;
  /** Head office: the clock the section opens on. Goes in the middle. */
  hq?: boolean;
};

/** Local time on a 12-hour face, and the angle of its hour hand. */
const read = (now: Date, timeZone: string) => {
  const [h, m] = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZone,
  })
    .format(now)
    .split(":")
    .map(Number);
  return {
    hour: h % 12 || 12,
    minute: String(m).padStart(2, "0"),
    half: h < 12 ? "AM" : "PM",
    angle: (h % 12) * 30 + m / 2,
  };
};

/**
 * One clock face per city, each with a single gold hour hand on its live
 * local time. The head office opens the section on its own, filling the
 * screen, and shrinks into the middle of the row as the page scrolls while
 * the other cities come out from behind it. The section holds under the
 * header on desktop; on small screens the same happens in passing.
 */
export function TimeZones({
  lead,
  title,
  cities,
}: {
  /** Opening words of the title, set in a quieter blue. */
  lead: string;
  title: string;
  cities: City[];
}) {
  const root = useRef<HTMLElement>(null);
  const now = useNow();

  useGSAP(
    () => {
      if (!document.documentElement.classList.contains("motion")) return;
      const el = root.current!;
      const q = gsap.utils.selector(el);
      const hq = q("[data-hq]")[0] as HTMLElement;
      const others = q("[data-clock]:not([data-hq])") as HTMLElement[];
      const outward = { each: 0.06, from: "center" } as const;

      /** How far a clock sits from the middle of the section. */
      const toMiddle = (li: HTMLElement) => ({
        x: el.clientWidth / 2 - li.offsetLeft - li.offsetWidth / 2,
        y: el.clientHeight / 2 - li.offsetTop - li.offsetHeight / 2,
      });

      /** The head office from `scale` down to its place in the row. */
      const shrink = (tl: gsap.core.Timeline, scale: () => number) => {
        tl.fromTo(
          hq,
          { scale },
          // Not promoted to its own layer, so the face stays sharp.
          { scale: 1, duration: 1, ease: "power2.inOut", force3D: false },
          0,
        ).from(
          hq.querySelector("[data-hand]"),
          {
            rotation: -360,
            svgOrigin: "167 167",
            duration: 1,
            ease: "power1.inOut",
          },
          0,
        );
        // Lines keep their weight while the face is large.
        for (const line of hq.querySelectorAll("circle[stroke-width], line")) {
          const width = Number(line.getAttribute("stroke-width"));
          tl.fromTo(
            line,
            { attr: { "stroke-width": () => width / scale() } },
            {
              attr: { "stroke-width": width },
              duration: 1,
              ease: "power2.inOut",
            },
            0,
          );
        }
        return tl;
      };

      /** The other hands sweep once round to the hour. */
      const arrive = (tl: gsap.core.Timeline, at: number) =>
        tl
          .from(
            others.map((li) => li.querySelector("[data-hand]")),
            {
              rotation: -360,
              svgOrigin: "167 167",
              duration: 0.8,
              stagger: outward,
              ease: "power2.out",
            },
            at,
          )
          .from(
            others.map((li) => li.querySelector("[data-time]")),
            { opacity: 0, duration: 0.25 },
            at + 0.6,
          );

      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: el,
            start: () =>
              `top top+=${document.querySelector("header")?.offsetHeight ?? 96}`,
            end: () => `+=${window.innerHeight * 1.3}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
        });
        shrink(
          tl,
          () =>
            (Math.min(el.clientHeight, el.clientWidth) * 0.9) / hq.offsetWidth,
        );
        tl.fromTo(
          hq,
          { y: () => toMiddle(hq).y },
          { y: 0, duration: 1, ease: "power2.inOut", force3D: false },
          0,
        )
          .fromTo(
            q("[data-title]"),
            { opacity: 0, y: 60 },
            { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
            0.55,
          )
          .fromTo(
            others,
            {
              opacity: 0,
              scale: 0.7,
              x: (_, li) => toMiddle(li).x * 0.55,
            },
            {
              opacity: 1,
              scale: 1,
              x: 0,
              duration: 0.7,
              stagger: outward,
              ease: "power2.out",
            },
            0.6,
          );
        // A moment at rest before the page moves on.
        arrive(tl, 0.65).to({}, { duration: 0.2 });
      });

      mm.add("(max-width: 63.99rem)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: hq,
            start: "top 70%",
            end: () => `+=${window.innerHeight * 0.55}`,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        });
        gsap.set(hq, { transformOrigin: "50% 0%" });
        // Hidden from the start, not only once each one's turn comes.
        gsap.set(others, { opacity: 0 });
        shrink(tl, () => (el.clientWidth * 0.92) / hq.offsetWidth);
        tl.fromTo(
          others,
          { opacity: 0, y: 70, scale: 0.85 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.6,
            stagger: 0.08,
            ease: "power2.out",
          },
          0.6,
        );
        arrive(tl, 0.65);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative flex flex-col justify-between gap-14 overflow-hidden bg-midnight px-(--gutter) py-[clamp(3.5rem,9svh,7rem)] text-paper lg:min-h-[calc(100svh-var(--header-h))]"
    >
      <div data-title>
        <h2
          data-m-lines=""
          className="max-w-[20ch] font-display text-display-lg uppercase"
        >
          <span className="text-steel">{lead}</span> {title}
        </h2>
      </div>

      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4 lg:grid-cols-5 lg:gap-5">
        {cities.map(({ label, timeZone, hq }) => {
          const local = now && read(now, timeZone);
          return (
            <li
              key={label}
              data-clock
              data-hq={hq || undefined}
              className={cn(
                "relative aspect-square",
                hq &&
                  "max-lg:order-first max-lg:col-span-full max-lg:w-[62%] max-lg:justify-self-center sm:max-lg:w-[42%]",
              )}
            >
              <svg
                viewBox="0 0 334 334"
                fill="none"
                aria-hidden
                className="block size-full"
              >
                <circle
                  cx="167"
                  cy="167"
                  r="166"
                  strokeWidth="1.5"
                  className="stroke-steel/60"
                />
                <g
                  transform={`rotate(${local?.angle ?? 0} 167 167)`}
                  className="stroke-gold"
                >
                  <g data-hand>
                    <line
                      x1="167"
                      y1="167"
                      x2="167"
                      y2="47"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                    />
                  </g>
                </g>
                <circle cx="167" cy="167" r="6" className="fill-gold" />
              </svg>
              {/* Backed with the section colour, so the hand never crosses
                  the words. */}
              <p className="absolute inset-x-0 bottom-[13%] flex flex-col items-center gap-1 text-center text-[0.8125rem] leading-none font-medium uppercase lg:text-small lg:leading-none">
                <span className="bg-midnight px-1.5 pt-1">{label}</span>
                <span data-time className="bg-midnight px-1.5 tabular-nums">
                  {local ? (
                    <>
                      ({local.hour}
                      <span className="animate-pulse">:</span>
                      {local.minute} {local.half})
                    </>
                  ) : (
                    <>&nbsp;</>
                  )}
                </span>
              </p>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
