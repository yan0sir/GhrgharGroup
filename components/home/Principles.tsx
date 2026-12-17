"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { Helix } from "./Helix";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type PrinciplesProps = {
  title: string;
  paragraphs: string[];
  link: { href: string; label: string };
};

/**
 * The group's story as a narrow column of short paragraphs under a stacked
 * title, between two ribbons. Each paragraph darkens from pale grey as it
 * scrolls through the middle of the screen.
 */
export function Principles({ title, paragraphs, link }: PrinciplesProps) {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (!document.documentElement.classList.contains("motion")) return;
      const el = root.current!;
      for (const p of el.querySelectorAll("[data-para]")) {
        gsap.fromTo(
          p,
          { opacity: 0.18 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: p,
              start: "top 85%",
              end: "top 55%",
              scrub: true,
            },
          },
        );
      }
      gsap.fromTo(
        el.querySelectorAll("[data-helix]"),
        { yPercent: 0 },
        {
          yPercent: -30,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );
    },
    { scope: root },
  );

  return (
    <section ref={root} className="relative overflow-hidden bg-paper">
      <div
        aria-hidden
        className="absolute inset-y-0 start-[6%] hidden overflow-hidden md:block"
      >
        <div data-helix>
          <Helix colors={["#1c3c75", "#e9e1cf"]} />
        </div>
      </div>
      <div
        aria-hidden
        className="absolute inset-y-0 end-[6%] hidden overflow-hidden md:block"
      >
        <div data-helix>
          <Helix colors={["#e3ebf5", "#5a7fb8"]} />
        </div>
      </div>

      <div className="relative container-site section-y">
        <div className="mx-auto max-w-[34rem] md:ms-[28%] md:me-auto">
          <h2 className="mb-10 max-w-[9ch] font-display text-display-md uppercase">
            {title}
          </h2>
          <div className="flex flex-col gap-6 text-[1.03rem] leading-[1.5]">
            {paragraphs.map((p) => (
              <p key={p} data-para>
                {p}
              </p>
            ))}
          </div>
          <Button href={link.href} variant="text" className="mt-10">
            {link.label}
          </Button>
        </div>
      </div>
    </section>
  );
}
