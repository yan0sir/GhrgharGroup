import Image from "next/image";
import { ViewTransition } from "react";
import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import type { ImageRef } from "@/lib/content";
import { cn } from "@/lib/cn";

/** Shared with the company page, which opens on the same file. */
export const cardSizes =
  "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";

/**
 * A company as a photo with its name beneath. The photo grows into the hero
 * of the company's page when it is opened.
 */
export function CompanyPhotoCard({
  slug,
  name,
  meta,
  image,
  className,
}: {
  slug: string;
  name: string;
  meta?: string;
  image: ImageRef;
  className?: string;
}) {
  return (
    <Link
      href={`/companies/${slug}`}
      className={cn("group/card flex flex-col", className)}
    >
      <ViewTransition name={`company-${slug}`} share="morph" default="none">
        <span className="relative block aspect-[4/3] overflow-hidden bg-stone">
          <Image
            src={image.src}
            alt=""
            fill
            sizes={cardSizes}
            className="object-cover transition-transform duration-[1.4s] ease-out-expo group-hover/card:scale-[1.05]"
          />
        </span>
      </ViewTransition>
      <span className="relative flex flex-1 items-start justify-between gap-4 pt-4 pb-5">
        <span
          aria-hidden
          className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gold transition-transform duration-700 ease-out-expo group-hover/card:scale-x-100 rtl:origin-right"
        />
        <span>
          <span className="block font-display text-[1.375rem] leading-tight">
            {name}
          </span>
          {meta && (
            <span className="mt-1 block text-small opacity-75">{meta}</span>
          )}
        </span>
        <Icon
          name="arrow-up-right"
          className="mt-1.5 size-4 transition-transform duration-500 ease-out-expo group-hover/card:translate-x-1 group-hover/card:-translate-y-1 rtl:-scale-x-100"
        />
      </span>
    </Link>
  );
}
