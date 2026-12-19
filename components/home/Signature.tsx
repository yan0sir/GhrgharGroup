"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useId, useRef } from "react";
import { cn } from "@/lib/cn";
import {
  signatureFill,
  signaturePen,
  signatureViewBox,
} from "./signature-path";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Seconds to write the whole signature. */
const WRITE_TIME = 2.6;
/** Seconds the finished signature stays before it is written again. */
const HOLD_TIME = 3;

/**
 * The chairman's signature, written in front of the reader in one unbroken
 * movement. A fine pen tip travels the route a hand would take and the real
 * ink, with its own thick and thin strokes, appears behind it. The pace is
 * even throughout, easing only as the hand sets off and comes to rest.
 * Once signed it stays a few seconds, fades and is written again.
 */
export function Signature({
  label,
  className,
}: {
  label: string;
  className?: string;
}) {
  const root = useRef<SVGSVGElement>(null);
  const maskId = `sig-${useId().replace(/:/g, "")}`;

  useGSAP(
    () => {
      if (!document.documentElement.classList.contains("motion")) return;
      const el = root.current!;
      const pens = gsap.utils.toArray<SVGPathElement>("[data-pen]", el);
      // Hidden until the pen reaches them: a round tip would otherwise show
      // a speck of ink at the start of every stroke ahead of time.
      gsap.set(pens, { strokeDashoffset: 1, autoAlpha: 0 });

      // Lay every stroke end to end, each taking time in proportion to its
      // length, so the tip moves at one steady speed with no gaps...
      const write = gsap.timeline({ paused: true });
      for (const pen of pens) {
        write.set(pen, { autoAlpha: 1 }).to(pen, {
          strokeDashoffset: 0,
          duration: pen.getTotalLength(),
          ease: "none",
        });
      }

      // ...then play that whole run with one gentle ease, like a hand that
      // starts and finishes softly. Hold, fade, clear and sign again, for as
      // long as the signature is on screen.
      const ink = el.querySelector("[data-ink]");
      gsap
        .timeline({
          repeat: -1,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom top",
            toggleActions: "play pause resume pause",
          },
        })
        .to(write, { progress: 1, duration: WRITE_TIME, ease: "sine.inOut" })
        .to(
          ink,
          { opacity: 0, duration: 0.4, ease: "power1.in" },
          `+=${HOLD_TIME}`,
        )
        .set(write, { progress: 0 })
        .set(ink, { opacity: 1 })
        .to({}, { duration: 0.2 });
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
      {/* Explicit bounds: a userSpaceOnUse mask otherwise defaults to a box
          measured from 0,0 that cuts off the lower part of the signature. */}
      <mask
        id={maskId}
        maskUnits="userSpaceOnUse"
        x={0}
        y={0}
        width={1365}
        height={768}
      >
        {signaturePen.map((d) => (
          <path
            key={d.slice(0, 32)}
            data-pen
            d={d}
            pathLength={1}
            fill="none"
            stroke="#fff"
            strokeWidth={18}
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="1 1"
            strokeDashoffset={0}
          />
        ))}
      </mask>
      <path
        data-ink
        d={signatureFill}
        fill="currentColor"
        mask={`url(#${maskId})`}
      />
    </svg>
  );
}
