"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * The group name across the full width of the footer. Its letters rise one
 * after another as the footer comes into view.
 */
export function FooterWordmark({ text }: { text: string }) {
  const root = useRef<HTMLParagraphElement>(null);

  useGSAP(
    () => {
      if (!document.documentElement.classList.contains("motion")) return;
      gsap.from(root.current!.querySelectorAll("[data-letter]"), {
        yPercent: 105,
        duration: 1.4,
        stagger: 0.06,
        ease: "expo.out",
        scrollTrigger: { trigger: root.current, start: "top 95%", once: true },
      });
    },
    { scope: root },
  );

  return (
    <p
      ref={root}
      aria-label={text}
      className="flex justify-between overflow-hidden font-display text-[calc((100vw-2*var(--gutter))*0.196)] leading-[0.78] uppercase"
    >
      {Array.from(text).map((letter, i) => (
        <span
          key={i}
          aria-hidden
          data-letter
          className="inline-block pt-[0.06em]"
        >
          {letter}
        </span>
      ))}
    </p>
  );
}
