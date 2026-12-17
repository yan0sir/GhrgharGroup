import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export type CrossTile = {
  href: string;
  name: string;
  role: string;
  image: { src: string; alt: string };
};

// Grid cells (of a 3×3) for the four tiles: top, left, right, bottom.
const cells = [
  "md:col-start-2 md:row-start-1",
  "md:col-start-1 md:row-start-2",
  "md:col-start-3 md:row-start-2",
  "md:col-start-2 md:row-start-3",
];

/**
 * A 3×3 grid with the title in the centre and four photo tiles in a cross,
 * each labelled with a name and role. Corners stay empty.
 */
export function PeopleCross({
  title,
  tiles,
}: {
  title: string;
  tiles: CrossTile[];
}) {
  return (
    <section className="bg-mist">
      <div className="grid grid-cols-2 md:grid-cols-3 md:grid-rows-3">
        <h2
          data-m-lines=""
          className="col-span-2 flex aspect-[3/2] items-center justify-center bg-paper p-6 text-center font-display text-display-md uppercase md:col-span-1 md:col-start-2 md:row-start-2"
        >
          <span className="max-w-[11ch]">{title}</span>
        </h2>
        {tiles.slice(0, 4).map((tile, i) => (
          <Link
            key={tile.href + tile.name}
            href={tile.href}
            data-m-image=""
            className={cn(
              "group/tile relative isolate aspect-[3/2] overflow-hidden bg-ink text-paper",
              cells[i],
            )}
          >
            <Image
              src={tile.image.src}
              alt={tile.image.alt}
              fill
              sizes="(min-width: 768px) 33vw, 50vw"
              className="-z-10 object-cover transition-transform duration-[1.2s] ease-out-expo group-hover/tile:scale-[1.06]"
            />
            <span className="absolute inset-0 -z-10 bg-linear-to-t from-ink/60 via-transparent to-transparent transition-opacity duration-500 group-hover/tile:opacity-80" />
            <span className="absolute start-3 bottom-3 flex flex-col text-[0.6875rem] leading-[1.35] transition-transform duration-500 ease-out-expo group-hover/tile:-translate-y-1 md:start-4 md:bottom-4">
              <span className="text-powder">{tile.name}</span>
              <span>{tile.role}</span>
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}
