import { Container, Eyebrow, Img } from "@/components/ui";
import type { ImageRef } from "@/lib/content";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion/attrs";

/** 2–4 images. The first spans wider on large screens when there are 3. */
export function Gallery({
  title,
  images,
}: {
  title: string;
  images: ImageRef[];
}) {
  if (images.length === 0) return null;
  return (
    <section aria-label={title} className="bg-paper section-y-sm">
      <Container>
        <Eyebrow {...motion.reveal} className="mb-6">
          {title}
        </Eyebrow>
        <ul
          {...motion.stagger}
          className={cn(
            "grid gap-4 md:gap-6",
            images.length === 1 ? "grid-cols-1" : "md:grid-cols-2",
            images.length === 3 && "lg:grid-cols-3",
          )}
        >
          {images.map((image) => (
            <li key={image.src}>
              <Img
                src={image.src}
                alt={image.alt}
                frameClassName="aspect-[4/3] rounded-xs"
                className="transition-transform duration-1000 ease-out-expo hover:scale-[1.04]"
                sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
              />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
