import Image from "next/image";
import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import type { Article } from "@/lib/content";
import { cn } from "@/lib/cn";
import { swatch } from "@/lib/palette";

// Card placement on large screens: [left %, top %, width %], plus scroll speed.
const layout = [
  { pos: "lg:start-[4%] lg:top-[2%] lg:w-[22%]", speed: -0.15 },
  { pos: "lg:end-[5%] lg:top-[8%] lg:w-[18%]", speed: 0.1 },
  { pos: "lg:start-[33%] lg:top-[60%] lg:w-[28%]", speed: -0.05 },
];

/**
 * News cards scattered round a centred title, each with a vertical type tag
 * down its edge. On large screens the cards move at different speeds.
 */
export function NewsScatter({
  title,
  articles,
  typeLabel,
  all,
}: {
  title: string;
  articles: Article[];
  typeLabel: (type: Article["type"]) => string;
  all: { href: string; label: string };
}) {
  return (
    <section className="relative bg-paper section-y">
      <div className="relative container-site lg:min-h-[64rem]">
        <h2
          data-m-lines=""
          className="mx-auto mb-14 max-w-[12ch] text-center font-display text-display-md uppercase lg:absolute lg:inset-x-0 lg:top-[20%] lg:mb-0"
        >
          {title}
        </h2>
        <ul className="grid gap-12 sm:grid-cols-2 lg:block">
          {articles.slice(0, layout.length).map((a, i) => {
            const s = swatch(i + 2);
            return (
              <li
                key={a.slug}
                data-m-reveal=""
                data-m-speed={layout[i].speed}
                className={cn("lg:absolute", layout[i].pos)}
              >
                <Link
                  href={`/news/${a.slug}`}
                  className="group/card flex flex-col gap-3"
                >
                  <span className="relative block ps-6">
                    <span
                      className="absolute inset-y-0 start-0 flex w-6 items-end justify-center pb-2 font-label text-[0.625rem] tracking-[0.06em] uppercase"
                      style={{ backgroundColor: s.bg, color: s.fg }}
                    >
                      <span className="-rotate-180 [writing-mode:vertical-rl]">
                        {typeLabel(a.type)}
                      </span>
                    </span>
                    <span className="relative block aspect-[4/3] overflow-hidden bg-mist">
                      <Image
                        src={a.image.src}
                        alt={a.image.alt}
                        fill
                        sizes="(min-width: 1024px) 30vw, (min-width: 640px) 50vw, 100vw"
                        className="object-cover transition-transform duration-[1.2s] ease-out-expo group-hover/card:scale-[1.05]"
                      />
                    </span>
                  </span>
                  <span className="flex items-start justify-between gap-4 ps-6">
                    <span className="max-w-[34ch] text-small leading-snug text-pretty">
                      {a.title}
                    </span>
                    <Icon
                      name="arrow-up-right"
                      className="mt-0.5 size-3.5 shrink-0 transition-transform duration-300 group-hover/card:translate-x-[3px] group-hover/card:-translate-y-[3px] rtl:-scale-x-100"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
        <div className="mt-14 flex justify-center lg:absolute lg:inset-x-0 lg:top-[48%] lg:mt-0">
          <Link
            href={all.href}
            className="inline-flex items-center gap-2 link-underline font-label text-label uppercase"
          >
            {all.label}
            <Icon name="arrow-up-right" className="size-3.5 rtl:-scale-x-100" />
          </Link>
        </div>
      </div>
    </section>
  );
}
