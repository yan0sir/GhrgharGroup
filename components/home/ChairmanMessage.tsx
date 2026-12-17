"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { Helix } from "./Helix";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ChairmanMessageProps = {
  eyebrow: string;
  title: string;
  /** The message, one sentence or short paragraph per entry. */
  quote: string[];
  signOff: {
    role: string;
    portrait: { src: string; alt: string };
    /** The chairman's signature (image file from the client). */
    signature?: { src: string; alt: string };
  };
  link: { href: string; label: string };
};

/**
 * The chairman's message as a narrow column between two ribbons: a stacked
 * title, the quote in short paragraphs that darken from pale grey as they
 * scroll through the screen, then the signature and sign-off.
 */
export function ChairmanMessage({
  eyebrow,
  title,
  quote,
  signOff,
  link,
}: ChairmanMessageProps) {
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
      gsap.from(el.querySelector("[data-signoff]"), {
        opacity: 0,
        y: 24,
        duration: 1.2,
        ease: "expo.out",
        scrollTrigger: {
          trigger: el.querySelector("[data-signoff]"),
          start: "top 90%",
          once: true,
        },
      });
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

  const last = quote.length - 1;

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
        <figure className="mx-auto max-w-[36rem] md:ms-[28%] md:me-auto">
          <p className="mb-6 font-label text-label uppercase opacity-60">
            {eyebrow}
          </p>
          <h2 className="mb-10 max-w-[10ch] font-display text-display-md uppercase">
            {title}
          </h2>
          <blockquote className="flex flex-col gap-5 font-display text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] leading-[1.3]">
            {quote.map((p, i) => (
              <p key={p} data-para>
                {i === 0 && "“"}
                {p}
                {i === last && "”"}
              </p>
            ))}
          </blockquote>

          <figcaption
            data-signoff
            className="mt-12 flex items-end gap-5 border-t border-line pt-6"
          >
            <span className="relative size-16 shrink-0 overflow-hidden bg-mist md:size-20">
              <Image
                src={signOff.portrait.src}
                alt={signOff.portrait.alt}
                fill
                sizes="80px"
                className="object-cover object-top"
              />
            </span>
            <span className="flex flex-col gap-2">
              {signOff.signature && (
                <Image
                  src={signOff.signature.src}
                  alt={signOff.signature.alt}
                  width={220}
                  height={80}
                  className="h-12 w-auto md:h-14"
                />
              )}
              <span className="font-label text-label uppercase">
                {signOff.role}
              </span>
            </span>
          </figcaption>

          <Button href={link.href} variant="text" className="mt-10">
            {link.label}
          </Button>
        </figure>
      </div>
    </section>
  );
}
