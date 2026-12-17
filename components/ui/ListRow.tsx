import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import { swatch } from "@/lib/palette";
import { Icon } from "./Icon";

type ListRowProps = {
  href: string;
  title: string;
  /** Small label under the title (industry, company count…). */
  label?: string;
  description?: string;
  /** Right-hand meta, e.g. country tags. */
  meta?: ReactNode;
  /** e.g. "01". */
  index?: string;
  className?: string;
};

/** Stable swatch per title, so a row keeps its colour wherever it appears. */
const colourFor = (title: string) =>
  swatch([...title].reduce((n, c) => n + c.charCodeAt(0), 0));

/**
 * Varsity-style list row: hairline on top, title + label, description,
 * meta, ↗. Whole row is the link; hover floods it with an accent colour.
 */
export function ListRow({
  href,
  title,
  label,
  description,
  meta,
  index,
  className,
}: ListRowProps) {
  return (
    <li
      className={cn("border-t border-(--line,var(--color-line))", className)}
      style={
        {
          "--row-bg": colourFor(title).bg,
          "--row-fg": colourFor(title).fg,
        } as React.CSSProperties
      }
    >
      <Link
        href={href}
        className="group/row -mx-3 grid grid-cols-[1fr_auto] items-start gap-x-6 gap-y-3 px-3 py-5 transition-colors duration-300 hover:bg-(--row-bg) hover:text-(--row-fg) md:py-6 lg:grid-cols-12 lg:items-center"
      >
        <div className="flex items-baseline gap-4 lg:col-span-5">
          {index && (
            <span className="w-6 shrink-0 font-label text-label tabular-nums opacity-50">
              {index}
            </span>
          )}
          <div>
            <h3 className="font-display text-h3 uppercase transition-transform duration-500 ease-out-expo group-hover/row:translate-x-2 rtl:group-hover/row:-translate-x-2">
              {title}
            </h3>
            {label && (
              <p className="mt-1.5 font-label text-[0.6875rem] tracking-[0.06em] uppercase opacity-70">
                {label}
              </p>
            )}
          </div>
        </div>
        <span className="row-span-2 self-center lg:order-last lg:col-span-1 lg:row-span-1 lg:justify-self-end">
          <Icon
            name="arrow-up-right"
            className="size-4 transition-transform duration-300 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:rotate-45 rtl:-scale-x-100"
          />
        </span>
        {description && (
          <p className="font-label text-[0.6875rem] leading-[1.45] tracking-[0.06em] uppercase lg:col-span-4">
            {description}
          </p>
        )}
        {meta && (
          <div className="flex flex-wrap gap-1.5 lg:col-span-2">{meta}</div>
        )}
      </Link>
    </li>
  );
}
