import Image from "next/image";
import { Button } from "@/components/ui";
import type { Value } from "@/lib/content";

/**
 * Mission and vision as two large statements beside a full-bleed photo, with
 * the values as full-width ruled lines below: name, then what it means. The
 * whole section fits one screen under the header on desktop. Every line is
 * readable at rest; hover only adds the gold.
 */
export function GroupPurpose({
  title,
  statements,
  values,
  link,
  image,
}: {
  title: string;
  /** Mission and vision. */
  statements: Value[];
  values: Value[];
  link: { href: string; label: string };
  image: { src: string; alt: string };
}) {
  return (
    <section className="flex flex-col bg-mist text-ink lg:min-h-[calc(100svh-var(--header-h))]">
      <div className="grid flex-1 lg:grid-cols-[7fr_5fr]">
        <div className="flex flex-col justify-between gap-12 px-(--gutter) pt-16 pb-12 lg:gap-8 lg:pt-[clamp(1.5rem,5svh,3.5rem)] lg:pb-[clamp(1.5rem,4svh,2.5rem)]">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2
              data-m-lines=""
              className="max-w-[14ch] font-display text-display-md uppercase"
            >
              {title}
            </h2>
            <Button href={link.href} variant="text">
              {link.label}
            </Button>
          </div>
          <dl
            data-m-stagger=""
            className="grid gap-10 md:grid-cols-2 md:gap-x-12"
          >
            {statements.map((s) => (
              <div key={s.key} className="border-t-2 border-gold pt-4">
                <dt className="text-small opacity-70">{s.title}</dt>
                <dd className="mt-3 font-display text-[clamp(1.375rem,1.1rem+0.9vw,2rem)] leading-[1.2] text-pretty">
                  {s.statement}
                </dd>
              </div>
            ))}
          </dl>
        </div>
        <div
          data-m-image=""
          className="relative min-h-[18rem] overflow-hidden bg-ink max-lg:order-first"
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
        </div>
      </div>

      <dl data-m-stagger="">
        {values.map((v) => (
          <div
            key={v.key}
            className="group/value relative isolate grid items-baseline gap-x-6 gap-y-1 border-t border-line px-(--gutter) py-5 md:grid-cols-[7fr_5fr] lg:py-[clamp(0.625rem,1.7svh,1.125rem)]"
          >
            <span
              aria-hidden
              className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-out-expo group-hover/value:scale-y-100 motion-reduce:transition-none"
            />
            <dt className="font-display text-[clamp(1.75rem,1.3rem+1.6vw,2.75rem)] leading-none uppercase transition-transform duration-500 ease-out-expo group-hover/value:translate-x-3 rtl:group-hover/value:-translate-x-3">
              {v.title}
            </dt>
            <dd className="text-body md:ps-(--gutter)">{v.statement}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
