import type { Value } from "@/lib/content";
import { swatch } from "@/lib/palette";

/** Height of the strip each card leaves showing above the next one. */
const STRIP = 3.25;

/**
 * Values as full-width colour cards that stack as you scroll: each one sticks
 * a little lower than the last, so the earlier ones stay visible as strips.
 * The finished stack holds for a moment, then leaves in one piece.
 */
export function ValueStack({ values }: { values: Value[] }) {
  const last = values.length - 1;
  return (
    <section className="bg-mist px-(--gutter) pt-6 pb-16">
      <ol className="flex flex-col gap-[12vh] after:h-[6vh]">
        {values.map((v, i) => {
          const s = swatch([0, 3, 4, 1][i % 4]);
          return (
            <li
              key={v.key}
              className="sticky flex flex-col justify-between overflow-hidden p-[clamp(1rem,0.6rem+1.6vw,2rem)]"
              style={{
                top: `calc(var(--header-h) + 1.25rem + ${i * STRIP}rem)`,
                // Always leaves room for the strips above it on one screen.
                height: `min(44rem, calc(100svh - var(--header-h) - ${last * STRIP + 2.5}rem))`,
                // Lines up every card's end, so they all let go together.
                marginBottom: `${(last - i) * STRIP}rem`,
                backgroundColor: s.bg,
                color: s.fg,
              }}
            >
              <div className="flex items-start justify-between gap-6 font-label text-label uppercase">
                <span aria-hidden className="tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span aria-hidden className="opacity-80">
                  {v.title}
                </span>
              </div>
              <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between lg:gap-10">
                <h3 className="font-display text-[clamp(2.25rem,11vw,6rem)] leading-[0.9] tracking-[-0.03em] lg:text-[clamp(5rem,min(10vw,24svh),12rem)]">
                  {v.title}
                </h3>
                <p className="max-w-[34ch] text-body-lg lg:mb-2 lg:w-[24ch] lg:shrink-0">
                  {v.statement}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
