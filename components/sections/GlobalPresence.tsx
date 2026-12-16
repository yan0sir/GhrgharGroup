import { getTranslations } from "next-intl/server";
import {
  Button,
  Container,
  Eyebrow,
  Grid,
  Heading,
  Section,
  Tag,
  Text,
} from "@/components/ui";
import { companyCountByCountry, countries } from "@/lib/content";
import { PresenceMap } from "./PresenceMap";
import { motion } from "@/lib/motion/attrs";

export async function GlobalPresence() {
  const t = await getTranslations("Home.presence");
  const counts = companyCountByCountry();

  return (
    <Section tone="paper">
      <Container>
        <Grid className="items-start gap-y-14">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <Eyebrow {...motion.reveal} className="mb-5">
              {t("eyebrow")}
            </Eyebrow>
            <Heading size="display-md">{t("heading")}</Heading>
            <Text {...motion.reveal} muted className="mt-6">
              {t("intro")}
            </Text>
            <ul {...motion.stagger} className="mt-10 border-b border-line">
              {countries.map((c) => (
                <li
                  key={c.slug}
                  className="flex items-baseline justify-between gap-4 border-t border-line py-4"
                >
                  <div>
                    <p className="flex items-center gap-2 font-display text-h3 uppercase">
                      {c.name}
                      {c.places.some((p) => p.hq) && (
                        <Tag active>{t("hq")}</Tag>
                      )}
                    </p>
                    <p className="mt-1 text-small opacity-70">
                      {c.places.map((p) => p.name).join(" · ")}
                    </p>
                  </div>
                  <p className="font-label text-label whitespace-nowrap uppercase opacity-70">
                    {t("companies", { count: counts[c.slug] ?? 0 })}
                  </p>
                </li>
              ))}
            </ul>
            <Button
              {...motion.reveal}
              href="/global-presence"
              variant="text"
              className="mt-8"
            >
              {t("link")}
            </Button>
          </div>
          <div
            {...motion.reveal}
            className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6 lg:ps-8"
          >
            <PresenceMap label={t("mapLabel")} />
          </div>
        </Grid>
      </Container>
    </Section>
  );
}
