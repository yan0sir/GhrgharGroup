import { getTranslations } from "next-intl/server";
import {
  Button,
  Container,
  Eyebrow,
  Grid,
  Heading,
  Section,
  Stat,
  Text,
} from "@/components/ui";
import { stats } from "@/lib/content";
import { motion } from "@/lib/motion/attrs";

export async function WhoWeAre() {
  const t = await getTranslations("Home.whoWeAre");

  return (
    <Section tone="paper">
      <Container>
        <Grid>
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Eyebrow {...motion.reveal} className="mb-5">
              {t("eyebrow")}
            </Eyebrow>
            <Heading size="display-md">{t("heading")}</Heading>
          </div>
          <div
            {...motion.reveal}
            className="col-span-4 flex flex-col items-start gap-6 md:col-span-6 lg:col-span-6 lg:col-start-7"
          >
            <Text size="lg">{t("body")}</Text>
            <Button href="/about" variant="text">
              {t("link")}
            </Button>
          </div>
        </Grid>
        <div
          {...motion.stagger}
          className="mt-20 grid grid-cols-2 gap-x-6 gap-y-12 lg:mt-28 lg:grid-cols-4"
        >
          {stats.map((s) => (
            <Stat
              key={s.label}
              value={s.value}
              label={s.label}
              caption={s.caption}
            />
          ))}
        </div>
      </Container>
    </Section>
  );
}
