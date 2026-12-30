import Image from "next/image";
import { NewsletterForm } from "@/components/sections/NewsletterForm";

/**
 * Full-width photo with a centred call to stay in touch and the newsletter
 * field. The photo starts large and settles back as the page scrolls, while
 * its frame stays put.
 */
export function NewsletterBand({
  title,
  image,
}: {
  title: string;
  image: { src: string; alt: string };
}) {
  return (
    <section className="bg-paper px-(--gutter) pt-20 lg:pt-32">
      <div className="relative isolate flex min-h-[min(80svh,46rem)] items-center justify-center overflow-hidden text-paper">
        <div data-m-zoom="" className="absolute inset-0 -z-20">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="absolute inset-0 -z-10 bg-ink/35" />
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
