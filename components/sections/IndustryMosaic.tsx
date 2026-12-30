import Image from "next/image";
import { ViewTransition } from "react";
import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import type { ImageRef } from "@/lib/content";
import { cn } from "@/lib/cn";

export type MosaicItem = {
  slug: string;
  name: string;
  summary: string;
  count: string;
  image: ImageRef;
};

/** Shared with the industry page, which opens on the same file. */
export const tileSizes =
  "(min-width: 1024px) 66vw, (min-width: 640px) 50vw, 100vw";

/** Width of each tile out of 12, row by row: 8+4, 4+4+4, 4+8, 7+5. */
const spans = [
  "lg:col-span-8",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-4",
  "lg:col-span-8",
  "lg:col-span-7",
  "lg:col-span-5",
];

/**
 * The industries as an uneven wall of photos. On hover the name rises, a
 * gold line draws in and the summary appears; on touch screens the summary
 * is always there.
 */
export function IndustryMosaic({ items }: { items: MosaicItem[] }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-12">
      {items.map((item, i) => (
        <li
          key={item.slug}
          data-m-wipe=""
          className={cn(
            "sm:last:col-span-2",
            spans[i % spans.length],
            i === items.length - 1 && "lg:last:col-span-5",
          )}
        >
          <Link
            href={`/industries/${item.slug}`}
            className="group/tile relative isolate block h-[25rem] overflow-hidden bg-midnight text-paper focus-visible:-outline-offset-4 lg:h-[clamp(24rem,62svh,36rem)]"
          >
            <ViewTransition
              name={`industry-${item.slug}`}
              share="morph"
              default="none"
            >
              <span className="absolute inset-0 -z-20 overflow-hidden">
                <Image
                  src={item.image.src}
                  alt=""
                  fill
                  sizes={tileSizes}
                  className="object-cover transition-transform duration-[1.6s] ease-out-expo group-hover/tile:scale-[1.06]"
                />
              </span>
            </ViewTransition>
            <span className="absolute inset-0 -z-10 bg-linear-to-t from-midnight/90 via-midnight/25 to-transparent" />
            <span className="absolute inset-x-0 top-0 -z-10 h-32 bg-linear-to-b from-midnight/75 to-transparent" />
            <span
              aria-hidden
              className="absolute inset-0 -z-10 bg-midnight/35 opacity-0 transition-opacity duration-700 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100"
            />
            <span className="absolute end-6 top-6 text-small">
              {item.count}
            </span>
            <span className="absolute inset-x-6 bottom-6 lg:inset-x-8 lg:bottom-7">
              <span className="flex items-end justify-between gap-4 transition-transform duration-700 ease-out-expo group-focus-visible/tile:translate-y-0 [@media(hover:hover)]:translate-y-[4.75rem] [@media(hover:hover)]:group-hover/tile:translate-y-0">
                <span className="font-display text-[clamp(1.75rem,1.3rem+1.5vw,2.75rem)] leading-none text-balance uppercase">
                  {item.name}
                </span>
                <Icon name="arrow-up-right" className="size-6" />
              </span>
              <span
                aria-hidden
                className="mt-4 block h-px origin-left bg-gold transition-transform duration-700 ease-out-expo group-focus-visible/tile:scale-x-100 rtl:origin-right [@media(hover:hover)]:scale-x-0 [@media(hover:hover)]:group-hover/tile:scale-x-100"
              />
              <span className="mt-3 block h-12 max-w-[44ch] text-body leading-normal transition-opacity duration-500 group-focus-visible/tile:opacity-100 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/tile:opacity-100 [@media(hover:hover)]:group-hover/tile:delay-150">
                {item.summary}
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
