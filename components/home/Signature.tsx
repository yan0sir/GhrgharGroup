"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useId, useRef } from "react";
import { cn } from "@/lib/cn";
import {
  signatureFill,
  signatureStrokes,
  signatureViewBox,
} from "./signature-path";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * The chairman's signature, signed in front of the reader: a thick pen traces
 * each outline of the mark from left to right inside a mask, so the ink
 * appears stroke by stroke when the signature scrolls into view.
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
      const lengths = strokes.map((p) => p.getTotalLength());
      const total = lengths.reduce((a, b) => a + b, 0);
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
      strokes.forEach((p, i) => {
        tl.to(p, {
          strokeDashoffset: 0,
          // Long strokes take longer, like a real pen; ~2.6s in all.
          duration: Math.max(0.12, (lengths[i] / total) * 2.6),
          ease: "power1.inOut",
        });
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
        {signatureStrokes.map((d) => (
          <path
            key={d.slice(0, 24)}
            data-pen
            d={d}
            pathLength={1}
            fill="none"
            stroke="#fff"
            strokeWidth={26}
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
