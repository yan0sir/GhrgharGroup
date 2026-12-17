import { swatch } from "@/lib/palette";
import type { Value } from "@/lib/content";

/**
 * Values as full-width colour cards that stack as you scroll: each one sticks
 * a little lower than the last, so the earlier ones stay visible as strips.
 */
export function ValueStack({ values }: { values: Value[] }) {
  return (
    <section className="bg-mist px-(--gutter) pt-6 pb-[12vh]">
      <ol className="flex flex-col gap-[12vh]">
        {values.map((v, i) => {
          const s = swatch([0, 3, 4, 1][i % 4]);
          return (
            <li
              key={v.key}
              className="sticky flex h-[min(70svh,44rem)] flex-col justify-between overflow-hidden p-[clamp(1rem,0.6rem+1.6vw,2rem)]"
              style={{
                top: `calc(3.5rem + 1.25rem + ${i} * 3.25rem)`,
                backgroundColor: s.bg,
                color: s.fg,
              }}
            >
              <div className="flex items-start justify-between gap-6 font-label text-label uppercase">
                <span className="tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="opacity-80">{v.title}</span>
              </div>
              <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
                <h3 className="font-display text-display-2xl">{v.title}</h3>
                <p className="max-w-[34ch] text-body-lg lg:mb-4">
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
