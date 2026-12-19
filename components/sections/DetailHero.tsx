import Image from "next/image";
import type { ReactNode } from "react";
import { Link } from "@/i18n/navigation";
import type { ImageRef } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";

/**
 * Hero for inner pages, after the home page opening: a full-bleed photo split
 * by thin grid lines, an optional back link top-left, the title bottom-left
 * and tags bottom-right. An intro, if given, follows in a narrow column.
 */
export function DetailHero({
  backHref,
  backLabel,
  title,
  intro,
  tags,
  image,
}: {
  backHref?: string;
  backLabel?: string;
  title: string;
  intro?: string;
  tags?: ReactNode;
  image: ImageRef;
}) {
  return (
    <>
      <section
        {...motion.hero}
        className="relative isolate flex h-[min(calc(100svh-var(--header-h)),60rem)] min-h-[32rem] flex-col justify-between overflow-hidden bg-ink text-paper"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          priority
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/60 via-ink/10 to-ink/25" />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 grid grid-cols-2 grid-rows-2 md:grid-cols-3"
        >
          {Array.from({ length: 6 }, (_, i) => (
            <span
              key={i}
              className="border-e border-b border-paper/50 max-md:[&:nth-child(n+5)]:hidden"
            />
          ))}
        </div>

        <div className="p-3 md:p-4">
          {backHref && backLabel && (
            <Link
              {...motion.reveal}
              href={backHref}
              className="group/back inline-flex items-center gap-2 font-label text-label uppercase"
            >
              <span
                aria-hidden
                className="transition-transform duration-300 ease-out-expo group-hover/back:-translate-x-1 rtl:-scale-x-100"
              >
                ←
              </span>
              <span className="link-underline">{backLabel}</span>
            </Link>
          )}
        </div>

        <div className="flex flex-col gap-6 px-(--gutter) pb-6 md:flex-row md:items-end md:justify-between">
          <h1
            {...motion.lines}
            className="max-w-[12ch] font-display text-display-xl text-balance uppercase"
          >
            {title}
          </h1>
          {tags && (
            <div
              {...motion.reveal}
              className="flex flex-wrap gap-1.5 md:mb-2 md:max-w-[33%] md:justify-end"
            >
              {tags}
            </div>
          )}
        </div>
      </section>

      {intro && (
        <section className="bg-paper">
          <div className="container-site py-16 md:py-24">
            <p
              {...motion.reveal}
              className="max-w-[38rem] text-body-lg text-pretty md:ms-[28%]"
            >
              {intro}
            </p>
          </div>
        </section>
      )}
    </>
  );
}
