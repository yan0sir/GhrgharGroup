import { getTranslations } from "next-intl/server";
import { Container, Eyebrow, Heading, Text } from "@/components/ui";

// Placeholder. Replaced by the real home page in phase 5.
export default async function HomePage() {
  const t = await getTranslations("Home");

  return (
    <div className="flex flex-1 flex-col">
      <Container className="flex min-h-[70vh] flex-1 flex-col justify-end gap-16 py-16">
        <div className="flex flex-col gap-6">
          <Eyebrow>{t("eyebrow")}</Eyebrow>
          <Heading as="h1" size="display-xl" className="max-w-6xl">
            {t("headline")}
          </Heading>
          <Text size="sm" muted>
            {t("status")}
          </Text>
        </div>
      </Container>
    </div>
  );
}
