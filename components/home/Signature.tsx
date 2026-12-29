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
const WRITE_TIME = 4;
/** Seconds the finished signature stays before it is written again. */
const HOLD_TIME = 3;
/** Pen width while writing: narrow, so it never uncovers a letter to come. */
const PEN = 12;
/** Pen width that uncovers every last edge of the ink. */
const PEN_FULL = 18;
/** Distance between the points the pen's pace is worked out from. */
const STEP = 3;
/** How much faster the pen moves between strokes than on the paper. */
const LIFT_SPEED = 3.5;

const clamp = gsap.utils.clamp;

/**
 * When the pen reaches each point of each stroke, on one shared clock. Like
 * a hand, it slows into tight turns and runs through long strokes; between
 * strokes it only takes as long as the lift needs.
 */
function timeStrokes(pens: SVGPathElement[]) {
  let clock = 0;
  let from: DOMPoint | undefined;
  const strokes = pens.map((pen) => {
    const length = pen.getTotalLength();
    const count = Math.max(2, Math.ceil(length / STEP));
    const points = Array.from({ length: count + 1 }, (_, i) =>
      pen.getPointAtLength((length * i) / count),
    );
    const heading = (i: number, j: number) =>
      Math.atan2(points[j].y - points[i].y, points[j].x - points[i].x);
    const pace = points.map((_, i) => {
      if (i < 2 || i > count - 2) return 1;
      const turn = heading(i, i + 2) - heading(i - 2, i);
      const angle = Math.abs(Math.atan2(Math.sin(turn), Math.cos(turn)));
      return clamp(0.5, 1.35, 1.35 - angle);
    });

    if (from) {
      clock +=
        Math.hypot(points[0].x - from.x, points[0].y - from.y) / LIFT_SPEED;
    }
    from = points[count];
    const times = [clock];
    for (let i = 1; i <= count; i++) {
      // Averaged over its neighbours, so the pace changes gradually.
      const near = pace.slice(Math.max(0, i - 5), i + 6);
      const speed = near.reduce((sum, p) => sum + p, 0) / near.length;
      clock += length / count / speed;
      times.push(clock);
    }
    return { pen, times };
  });
  return { strokes, total: clock };
}

/** Uncover the ink up to a moment on the shared clock. */
function writeUpTo(
  strokes: ReturnType<typeof timeStrokes>["strokes"],
  t: number,
) {
  for (const { pen, times } of strokes) {
    const last = times.length - 1;
    let done = 0;
    if (t >= times[last]) done = 1;
    else if (t > times[0]) {
      const i = times.findIndex((time) => time > t);
      done = (i - 1 + (t - times[i - 1]) / (times[i] - times[i - 1])) / last;
    }
    pen.style.strokeDashoffset = String(1 - done);
    // Hidden until the pen gets there: its round tip would otherwise leave a
    // speck of ink at the start of every stroke ahead of time.
    pen.style.visibility = done > 0 ? "visible" : "hidden";
  }
}

/**
 * The chairman's signature, signed live: one pen, one letter after another
 * from left to right. The pen travels the route a hand would take and the
 * real ink, with its own thick and thin strokes, appears behind it. Once
 * signed it stays a few seconds, fades and is signed again.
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
      const { strokes, total } = timeStrokes(pens);
      const hand = { t: 0 };
      const write = () => writeUpTo(strokes, hand.t);
      gsap.set(pens, { attr: { "stroke-width": PEN } });
      write();

      // Sign, hold, fade, clear and sign again, for as long as the signature
      // is on screen.
      const ink = el.querySelector("[data-ink]");
      gsap
        .timeline({
          id: "signature",
          repeat: -1,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            end: "bottom top",
            toggleActions: "play pause resume pause",
          },
        })
        .to(hand, {
          t: total,
          duration: WRITE_TIME,
          ease: "none",
          onUpdate: write,
        })
        .to(pens, { attr: { "stroke-width": PEN_FULL }, duration: 0.2 })
        .to(
          ink,
          { opacity: 0, duration: 0.4, ease: "power1.in" },
          `+=${HOLD_TIME}`,
        )
        .set(hand, { t: 0, onComplete: write })
        .set(pens, { attr: { "stroke-width": PEN } })
        .set(ink, { opacity: 1 })
        .to({}, { duration: 0.3 });

      // Leaving the page puts the finished signature back.
      return () => {
        for (const { pen } of strokes) pen.removeAttribute("style");
      };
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
            strokeWidth={PEN_FULL}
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
