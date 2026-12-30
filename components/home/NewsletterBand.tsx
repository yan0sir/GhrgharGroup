import Image from "next/image";
import { NewsletterForm } from "@/components/sections/NewsletterForm";

/**
 * Full-width photo split by thin grid lines, with a centred call to stay in
 * touch and the newsletter field.
 */
export function NewsletterBand({
  title,
  image,
  grid = true,
}: {
  title: string;
  image: { src: string; alt: string };
  /** Thin gold grid lines over the photo (home page). */
  grid?: boolean;
}) {
  return (
    <section className="bg-paper px-(--gutter)">
      <div
        data-m-image=""
        className="relative isolate flex min-h-[min(80svh,46rem)] items-center justify-center overflow-hidden text-paper"
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className="-z-20 object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-ink/35" />
        {grid && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 grid grid-cols-3 grid-rows-2"
          >
            {Array.from({ length: 6 }, (_, i) => (
              <span key={i} className="border-e border-b border-gold/60" />
            ))}
          </div>
        )}
        <div className="flex w-full flex-col items-center gap-8 px-6 text-center">
          <h2
            data-m-lines=""
            className="font-display text-display-md uppercase"
          >
            {title}
          </h2>
          <NewsletterForm compact />
        </div>
      </div>
    </section>
  );
}
