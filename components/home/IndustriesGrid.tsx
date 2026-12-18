import Image from "next/image";
import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { swatch } from "@/lib/palette";

export type IndustryTile = {
  slug: string;
  name: string;
  image: { src: string; alt: string };
};

// Desktop placement on a 3×3 grid: four photo tiles in a cross round the
// title in the centre, with plain cards in the corners.
const SPOTS = [
  "lg:col-start-2 lg:row-start-1",
  "lg:col-start-1 lg:row-start-2",
  "lg:col-start-3 lg:row-start-2",
  "lg:col-start-2 lg:row-start-3",
];
const CORNERS = [
  "lg:col-start-1 lg:row-start-1",
  "lg:col-start-3 lg:row-start-1",
  "lg:col-start-1 lg:row-start-3",
  "lg:col-start-3 lg:row-start-3",
];

/**
 * Four industries as photo tiles in a cross round a centred title, with
 * plain cards in the corners. Each tile
 * is labelled bottom-left with its name; on hover it floods with its own
 * brand colour, a rule draws across and an arrow appears.
 */
export function IndustriesGrid({
  title,
  tiles,
  all,
}: {
  title: string;
  tiles: IndustryTile[];
  all: { href: string; label: string };
}) {
  return (
    <section className="bg-mist">
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <li className="flex flex-col items-center justify-center gap-6 px-6 py-20 text-center sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-2 lg:py-0">
          <h2
            data-m-lines=""
            className="max-w-[10ch] font-display text-display-lg uppercase"
          >
            {title}
          </h2>
          <Link
            href={all.href}
            className="inline-flex items-center gap-2 link-underline font-label text-label uppercase"
          >
            {all.label}
            <Icon name="arrow-up-right" className="size-3.5 rtl:-scale-x-100" />
          </Link>
        </li>

        {tiles.slice(0, SPOTS.length).map((tile, i) => {
          const s = swatch(i);
          return (
            <li key={tile.slug} className={SPOTS[i]}>
              <Link
                href={`/industries/${tile.slug}`}
                className="group/tile relative isolate flex aspect-[3/2] flex-col justify-end overflow-hidden bg-ink p-3 text-paper transition-colors duration-500 hover:text-(--tile-fg) focus-visible:text-(--tile-fg) md:p-4"
                style={{ "--tile-fg": s.fg } as React.CSSProperties}
              >
                <Image
                  src={tile.image.src}
                  alt={tile.image.alt}
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="-z-20 object-cover transition-transform duration-[1.2s] ease-out-expo group-hover/tile:scale-[1.04]"
                />
                <span className="absolute inset-0 -z-10 bg-linear-to-t from-ink/60 via-transparent to-transparent" />
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 ease-out group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100"
                  style={{ backgroundColor: s.bg }}
                />

                <span
                  aria-hidden
                  className="mb-3 h-px w-0 bg-current transition-[width] duration-700 ease-out-expo group-hover/tile:w-full group-focus-visible/tile:w-full"
                />
                <span className="flex items-end justify-between gap-4">
                  <span className="text-[0.8125rem] leading-tight font-medium">
                    {tile.name}
                  </span>
                  <Icon
                    name="arrow-up-right"
                    className="size-3.5 opacity-0 transition-opacity duration-300 group-hover/tile:opacity-100 group-focus-visible/tile:opacity-100 rtl:-scale-x-100"
                  />
                </span>
              </Link>
            </li>
          );
        })}

        {CORNERS.map((spot) => (
          <li key={spot} aria-hidden className={cn("hidden lg:block", spot)} />
        ))}
      </ul>
    </section>
  );
}
