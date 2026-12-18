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

/**
 * The chairman's signature, signed in front of the reader. A pen inside a
 * mask follows the route a hand would take: the letters join up, the pen
 * lifts and pauses between strokes, and the i is dotted after the word.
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
      const strokes = gsap.utils.toArray<SVGPathElement>(
        "[data-pen]",
        root.current,
      );
      gsap.set(strokes, { strokeDashoffset: 1 });

      const tl = gsap.timeline({
        paused: true,
        scrollTrigger: {
          trigger: root.current,
          start: "top 85%",
          once: true,
          onEnter: () => {
            tl.play();
          },
        },
      });
      // A steady hand: each stroke takes time in proportion to its length,
      // easing in as the pen lands and out as it lifts.
      const SPEED = 1500; // signature units per second
      strokes.forEach((p, i) => {
        tl.to(p, {
          strokeDashoffset: 0,
          duration: Math.max(0.12, p.getTotalLength() / SPEED),
          ease: "sine.inOut",
        });
        if (signaturePen[i].pause)
          tl.to({}, { duration: signaturePen[i].pause });
      });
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
        {signaturePen.map(({ d }) => (
          <path
            key={d.slice(0, 24)}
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
      <path d={signatureFill} fill="currentColor" mask={`url(#${maskId})`} />
    </svg>
  );
}
