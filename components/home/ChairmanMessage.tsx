"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { useRef } from "react";
import { Button } from "@/components/ui";
import { Signature } from "./Signature";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type ChairmanMessageProps = {
  eyebrow: string;
  title: string;
  /** The message, one sentence or short paragraph per entry. */
  quote: string[];
  signOff: {
    name: string;
    role: string;
    portrait: { src: string; alt: string };
    signatureLabel: string;
  };
  link: { href: string; label: string };
};

/**
 * The chairman's message in two columns: the stacked title with the
 * sign-off below it on one side, and on the other the quote, in short
 * paragraphs that darken from pale grey as they scroll through the screen,
 * signed underneath at the far edge.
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
    },
    { scope: root },
  );

  const last = quote.length - 1;

  return (
    <section ref={root} className="relative overflow-hidden bg-paper">
      <div className="relative container-site section-y">
        <figure className="grid gap-y-8 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-x-16 lg:gap-x-24">
          {/* Left: title, then the sign-off and link. */}
          <div className="flex flex-col max-md:contents">
            <p className="-mb-4 font-label text-label uppercase opacity-60 md:mb-6">
              {eyebrow}
            </p>
            <h2 className="max-w-[10ch] font-display text-display-md uppercase">
              {title}
            </h2>

            <figcaption
              data-signoff
              className="flex items-center gap-5 max-md:order-3 md:mt-auto md:pt-16"
            >
              <span className="relative size-[5.2rem] shrink-0 overflow-hidden bg-mist md:size-[6.5rem]">
                <Image
                  src={signOff.portrait.src}
                  alt={signOff.portrait.alt}
                  fill
                  sizes="104px"
                  className="object-cover object-top"
                />
              </span>
              <span className="flex flex-col gap-1">
                <span className="font-display text-h3 uppercase">
                  {signOff.name}
                </span>
                <span className="font-label text-label uppercase opacity-60">
                  {signOff.role}
                </span>
              </span>
            </figcaption>

            <Button
              href={link.href}
              variant="text"
              className="self-start max-md:order-4 md:mt-8"
            >
              {link.label}
            </Button>
          </div>

          {/* Right: the message, signed underneath. */}
          <div className="max-md:order-2 md:pt-10">
            <blockquote className="flex flex-col gap-5 font-display text-[clamp(1.25rem,1.1rem+0.6vw,1.625rem)] leading-[1.3]">
              {quote.map((p, i) => (
                <p key={p} data-para>
                  {i === 0 && "“"}
                  {p}
                  {i === last && "”"}
                </p>
              ))}
            </blockquote>

            <Signature
              label={signOff.signatureLabel}
              className="ms-auto mt-10 h-auto w-[min(20.8rem,72%)]"
            />
          </div>
        </figure>
      </div>
    </section>
  );
}
