"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";

/**
 * Newsletter field. Not connected yet (provider is an open question; wired in
 * phase 9), so it doesn't send or store anything and says so.
 */
export function NewsletterForm() {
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
        className="mb-3 block font-label text-label uppercase"
      >
        {t("newsletter")}
      </label>
      <div className="flex border border-paper/60 bg-ink/20 backdrop-blur-sm focus-within:border-paper">
        <input
          id="newsletter-email"
          type="email"
          required
          autoComplete="email"
          placeholder={t("email")}
          className="min-w-0 flex-1 bg-transparent px-4 py-3 text-small text-paper placeholder:text-paper/60 focus:outline-none"
        />
        <button
          type="submit"
          className="bg-paper px-5 font-label text-label text-ink uppercase transition-colors hover:bg-sand"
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
