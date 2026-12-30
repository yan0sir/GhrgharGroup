"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Icon } from "@/components/ui";
import type { Pillar } from "@/lib/content";
import { swatch } from "@/lib/palette";

/**
 * Full-width colour blocks that open to show what each value means in
 * practice. Native <details>, so it works by keyboard and without JS.
 */
export function PillarList({ pillars }: { pillars: Pillar[] }) {
  return (
    <div>
      {pillars.map((p, i) => {
        const s = swatch(i);
        return (
          <details
            key={p.key}
            name="pillars"
            open={i === 0}
            // Opening one moves everything below it.
            onToggle={() => ScrollTrigger.refresh()}
            className="group/pillar"
            style={{ backgroundColor: s.bg, color: s.fg }}
          >
            <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 px-(--gutter) py-7 focus-visible:-outline-offset-4 md:grid-cols-[7fr_5fr_auto] md:py-9 [&::-webkit-details-marker]:hidden">
              <h3 className="font-display text-[clamp(1.75rem,1rem+3.4vw,4rem)] leading-none uppercase transition-transform duration-500 ease-out-expo group-hover/pillar:translate-x-3 rtl:group-hover/pillar:-translate-x-3">
                {p.title}
              </h3>
              <p className="max-md:col-start-1 max-md:row-start-2">
                {p.summary}
              </p>
              <Icon
                name="plus"
                className="size-7 transition-transform duration-500 ease-out-expo group-open/pillar:rotate-45 max-md:row-span-2 max-md:row-start-1"
              />
            </summary>
            <ul className="grid gap-8 px-(--gutter) pt-4 pb-12 md:grid-cols-3 md:gap-10 md:pb-16">
              {p.points.map((point) => (
                <li
                  key={point.title}
                  className="border-t border-current/40 pt-4"
                >
                  <h4 className="font-display text-[1.5rem] leading-tight">
                    {point.title}
                  </h4>
                  <p className="mt-3 max-w-[40ch]">{point.body}</p>
                </li>
              ))}
            </ul>
          </details>
        );
      })}
    </div>
  );
}
