import type { ReactNode } from "react";
import { Container, Grid, Heading, Img, Text } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import type { ImageRef } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";

/**
 * Hero for detail pages (industry, company): back-link eyebrow, title, tags and
 * intro on one side, a large image on the other.
 */
export function DetailHero({
  backHref,
  backLabel,
  title,
  intro,
  tags,
  image,
}: {
  backHref: string;
  backLabel: string;
  title: string;
  intro?: string;
  tags?: ReactNode;
  image: ImageRef;
}) {
  return (
    <section
      {...motion.hero}
      className="bg-paper pt-10 pb-16 md:pt-14 lg:pb-24"
    >
      <Container>
        <Grid className="items-end gap-y-10">
          <div className="col-span-4 flex flex-col gap-6 md:col-span-8 lg:col-span-5">
            <Link
              {...motion.reveal}
              href={backHref}
              className="inline-flex items-center gap-2 self-start font-label text-label uppercase opacity-70 transition-opacity hover:opacity-100"
            >
              <span aria-hidden className="rtl:-scale-x-100">
                ←
              </span>
              {backLabel}
            </Link>
            <Heading as="h1" size="display-lg" className="text-balance">
              {title}
            </Heading>
            {tags && (
              <div {...motion.reveal} className="flex flex-wrap gap-1.5">
                {tags}
              </div>
            )}
            {intro && (
              <Text {...motion.reveal} size="lg">
                {intro}
              </Text>
            )}
          </div>
          <Img
            src={image.src}
            alt={image.alt}
            priority
            frameClassName="col-span-4 aspect-[4/3] rounded-xs md:col-span-8 lg:col-span-7"
            sizes="(min-width: 1440px) 790px, (min-width: 1024px) 56vw, 100vw"
          />
        </Grid>
      </Container>
    </section>
  );
}
