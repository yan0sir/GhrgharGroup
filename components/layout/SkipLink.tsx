import { getTranslations } from "next-intl/server";

/** First focusable element: jumps keyboard users past the header. */
export async function SkipLink() {
  const t = await getTranslations("Header");
  return (
    <a
      href="#main"
      className="fixed start-4 top-4 z-50 -translate-y-24 rounded-xs bg-forest px-4 py-3 font-label text-label text-paper uppercase transition-transform focus:translate-y-0"
    >
      {t("skipToContent")}
    </a>
  );
}
