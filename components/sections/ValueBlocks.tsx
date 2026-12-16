import { getTranslations } from "next-intl/server";
import {
  Container,
  Eyebrow,
  Grid,
  Heading,
  Text,
  type Tone,
  toneClasses,
} from "@/components/ui";
import { values } from "@/lib/content";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion/attrs";

// Varsity's stacked pillar blocks, in the brand palette.
const tones: Tone[] = ["ink", "sand", "navy", "cream", "sand", "ink"];

export async function ValueBlocks() {
  const t = await getTranslations("Home.values");
  const total = String(values.length).padStart(2, "0");

  return (
    <section aria-label={t("eyebrow")}>
      {values.map((value, i) => (
        <div
          key={value.key}
          className={cn(
            toneClasses[tones[i % tones.length]],
            "flex min-h-[18rem] md:min-h-[22rem] lg:min-h-[26rem]",
          )}
        >
          <Container className="flex flex-col justify-between gap-12 py-8 md:py-10">
            <Eyebrow
              {...motion.reveal}
              className="flex justify-between opacity-70"
            >
              <span>{t("eyebrow")}</span>
              <span className="tabular-nums">
                {String(i + 1).padStart(2, "0")} / {total}
              </span>
            </Eyebrow>
            <Grid className="items-end">
              <Heading
                as="h3"
                size="display-xl"
                className="col-span-4 md:col-span-8 lg:col-span-7"
              >
                {value.title}
              </Heading>
              <Text
                {...motion.reveal}
                size="lg"
                className="col-span-4 md:col-span-6 lg:col-span-4 lg:col-start-9"
              >
                {value.statement}
              </Text>
            </Grid>
          </Container>
        </div>
      ))}
    </section>
  );
}
