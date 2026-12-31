import Image from "next/image";
import { type ReactNode, ViewTransition } from "react";
import { Link } from "@/i18n/navigation";
import type { ImageRef } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";

/**
 * Hero for inner pages, after the home page opening: a full-bleed photo that
 * runs up behind the see-through header, with
 * an optional back link top-left, the title bottom-left
 * and tags bottom-right. An intro, if given, follows in a narrow column.
 */
export function DetailHero({
  backHref,
  backLabel,
  title,
  intro,
  tags,
  image,
  morph,
}: {
  backHref?: string;
  backLabel?: string;
  title: string;
  intro?: string;
  tags?: ReactNode;
  image: ImageRef;
  /** Matches the photo that opened this page, so it grows into the hero. */
  morph?: { name: string; sizes: string };
}) {
  return (
    <>
      <section
        {...motion.hero}
        data-under-header=""
        className="relative isolate -mt-(--header-h) flex h-[min(100svh,64rem)] min-h-[36rem] flex-col justify-between overflow-hidden text-paper"
      >
        <MaybeMorph name={morph?.name}>
          {/* The dark backing sits with the photo: on the section it would cover
              the photo while that grows in from the previous page. */}
          <div className="absolute inset-0 -z-20 overflow-hidden bg-ink">
            <div {...motion.parallax} className="absolute inset-0">
              <div className="hero-settle absolute inset-0">
                {morph && (
                  // The file the clicked photo already loaded, so there is
                  // something to show while the full size arrives.
                  <Image
                    src={image.src}
                    alt=""
                    fill
                    loading="eager"
                    sizes={morph.sizes}
                    className="object-cover"
                  />
                )}
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  priority
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </MaybeMorph>
        <div className="absolute inset-0 -z-10 bg-linear-to-t from-ink/70 via-ink/15 to-ink/25" />
        {backHref && (
          // Keeps the back link readable over bright photos.
          <div className="absolute inset-x-0 top-0 -z-10 h-[calc(var(--header-h)*2.75)] bg-linear-to-b from-midnight/50 via-midnight/50 via-55% to-transparent" />
        )}
        <div className="px-(--gutter) pt-[calc(var(--header-h)+1rem)]">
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
            className="max-w-[14ch] font-display text-display-xl text-balance uppercase max-sm:text-[10.4vw]"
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

function MaybeMorph({
  name,
  children,
}: {
  name?: string;
  children: ReactNode;
}) {
  if (!name) return children;
  return (
    <ViewTransition name={name} share="morph" default="none">
      {children}
    </ViewTransition>
  );
}
