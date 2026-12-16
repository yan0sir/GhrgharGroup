import { getTranslations } from "next-intl/server";
import { Button, Container, Img, Section, Tag } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { latestArticles } from "@/lib/content";
import { SectionIntro } from "./SectionIntro";
import { motion } from "@/lib/motion/attrs";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

export async function LatestNews() {
  const t = await getTranslations("Home.news");
  const items = latestArticles(3);

  return (
    <Section tone="cream">
      <Container>
        <SectionIntro
          eyebrow={t("eyebrow")}
          heading={t("heading")}
          action={
            <Button href="/news" variant="text">
              {t("viewAll")}
            </Button>
          }
        />
        <ul
          {...motion.stagger}
          className="mt-16 grid gap-x-6 gap-y-14 md:grid-cols-2 lg:mt-20 lg:grid-cols-3"
        >
          {items.map((article) => (
            <li key={article.slug}>
              <Link
                href={`/news/${article.slug}`}
                className="group/card flex flex-col gap-5"
              >
                <Img
                  src={article.image.src}
                  alt={article.image.alt}
                  frameClassName="aspect-[4/3] rounded-xs"
                  className="transition-transform duration-700 ease-out-expo group-hover/card:scale-[1.03]"
                  sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                />
                <div className="flex flex-wrap items-center gap-x-3 gap-y-2 font-label text-label uppercase">
                  <Tag>{t(`types.${article.type}`)}</Tag>
                  {article.source && <span>{article.source}</span>}
                  <time dateTime={article.date} className="opacity-60">
                    {dateFormat.format(new Date(article.date))}
                  </time>
                </div>
                <h3 className="font-display text-h3 font-medium text-pretty underline-offset-4 group-hover/card:underline">
                  {article.title}
                </h3>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
