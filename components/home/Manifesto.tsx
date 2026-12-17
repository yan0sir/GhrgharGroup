"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Helix } from "./Helix";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ManifestoProps = {
  left: string;
  right: string;
  /** Company names that scroll up the centre column. */
  names: string[];
};

/**
 * Two statements either side of a column of company names, framed by two
 * twisting ribbons. While it is on screen the names scroll and the ribbons
 * turn with the page.
 */
export function Manifesto({ left, right, names }: ManifestoProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!document.documentElement.classList.contains("motion")) return;
      const el = root.current!;
      const scrub = {
        trigger: el,
        start: "top bottom",
        end: "bottom top",
        scrub: true,
      };
      gsap.fromTo(
        el.querySelectorAll("[data-helix]"),
        { yPercent: 0 },
        { yPercent: -50, ease: "none", scrollTrigger: scrub },
      );
      gsap.fromTo(
        el.querySelector("[data-names]"),
        { yPercent: 10 },
        { yPercent: -45, ease: "none", scrollTrigger: scrub },
      );
      gsap.from(el.querySelectorAll("[data-side]"), {
        opacity: 0,
        x: (i: number) => (i === 0 ? -40 : 40),
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 70%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      className="relative h-svh min-h-[40rem] overflow-hidden bg-mist"
    >
      <div className="relative container-site grid h-full grid-cols-1 grid-rows-[auto_minmax(0,1fr)_auto] items-center gap-6 py-10 md:grid-cols-[1fr_auto_1fr] md:grid-rows-1 md:gap-4 md:py-0">
        <p
          data-side
          className="relative z-10 font-display text-[clamp(1.5rem,1.1rem+1.8vw,2.75rem)] leading-[0.92] whitespace-pre-line uppercase"
        >
          {left}
        </p>

        <div className="relative flex h-full w-[min(100%,22rem)] justify-between justify-self-center md:w-[min(44vw,26rem)]">
          <div className="h-full overflow-hidden">
            <div data-helix>
              <Helix colors={["#1c3c75", "#b4cbe6"]} />
            </div>
          </div>

          <div className="absolute inset-x-16 inset-y-0 overflow-hidden [mask-image:linear-gradient(transparent,black_18%,black_82%,transparent)]">
            <ul
              data-names
              className="flex flex-col items-center gap-14 pt-[60%] text-center font-display text-[clamp(1rem,0.9rem+0.5vw,1.375rem)] leading-tight uppercase opacity-45"
            >
              {names.map((name) => (
                <li key={name}>{name}</li>
              ))}
            </ul>
          </div>

          <div className="h-full overflow-hidden">
            <div data-helix>
              <Helix colors={["#5a7fb8", "#e9e1cf"]} />
            </div>
          </div>
        </div>

        <p
          data-side
          className="relative z-10 justify-self-end text-end font-display text-[clamp(1.5rem,1.1rem+1.8vw,2.75rem)] leading-[0.92] whitespace-pre-line uppercase max-md:order-last"
        >
          {right}
        </p>
      </div>
    </section>
  );
}
