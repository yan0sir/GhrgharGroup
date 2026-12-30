import Image from "next/image";
import { Button, Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import type { Article } from "@/lib/content";
import { swatch } from "@/lib/palette";

const date = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

/**
 * The latest story as a full-height photo with its headline on a colour
 * block, and earlier ones as blocks stacked beside it that flood on hover. Fills the
 * screen under the header on desktop.
 */
export function NewsLedger({
  title,
  articles,
  typeLabel,
  all,
  as: Title = "h2",
}: {
  title: string;
  articles: Article[];
  typeLabel: (type: Article["type"]) => string;
  /** Link to the newsroom; leave out on the newsroom itself. */
  all?: { href: string; label: string };
  as?: "h1" | "h2";
}) {
  const [lead, ...rest] = articles;
  const meta = (a: Article) =>
    [a.source ?? typeLabel(a.type), date.format(new Date(a.date))].join(", ");

  return (
    <section className="grid bg-paper lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[7fr_5fr]">
      <Link
        href={`/news/${lead.slug}`}
        className="group/lead relative flex min-h-[calc(100svh-var(--header-h))] items-end overflow-hidden bg-ink focus-visible:-outline-offset-4"
      >
        <Image
          src={lead.image.src}
          alt={lead.image.alt}
          fill
          sizes="(min-width: 1024px) 58vw, 100vw"
          className="object-cover object-top transition-transform duration-[1.2s] ease-out-expo group-hover/lead:scale-[1.03]"
        />
        <span className="relative flex w-full max-w-[36rem] flex-col gap-8 bg-navy p-6 text-paper md:p-8">
          <span className="font-display text-[clamp(1.375rem,1.1rem+1.1vw,2.125rem)] leading-[1.15] text-balance">
            {lead.title}
          </span>
          <span className="flex items-center justify-between gap-6 text-small">
            {meta(lead)}
            <Icon
              name="arrow-up-right"
              className="size-5 transition-transform duration-300 group-hover/lead:translate-x-1 group-hover/lead:-translate-y-1 rtl:-scale-x-100"
            />
          </span>
        </span>
      </Link>

      <div className="flex flex-col">
        <div className="flex flex-wrap items-end justify-between gap-6 px-(--gutter) pt-16 pb-10 lg:pt-[clamp(1.5rem,5svh,3.5rem)] lg:pb-[clamp(1.25rem,4svh,2.5rem)]">
          <Title
            data-m-lines=""
            className="font-display text-display-md uppercase"
          >
            {title}
          </Title>
          {all && (
            <Button href={all.href} variant="text">
              {all.label}
            </Button>
          )}
        </div>
        <ul className="flex flex-1 flex-col">
          {rest.map((a, i) => {
            const s = swatch(i + 1);
            return (
              <li key={a.slug} className="flex flex-1 border-t border-line">
                <Link
                  href={`/news/${a.slug}`}
                  className="group/item relative isolate grid w-full grid-cols-[1fr_7rem] gap-6 px-(--gutter) py-8 transition-colors duration-300 hover:text-(--fg) focus-visible:text-(--fg) focus-visible:-outline-offset-4 md:grid-cols-[1fr_10rem] lg:py-[clamp(1rem,3svh,2rem)]"
                  style={{ "--fg": s.fg } as React.CSSProperties}
                >
                  <span
                    aria-hidden
                    className="absolute inset-0 -z-10 origin-bottom scale-y-0 transition-transform duration-500 ease-out-expo group-hover/item:scale-y-100 group-focus-visible/item:scale-y-100 motion-reduce:transition-none"
                    style={{ backgroundColor: s.bg }}
                  />
                  <span className="flex flex-col justify-between gap-6">
                    <span className="font-display text-[clamp(1.125rem,1rem+0.6vw,1.5rem)] leading-tight text-pretty">
                      {a.title}
                    </span>
                    <span className="text-small opacity-80">{meta(a)}</span>
                  </span>
                  <span className="relative aspect-square self-end overflow-hidden bg-mist">
                    <Image
                      src={a.image.src}
                      alt={a.image.alt}
                      fill
                      sizes="160px"
                      className="object-cover"
                    />
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
