import Image from "next/image";
import type { ReactNode } from "react";
import type { ImageRef } from "@/lib/content";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion/attrs";

/**
 * Page opening in two halves: the title on a block of brand colour, and a
 * photo beside it. Fills the screen under the header on desktop.
 */
export function SplitHero({
  title,
  intro,
  image,
  block,
  imageClassName,
  children,
}: {
  title: string;
  intro: string;
  image: ImageRef;
  /** Background and text colour of the title block. */
  block: string;
  imageClassName?: string;
  children?: ReactNode;
}) {
  return (
    <section
      {...motion.hero}
      className="grid lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-2"
    >
      <div
        className={cn(
          "flex min-h-[min(60svh,30rem)] flex-col justify-between gap-16 px-(--gutter) pt-12 pb-10 lg:pt-[clamp(2rem,7svh,5rem)]",
          block,
        )}
      >
        <h1
          {...motion.lines}
          className="max-w-[11ch] font-display text-[clamp(2.75rem,1.7rem+4vw,5.5rem)] leading-[0.95] uppercase"
        >
          {title}
        </h1>
        <div
          {...motion.reveal}
          className="flex max-w-[34rem] flex-col items-start gap-8"
        >
          <p className="text-body-lg text-pretty">{intro}</p>
          {children}
        </div>
      </div>
      <div className="hero-wipe relative min-h-[26rem] overflow-hidden bg-mist">
        <div {...motion.parallax} className="absolute inset-0">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            priority
            sizes="(min-width: 1024px) 50vw, 100vw"
            className={cn("hero-settle object-cover", imageClassName)}
          />
        </div>
      </div>
    </section>
  );
}
