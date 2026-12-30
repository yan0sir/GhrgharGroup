import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { MotionScope } from "@/components/layout";
import { policy } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Privacy");
  return { title: t("title"), description: t("description") };
}

export default async function PrivacyPage() {
  const t = await getTranslations("Privacy");

  return (
    <MotionScope>
      <header
        {...motion.hero}
        className="bg-sand px-(--gutter) pt-24 pb-12 lg:pt-40 lg:pb-16"
      >
        <h1
          {...motion.lines}
          className="font-display text-display-xl uppercase"
        >
          {t("title")}
        </h1>
      </header>
      <div className="bg-paper pb-24 lg:pb-32">
        {policy.map((s) => (
          <section
            key={s.title}
            className="grid gap-x-8 gap-y-5 border-b border-line px-(--gutter) py-10 lg:grid-cols-[5fr_7fr] lg:py-14"
          >
            <h2 className="font-display text-[clamp(1.5rem,1.3rem+0.8vw,2rem)] leading-tight">
              {s.title}
            </h2>
            <div className="max-w-[65ch] text-body-lg">
              {s.paragraphs?.map((p) => (
                <p key={p}>{p}</p>
              ))}
              {s.list && (
                <ul className="flex list-disc flex-col gap-3 ps-5 marker:text-gold">
                  {s.list.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              )}
            </div>
          </section>
        ))}
      </div>
    </MotionScope>
  );
}
