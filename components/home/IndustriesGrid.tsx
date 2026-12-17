import Image from "next/image";
import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";

export type IndustryTile = {
  slug: string;
  name: string;
  meta: string;
  image: { src: string; alt: string };
};

/**
 * The nine industries as a 3×3 wall of photo tiles split by thin lines, each
 * labelled bottom-left like the hero tiles. Photos ease in on hover.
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
    <section className="bg-paper">
      <div className="container-site flex flex-col items-center gap-8 pt-24 pb-16 text-center md:pt-32">
        <h2
          data-m-lines=""
          className="max-w-[14ch] font-display text-display-lg uppercase"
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
      </div>

      <ul
        data-m-stagger=""
        className="grid grid-cols-1 gap-px bg-paper sm:grid-cols-2 lg:grid-cols-3"
      >
        {tiles.map((tile) => (
          <li key={tile.slug}>
            <Link
              href={`/industries/${tile.slug}`}
              className="group/tile relative isolate flex aspect-[3/2] items-end justify-between overflow-hidden bg-ink p-3 text-paper md:p-4"
            >
              <Image
                src={tile.image.src}
                alt={tile.image.alt}
                fill
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                className="-z-10 object-cover transition-transform duration-[1.2s] ease-out-expo group-hover/tile:scale-[1.06]"
              />
              <span className="absolute inset-0 -z-10 bg-linear-to-t from-ink/65 via-ink/5 to-transparent transition-colors duration-500 group-hover/tile:bg-ink/20" />
              <span className="flex flex-col gap-1 transition-transform duration-500 ease-out-expo group-hover/tile:-translate-y-1">
                <span className="font-display text-h3 uppercase">
                  {tile.name}
                </span>
                <span className="text-[0.6875rem] tracking-[0.06em] text-powder uppercase">
                  {tile.meta}
                </span>
              </span>
              <Icon
                name="arrow-right"
                className="mb-1 size-4 transition-transform duration-300 ease-out-expo group-hover/tile:translate-x-1 rtl:-scale-x-100"
              />
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
