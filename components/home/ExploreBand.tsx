import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";

export type ExploreItem = { href: string; body: string; label: string };

/** Pale-blue band with three links onward; each column darkens on hover. */
export function ExploreBand({
  title,
  items,
}: {
  title: string;
  items: ExploreItem[];
}) {
  return (
    <section className="bg-powder text-ink">
      <h2
        data-m-lines=""
        className="container-site mx-auto max-w-[24ch] pt-24 pb-16 text-center font-display text-display-md uppercase md:pt-32"
      >
        {title}
      </h2>
      <ul data-m-stagger="" className="grid md:grid-cols-3">
        {items.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group/col flex h-full min-h-56 flex-col justify-between gap-10 px-(--gutter) pt-6 pb-8 transition-colors duration-300 hover:bg-[#9fbadc] md:border-e md:border-ink/10 md:last:border-e-0"
            >
              <p className="max-w-[30ch] text-small">{item.body}</p>
              <span className="inline-flex items-center gap-2 font-label text-label uppercase">
                {item.label}
                <Icon
                  name="arrow-up-right"
                  className="size-3.5 transition-transform duration-300 group-hover/col:translate-x-[3px] group-hover/col:-translate-y-[3px] rtl:-scale-x-100"
                />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
