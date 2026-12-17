"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

/**
 * Newsletter field. Not connected yet (provider is an open question; wired in
 * phase 9), so it doesn't send or store anything and says so.
 */
export function NewsletterForm({ compact = false }: { compact?: boolean }) {
  const t = useTranslations("Home.careers");
  const [done, setDone] = useState(false);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        setDone(true);
      }}
      className="w-full max-w-md"
    >
      <label
        htmlFor="newsletter-email"
        className={
          compact ? "sr-only" : "mb-3 block font-label text-label uppercase"
        }
      >
        {t("newsletter")}
      </label>
      <div className="flex gap-1.5">
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          placeholder={t("email")}
          className="min-w-0 flex-1 border border-paper/70 bg-ink/10 px-3 py-2 text-small text-paper backdrop-blur-sm transition-colors placeholder:text-paper/60 focus:border-paper focus:outline-none"
        />
        <button
          type="submit"
          className="bg-paper px-3 font-label text-label text-ink uppercase transition-colors hover:bg-powder active:scale-[0.97]"
        >
          {t("subscribe")}
        </button>
      </div>
      <p role="status" className="mt-3 min-h-[1.5em] text-small opacity-90">
        {done ? t("soon") : ""}
      </p>
    </form>
  );
}
