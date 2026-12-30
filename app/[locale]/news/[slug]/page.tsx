import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations } from "next-intl/server";
import { MotionScope } from "@/components/layout";
import { Icon } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { articleBySlug, articles, latestArticles } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";
import { routes } from "@/lib/site";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/news/[slug]">): Promise<Metadata> {
  const article = articleBySlug[(await params).slug];
  if (!article) return {};
  return { title: article.title, description: article.summary };
}

const date = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default async function ArticlePage({
  params,
}: PageProps<"/[locale]/news/[slug]">) {
  const article = articleBySlug[(await params).slug];
  if (!article) notFound();

  const t = await getTranslations("News");
  const tTypes = await getTranslations("Home.news.types");
  const more = latestArticles(articles.length).filter(
    (a) => a.slug !== article.slug,
  );

  return (
    <MotionScope>
      <article>
        <header
          {...motion.hero}
          className="flex flex-col gap-14 bg-navy px-(--gutter) pt-8 pb-12 text-paper lg:gap-24 lg:pb-16"
        >
          <Link
            {...motion.reveal}
            href={routes.news}
            className="group/back inline-flex items-center gap-2 self-start font-label text-label uppercase"
          >
            <Icon
              name="arrow-left"
              className="transition-transform duration-300 ease-out-expo group-hover/back:-translate-x-1 rtl:-scale-x-100"
            />
            <span className="link-underline">{t("back")}</span>
          </Link>
          <div>
            <p {...motion.reveal} className="mb-6">
              {[article.source, tTypes(article.type)]
                .filter(Boolean)
                .join(", ")}
              {" · "}
              <time dateTime={article.date}>
                {date.format(new Date(article.date))}
              </time>
            </p>
            <h1
              {...motion.lines}
              className="max-w-[24ch] font-display text-[clamp(2rem,1.3rem+2.8vw,4rem)] leading-[1.08] text-balance"
            >
              {article.title}
            </h1>
          </div>
        </header>

        <div className="grid bg-paper lg:grid-cols-[5fr_7fr]">
          <div className="relative min-h-[24rem] overflow-hidden bg-mist lg:min-h-[44rem]">
            <Image
              src={article.image.src}
              alt={article.image.alt}
              fill
              priority
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover object-top"
            />
          </div>
          <div className="flex max-w-[48rem] flex-col gap-6 px-(--gutter) py-12 lg:px-16 lg:py-16">
            <p className="mb-4 font-display text-[clamp(1.375rem,1.1rem+0.9vw,1.875rem)] leading-[1.25] text-pretty">
              {article.summary}
            </p>
            {article.body.map((p) => (
              <p key={p} className="max-w-[65ch] text-body-lg text-pretty">
                {p}
              </p>
            ))}
            {article.source && (
              <p className="mt-6 border-t border-line pt-5 text-small opacity-80">
                {t("source", { source: article.source })}
              </p>
            )}
          </div>
        </div>
      </article>

      <section className="bg-mist pt-16 lg:pt-20">
        <h2
          {...motion.lines}
          className="px-(--gutter) font-display text-display-md uppercase"
        >
          {t("more")}
        </h2>
        <ul {...motion.stagger} className="mt-12">
          {more.map((a) => (
            <li key={a.slug} className="border-t border-line">
              <Link
                href={`/news/${a.slug}`}
                className="group/item relative isolate grid grid-cols-[1fr_auto] items-center gap-x-8 gap-y-3 px-(--gutter) py-8 focus-visible:-outline-offset-4 md:grid-cols-[7fr_4fr_auto]"
              >
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-out-expo group-hover/item:scale-y-100 group-focus-visible/item:scale-y-100 motion-reduce:transition-none"
                />
                <span className="max-w-[40ch] font-display text-[clamp(1.25rem,1.1rem+0.7vw,1.75rem)] leading-tight">
                  {a.title}
                </span>
                <span className="text-small max-md:row-start-2">
                  {[
                    a.source ?? tTypes(a.type),
                    date.format(new Date(a.date)),
                  ].join(", ")}
                </span>
                <Icon
                  name="arrow-up-right"
                  className="size-5 rtl:-scale-x-100"
                />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </MotionScope>
  );
}
