import { getTranslations } from "next-intl/server";
import { cn } from "@/lib/cn";
import {
  Button,
  Container,
  Eyebrow,
  Heading,
  Img,
  Text,
} from "@/components/ui";
import { motion } from "@/lib/motion/attrs";

/** padTop: add top spacing when the section before is not paper. */
export async function PartnersCta({
  padTop = false,
}: { padTop?: boolean } = {}) {
  const t = await getTranslations("Home.partners");

  return (
    <section
      className={cn(
        "bg-paper pb-[clamp(6rem,4.667rem+5.926vw,10rem)]",
        padTop && "pt-[clamp(6rem,4.667rem+5.926vw,10rem)]",
      )}
    >
      <Container>
        <div className="relative isolate overflow-hidden rounded-xs text-paper">
          <Img
            src="/images/home/partners-handshake.jpg"
            alt={t("imageAlt")}
            overlay
            frameClassName="absolute inset-0 -z-10"
            sizes="(min-width: 1440px) 1360px, 100vw"
          />
          <div className="absolute inset-0 -z-10 bg-linear-to-r from-ink/75 via-ink/40 to-transparent rtl:bg-linear-to-l" />
          <div className="flex min-h-[28rem] flex-col justify-end gap-6 p-6 md:min-h-[32rem] md:p-12 lg:p-16">
            <Eyebrow {...motion.reveal}>{t("eyebrow")}</Eyebrow>
            <Heading size="display-lg" className="max-w-[16ch]">
              {t("heading")}
            </Heading>
            <Text
              {...motion.reveal}
              size="lg"
              className="max-w-[48ch] opacity-90"
            >
              {t("body")}
            </Text>
            <Button
              {...motion.reveal}
              href="/partners"
              variant="inverse"
              icon="arrow-right"
              className="self-start"
            >
              {t("cta")}
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
