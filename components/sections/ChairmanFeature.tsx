import { getTranslations } from "next-intl/server";
import {
  Button,
  Container,
  Eyebrow,
  Grid,
  Img,
  Section,
} from "@/components/ui";
import { motion } from "@/lib/motion/attrs";

export async function ChairmanFeature() {
  const t = await getTranslations("Home.chairman");

  return (
    <Section tone="navy">
      <Container>
        <Grid className="items-center">
          <Img
            src="/images/home/chairman.jpg"
            alt={t("imageAlt")}
            frameClassName="col-span-4 aspect-square rounded-xs md:col-span-5 lg:col-span-5"
            className="grayscale"
            sizes="(min-width: 1024px) 40vw, (min-width: 768px) 60vw, 100vw"
          />
          <figure className="col-span-4 flex flex-col gap-8 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <Eyebrow {...motion.reveal}>{t("eyebrow")}</Eyebrow>
            <blockquote
              {...motion.reveal}
              className="font-display text-[clamp(1.375rem,1.1rem+1.2vw,2.25rem)] leading-[1.2] font-medium text-pretty"
            >
              <p>&ldquo;{t("quote")}&rdquo;</p>
            </blockquote>
            {/* TODO(client): chairman's name (brief §8). */}
            <figcaption
              {...motion.reveal}
              className="font-label text-label uppercase opacity-70"
            >
              {t("title")}
            </figcaption>
            <Button
              {...motion.reveal}
              href="/leadership"
              variant="inverse"
              icon="arrow-right"
              className="self-start"
            >
              {t("link")}
            </Button>
          </figure>
        </Grid>
      </Container>
    </Section>
  );
}
