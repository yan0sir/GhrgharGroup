import { getTranslations } from "next-intl/server";

// Phase 1 placeholder. Replaced by the real home page in phase 5.
export default async function HomePage() {
  const t = await getTranslations("Home");

  return (
    <main className="flex flex-1 flex-col justify-end gap-6 px-5 py-16 md:px-10">
      <p className="text-xs font-medium tracking-[0.08em] uppercase">
        {t("eyebrow")}
      </p>
      <h1 className="max-w-5xl text-5xl leading-[0.95] font-medium tracking-tight uppercase md:text-8xl">
        {t("headline")}
      </h1>
      <p className="text-sm opacity-60">{t("status")}</p>
    </main>
  );
}
