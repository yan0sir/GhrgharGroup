"use client";

import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useState } from "react";
import { Icon } from "@/components/ui";
import type { Pillar } from "@/lib/content";
import { cn } from "@/lib/cn";
import { swatch } from "@/lib/palette";

/**
 * Full-width colour blocks that open, one at a time, to show what each value
 * means in practice.
 */
export function PillarList({ pillars }: { pillars: Pillar[] }) {
  const [open, setOpen] = useState<string | null>(pillars[0]?.key ?? null);

  return (
    <div>
      {pillars.map((p, i) => {
        const s = swatch(i);
        const on = open === p.key;
        return (
          <section
            key={p.key}
            className="group/pillar"
            style={{ backgroundColor: s.bg, color: s.fg }}
          >
            <h3>
              <button
                type="button"
                aria-expanded={on}
                aria-controls={`pillar-${p.key}`}
                onClick={() => setOpen(on ? null : p.key)}
                className="grid w-full grid-cols-[1fr_auto] items-center gap-x-6 gap-y-2 px-(--gutter) py-7 text-start focus-visible:-outline-offset-4 md:grid-cols-[7fr_5fr_auto] md:py-9"
              >
                <span className="font-display text-[clamp(1.75rem,1rem+3.4vw,4rem)] leading-none uppercase transition-transform duration-700 ease-out-expo group-hover/pillar:translate-x-3 rtl:group-hover/pillar:-translate-x-3">
                  {p.title}
                </span>
                <span className="max-md:col-start-1 max-md:row-start-2">
                  {p.summary}
                </span>
                <Icon
                  name="plus"
                  className={cn(
                    "size-7 transition-transform duration-700 ease-out-expo max-md:row-span-2 max-md:row-start-1",
                    on && "rotate-45",
                  )}
                />
              </button>
            </h3>
            <div
              id={`pillar-${p.key}`}
              inert={!on}
              // Opening one moves everything below it.
              onTransitionEnd={(e) => {
                if (e.propertyName === "grid-template-rows")
                  ScrollTrigger.refresh();
              }}
              className={cn(
                "grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.65,0,0.35,1)]",
                on ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
              )}
            >
              <div className="overflow-hidden">
                <ul
                  className={cn(
                    "grid gap-8 px-(--gutter) pt-4 pb-12 transition-[opacity,translate] duration-700 ease-out-expo md:grid-cols-3 md:gap-10 md:pb-16",
                    on ? "opacity-100 delay-200" : "translate-y-4 opacity-0",
                  )}
                >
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
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
