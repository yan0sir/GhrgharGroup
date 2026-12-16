import { getTranslations } from "next-intl/server";
import {
  Button,
  Container,
  Eyebrow,
  Heading,
  Img,
  Text,
} from "@/components/ui";
import { NewsletterForm } from "./NewsletterForm";
import { motion } from "@/lib/motion/attrs";

/** Varsity's "Stay close to what's next" card: careers + newsletter. */
export async function CareersCard() {
  const t = await getTranslations("Home.careers");

  return (
    <section className="bg-paper section-y">
      <Container>
        <div className="relative isolate overflow-hidden rounded-xs text-paper">
          <Img
            src="/images/home/careers-flag-dubai.jpg"
            alt={t("imageAlt")}
            overlay
            frameClassName="absolute inset-0 -z-10"
            className="brightness-75"
            sizes="(min-width: 1440px) 1360px, 100vw"
          />
          <div className="flex min-h-[32rem] flex-col items-center justify-center gap-6 px-6 py-16 text-center md:min-h-[36rem]">
            <Eyebrow {...motion.reveal}>{t("eyebrow")}</Eyebrow>
            <Heading size="display-lg" className="max-w-[14ch]">
              {t("heading")}
            </Heading>
            <Text {...motion.reveal} size="lg" className="opacity-90">
              {t("body")}
            </Text>
            <Button
              {...motion.reveal}
              href="/careers"
              variant="inverse"
              icon="arrow-right"
            >
              {t("cta")}
            </Button>
            <div
              {...motion.reveal}
              className="mt-6 flex w-full justify-center text-start"
            >
              <NewsletterForm />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
