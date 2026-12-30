import type { Metadata } from "next";
import Image from "next/image";
import { getTranslations } from "next-intl/server";
import { ChairmanMessage } from "@/components/home/ChairmanMessage";
import { NewsLedger } from "@/components/home/NewsLedger";
import { MotionScope } from "@/components/layout";
import { SplitHero } from "@/components/sections";
import { board, latestArticles } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";
import { routes } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Leadership");
  return { title: t("title"), description: t("description") };
}

const portraitSizes =
  "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw";

export default async function LeadershipPage() {
  const t = await getTranslations("Leadership");
  const tHome = await getTranslations("Home");
  const portrait = {
    src: "/images/home/chairman.jpg",
    alt: tHome("chairman.imageAlt"),
  };

  return (
    <MotionScope>
      <SplitHero
        title={t("heading")}
        intro={t("intro")}
        image={portrait}
        block="bg-navy text-paper"
        imageClassName="object-top"
      />

      <ChairmanMessage
        eyebrow={tHome("chairman.eyebrow")}
        title={tHome("chairman.title")}
        quote={tHome.raw("chairman.quoteParts") as string[]}
        signOff={{
          name: tHome("chairman.name"),
          role: tHome("chairman.role"),
          portrait,
          signatureLabel: tHome("chairman.signature"),
        }}
        link={{ href: routes.about, label: t("aboutLink") }}
      />

      <section className="bg-mist pt-16 lg:pt-24">
        <h2
          {...motion.lines}
          className="px-(--gutter) font-display text-display-md uppercase"
        >
          {t("board")}
        </h2>
        <ul className="mt-12 grid sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {board.map((p) => (
            <li
              key={p.slug}
              className="group/person relative isolate flex flex-col border-line sm:border-e lg:last:border-transparent"
            >
              <div
                {...motion.wipe}
                className="relative aspect-[4/5] overflow-hidden bg-ink"
              >
                {/* Two copies, so the colour fades in over the grey one:
                    only opacity and scale change, which stays smooth. */}
                <div className="absolute inset-0 transition-transform duration-[1.2s] ease-out-expo group-hover/person:scale-[1.04]">
                  <Image
                    src={p.image.src}
                    alt={p.image.alt}
                    fill
                    sizes={portraitSizes}
                    className="object-cover object-top grayscale"
                  />
                  <Image
                    src={p.image.src}
                    alt=""
                    fill
                    sizes={portraitSizes}
                    className="object-cover object-top transition-opacity duration-700 ease-out [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/person:opacity-100"
                  />
                </div>
              </div>
              <div className="relative flex flex-1 flex-col px-(--gutter) pt-6 pb-10 lg:px-6">
                <span
                  aria-hidden
                  className="absolute inset-0 -z-10 origin-bottom scale-y-0 bg-gold transition-transform duration-500 ease-out-expo group-hover/person:scale-y-100 motion-reduce:transition-none"
                />
                <h3 className="font-display text-[1.75rem] leading-tight">
                  {p.name}
                </h3>
                <p className="mt-1 text-small font-medium">{p.role}</p>
                <p className="mt-6 max-w-[36ch]">{p.remit}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <NewsLedger
        title={t("press")}
        articles={latestArticles(3).filter((a) => a.type === "press")}
        typeLabel={(type) => tHome(`news.types.${type}`)}
        all={{ href: routes.news, label: t("allNews") }}
      />
    </MotionScope>
  );
}
