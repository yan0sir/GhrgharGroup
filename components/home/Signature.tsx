"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef } from "react";
import { cn } from "@/lib/cn";
import {
  signatureFill,
  signaturePen,
  signatureViewBox,
} from "./signature-path";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * The chairman's signature, written in front of the reader. A pen glides
 * along the route a hand would take at a steady pace: the letters join up,
 * it lifts and pauses between strokes, and the i is dotted after the word.
 * Once signed, the pen line settles into the exact ink of the original.
 */
export function Signature({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const root = useRef<SVGSVGElement>(null);

  useGSAP(
    () => {
      if (!document.documentElement.classList.contains("motion")) return;
      const el = root.current!;
      const lines = gsap.utils.toArray<SVGPathElement>("[data-pen]", el);
      const ink = el.querySelector("[data-ink]");
      gsap.set(lines, { strokeDashoffset: 1, opacity: 1 });
      gsap.set(ink, { opacity: 0 });

      const tl = gsap.timeline({
        paused: true,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          once: true,
          onEnter: () => {
            tl.play();
          },
        },
      });

      const SPEED = 950; // path units per second while laying ink
      const GLIDE = 2800; // faster when moving back over laid ink
      lines.forEach((line, i) => {
        const seg = signaturePen[i];
        const prevLift = i === 0 || signaturePen[i - 1].lift > 0;
        if (seg.travel) tl.to({}, { duration: seg.travel / GLIDE });
        tl.to(line, {
          strokeDashoffset: 0,
          duration: Math.max(0.08, line.getTotalLength() / SPEED),
          // Ease only where the pen lands or lifts; glide in between.
          ease:
            prevLift && seg.lift
              ? "sine.inOut"
              : prevLift
                ? "sine.in"
                : seg.lift
                  ? "sine.out"
                  : "none",
        });
        if (seg.lift) tl.to({}, { duration: seg.lift });
      });
      tl.to(
        ink,
        { opacity: 1, duration: 0.8, ease: "power1.inOut" },
        "+=0.1",
      ).to(lines, { opacity: 0, duration: 0.8, ease: "power1.inOut" }, "<");
    },
    { scope: root },
  );

  return (
    <svg
      ref={root}
      role="img"
      aria-label={label}
      viewBox={signatureViewBox}
      className={cn("text-navy", className)}
    >
      {/* The exact ink: shown as is without motion, faded in once signed. */}
      <path data-ink d={signatureFill} fill="currentColor" />
      {signaturePen.map(({ d }) => (
        <path
          key={d.slice(0, 32)}
          data-pen
          d={d}
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth={5.5}
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeDasharray="1 1"
          strokeDashoffset={1}
          opacity={0}
        />
      ))}
    </svg>
  );
}
