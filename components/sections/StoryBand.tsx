import Image from "next/image";
import type { ReactNode } from "react";
import { Button } from "@/components/ui";
import type { ImageRef } from "@/lib/content";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion/attrs";

/** One example, told beside its photo, with a link to the full story. */
export function StoryBand({
  title,
  body,
  link,
  image,
  block,
  lead,
}: {
  title: string;
  body: string;
  link: { href: string; label: string; external?: boolean };
  image: ImageRef;
  /** Background and text colour of the text side. */
  block: string;
  /** Shown above the title: a large figure or a short label. */
  lead?: ReactNode;
}) {
  return (
    <section className="grid lg:grid-cols-[7fr_5fr]">
      <div
        {...motion.image}
        className="relative min-h-[22rem] overflow-hidden bg-mist lg:min-h-[38rem]"
      >
        <div {...motion.pan} className="absolute inset-x-0 -inset-y-[9%]">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 58vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>
      <div
        className={cn(
          "flex flex-col justify-between gap-14 px-(--gutter) py-12 lg:py-14",
          block,
        )}
      >
        <div>{lead}</div>
        <div className="flex flex-col items-start gap-6">
          <h2
            {...motion.lines}
            className="font-display text-display-md text-balance uppercase"
          >
            {title}
          </h2>
          <div
            {...motion.reveal}
            className="flex max-w-[46ch] flex-col items-start gap-6"
          >
            <p className="text-body-lg text-pretty">{body}</p>
            <Button href={link.href} external={link.external} variant="text">
              {link.label}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
