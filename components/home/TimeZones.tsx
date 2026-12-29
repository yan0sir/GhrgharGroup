"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { useNow } from "@/lib/use-now";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type City = { label: string; timeZone: string };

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
 * local time. On desktop the section holds under the header while the hands
 * sweep once round to the hour and the times appear; on small screens they
 * sweep in as the section arrives.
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

      gsap.from(q("[data-clock]"), {
        y: 90,
        opacity: 0,
        duration: 1.2,
        stagger: 0.09,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 60%", once: true },
      });

      const sweep = (scrollTrigger: ScrollTrigger.Vars, ease: string) =>
        gsap
          .timeline({ scrollTrigger })
          .from(q("[data-hand]"), {
            rotation: -360,
            svgOrigin: "167 167",
            duration: 1,
            stagger: 0.08,
            ease,
          })
          .from(q("[data-time]"), { opacity: 0, duration: 0.25 }, ">-0.35");

      const mm = gsap.matchMedia();
      mm.add("(min-width: 64rem)", () => {
        sweep(
          {
            trigger: el,
            start: () =>
              `top top+=${document.querySelector("header")?.offsetHeight ?? 96}`,
            end: () => `+=${window.innerHeight * 0.7}`,
            pin: true,
            pinSpacing: true,
            scrub: 0.8,
            invalidateOnRefresh: true,
          },
          "power1.out",
        );
      });
      mm.add("(max-width: 63.99rem)", () => {
        sweep({ trigger: el, start: "top 55%", once: true }, "expo.out");
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="flex flex-col justify-between gap-14 bg-midnight px-(--gutter) py-[clamp(3.5rem,9svh,7rem)] text-paper lg:min-h-[calc(100svh-var(--header-h))]"
    >
      <h2
        data-m-lines=""
        className="max-w-[20ch] font-display text-display-lg uppercase"
      >
        <span className="text-steel">{lead}</span> {title}
      </h2>

      <ul className="flex flex-wrap justify-center gap-4 lg:flex-nowrap lg:gap-5">
        {cities.map(({ label, timeZone }) => {
          const local = now && read(now, timeZone);
          return (
            <li
              key={label}
              data-clock
              className="relative aspect-square w-[calc(50%-0.5rem)] sm:w-[calc(33.333%-0.75rem)] lg:w-auto lg:flex-1"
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
