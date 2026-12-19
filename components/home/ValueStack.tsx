import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Icon } from "@/components/ui";
import type { Value } from "@/lib/content";

type ValueStackProps = {
  eyebrow: string;
  /** The group's mission, set in small capitals in the first column. */
  mission: string;
  /** Exactly four values: two ruled columns, one narrow, one photo card. */
  values: Value[];
  link: { href: string; label: string };
  images: {
    strip: { src: string; alt: string };
    card: { src: string; alt: string };
  };
};

const num = (i: number) => String(i + 1).padStart(2, "0");

/** A small underlined label followed by a dot. */
function Tag({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2 font-label text-[0.6875rem] tracking-[0.06em] uppercase">
      <span className="underline underline-offset-4">{children}</span>
      <span aria-hidden className="size-1 rounded-full bg-current" />
    </span>
  );
}

/** A large number sitting on a hairline rule, top end of a column. */
function Numeral({ i }: { i: number }) {
  return (
    <div className="flex items-start justify-end border-b border-sand/50 pb-4">
      <span className="font-sans text-[clamp(3.5rem,2.6rem+3vw,5.5rem)] leading-none font-light tabular-nums">
        {num(i)}
      </span>
    </div>
  );
}

/**
 * The group's values as one dark panel ruled into columns: a wide column
 * with a photo strip and the first value as a headline, narrower columns
 * for the next ones, and a light photo card inset at the end.
 */
export function ValueStack({
  eyebrow,
  mission,
  values,
  link,
  images,
}: ValueStackProps) {
  const [lead, ...rest] = values;
  const middle = rest.slice(0, -1);
  const last = rest[rest.length - 1];

  return (
    <section className="bg-sand px-(--gutter) section-y">
      <div
        data-m-reveal
        className="relative grid bg-midnight p-[clamp(1rem,0.6rem+1.6vw,1.75rem)] text-sand lg:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,1.2fr)]"
      >
        {/* Wide first column. */}
        <article className="flex flex-col pb-8 lg:min-h-[38rem] lg:pe-6 lg:pb-0">
          <div className="relative">
            <p className="absolute start-0 top-0 max-w-[16ch] font-label text-[0.6875rem] leading-snug tracking-[0.06em] uppercase">
              {eyebrow}
            </p>
            <Numeral i={0} />
          </div>
          <div className="mt-5">
            <Tag>{lead.title}</Tag>
          </div>
          <div
            data-m-image
            className="relative mt-8 aspect-[2/1] w-[min(100%,20rem)] overflow-hidden bg-ink"
          >
            <Image
              src={images.strip.src}
              alt={images.strip.alt}
              fill
              sizes="320px"
              className="object-cover brightness-75 grayscale-[0.6]"
            />
          </div>
          <h3 className="mt-8 max-w-[18ch] font-sans text-[clamp(1.75rem,1.3rem+1.5vw,2.75rem)] leading-[1.1] font-light">
            {lead.statement}
          </h3>
          <p className="mt-6 max-w-[46ch] font-label text-[0.75rem] leading-relaxed tracking-[0.04em] uppercase">
            {mission} —
          </p>
          <div className="mt-auto flex justify-end border-sand/50 pt-10 lg:border-b lg:pb-4">
            <Link href={link.href} className="hover:opacity-70">
              <Tag>{link.label}</Tag>
            </Link>
          </div>
        </article>

        {/* Narrow middle columns. */}
        {middle.map((v, k) => (
          <article
            key={v.key}
            className="flex flex-col border-t border-sand/50 py-8 lg:border-s lg:border-t-0 lg:px-6 lg:py-0"
          >
            <Numeral i={k + 1} />
            <div className="mt-5">
              <Tag>{v.title}</Tag>
            </div>
            <p className="mt-6 max-w-[22ch] text-[clamp(1.0625rem,0.95rem+0.4vw,1.375rem)] leading-snug font-light">
              {v.statement}
            </p>
            <Link
              href={link.href}
              aria-label={`${v.title}: ${link.label}`}
              className="mt-10 grid size-7 place-items-center self-center rounded-full bg-sand text-midnight transition-transform hover:scale-110 lg:mt-auto rtl:-scale-x-100"
            >
              <Icon name="arrow-right" className="size-3.5" />
            </Link>
          </article>
        ))}

        {/* Light photo card, inset after a last rule. */}
        <div className="border-t border-sand/50 pt-6 lg:border-s lg:border-t-0 lg:ps-3 lg:pt-0">
          <article className="flex h-full flex-col bg-sand p-2 text-midnight">
            <div
              data-m-image
              className="relative aspect-[4/3] overflow-hidden bg-ink lg:aspect-auto lg:min-h-[16rem] lg:flex-[1_1_0]"
            >
              <Image
                src={images.card.src}
                alt={images.card.alt}
                fill
                sizes="(min-width: 1024px) 24vw, 100vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col gap-8 px-2 pt-5 pb-3">
              <p className="max-w-[34ch] font-label text-[0.75rem] leading-relaxed font-medium tracking-[0.04em] uppercase">
                {num(values.length - 1)} {last.title}: {last.statement} —
              </p>
              <div className="flex items-end justify-between">
                <Tag>{last.title}</Tag>
                <Icon
                  name="arrow-up-right"
                  className="size-5 rotate-90 rtl:-rotate-180"
                />
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
