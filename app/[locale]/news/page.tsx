import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { NewsletterBand } from "@/components/home/NewsletterBand";
import { NewsLedger } from "@/components/home/NewsLedger";
import { MotionScope } from "@/components/layout";
import { articles, latestArticles } from "@/lib/content";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("News");
  return { title: t("title"), description: t("description") };
}

export default async function NewsPage() {
  const t = await getTranslations("News");
  const tHome = await getTranslations("Home");

  return (
    <MotionScope>
      <NewsLedger
        as="h1"
        title={t("title")}
        articles={latestArticles(articles.length)}
        typeLabel={(type) => tHome(`news.types.${type}`)}
      />
      <div className="bg-paper pt-(--gutter) pb-(--gutter)">
        <NewsletterBand
          grid={false}
          title={tHome("newsletter.title")}
          image={{
            src: "/images/home/hero-port.jpg",
            alt: tHome("newsletter.imageAlt"),
          }}
        />
      </div>
    </MotionScope>
  );
}
