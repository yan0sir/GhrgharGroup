import type { Stat } from "@/lib/content";
import { cn } from "@/lib/cn";
import { countAttrs } from "@/lib/motion/attrs";

const blocks = [
  "bg-navy text-paper",
  "bg-gold text-ink",
  "bg-powder text-ink",
  "bg-midnight text-sand",
];

/** The group's figures as edge-to-edge colour blocks. */
export function FigureBand({ title, stats }: { title: string; stats: Stat[] }) {
  return (
    <section aria-label={title}>
      <dl
        className={cn(
          "grid sm:grid-cols-2",
          stats.length === 3 ? "lg:grid-cols-3" : "lg:grid-cols-4",
        )}
      >
        {stats.map((s, i) => (
          <div
            key={s.label}
            className={cn(
              "flex min-h-64 flex-col-reverse justify-between gap-10 px-(--gutter) py-8 lg:min-h-[24rem]",
              stats.length === 3 && "sm:last:col-span-2 lg:last:col-span-1",
              blocks[i % blocks.length],
            )}
          >
            <dt className="border-t border-current/40 pt-4">
              <span className="block text-body-lg">{s.label}</span>
              <span className="mt-1 block min-h-[3em] text-small">
                {s.caption}
              </span>
            </dt>
            <dd
              {...countAttrs(s.value)}
              className="font-display text-[clamp(4.5rem,3rem+5vw,8rem)] leading-[0.85]"
            >
              {s.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
