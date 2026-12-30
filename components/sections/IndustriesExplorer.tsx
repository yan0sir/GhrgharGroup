"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { Flip } from "gsap/Flip";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useRef } from "react";
import type { ImageRef } from "@/lib/content";
import { cn } from "@/lib/cn";
import { CompanyPhotoCard } from "./CompanyPhotoCard";

gsap.registerPlugin(useGSAP, Flip, ScrollTrigger);

export type ExplorerCompany = {
  slug: string;
  name: string;
  industry: string;
  country: string | null;
  meta: string;
  image: ImageRef;
};

type ExplorerData = {
  industries: { slug: string; name: string }[];
  countries: { slug: string; short: string }[];
  companies: ExplorerCompany[];
};

type Filters = { industry: string | null; country: string | null };

const NO_FILTERS: Filters = { industry: null, country: null };

function parseFilters(params: URLSearchParams, data: ExplorerData): Filters {
  const industry = params.get("industry");
  const country = params.get("country");
  return {
    industry: data.industries.some((i) => i.slug === industry)
      ? industry
      : null,
    country: data.countries.some((c) => c.slug === country) ? country : null,
  };
}

/**
 * Every company as a photo card, filtered by industry and country. The
 * filters live in the URL (?industry=real-estate&country=libya) so a view can
 * be shared; history.replaceState keeps useSearchParams in sync without a
 * navigation.
 */
export function IndustriesExplorer(data: ExplorerData) {
  const params = useSearchParams();
  const filters = parseFilters(new URLSearchParams(params.toString()), data);

  const update = (next: Partial<Filters>) => {
    const merged = { ...filters, ...next };
    const sp = new URLSearchParams();
    if (merged.industry) sp.set("industry", merged.industry);
    if (merged.country) sp.set("country", merged.country);
    const qs = sp.toString();
    window.history.replaceState(
      null,
      "",
      `${window.location.pathname}${qs ? `?${qs}` : ""}`,
    );
  };

  return <ExplorerView data={data} filters={filters} onChange={update} />;
}

/** Server-rendered fallback (and pre-hydration HTML): everything, unfiltered. */
export function IndustriesExplorerFallback(data: ExplorerData) {
  return <ExplorerView data={data} filters={NO_FILTERS} />;
}

function ExplorerView({
  data,
  filters,
  onChange,
}: {
  data: ExplorerData;
  filters: Filters;
  onChange?: (next: Partial<Filters>) => void;
}) {
  const t = useTranslations("Industries");
  const list = useRef<HTMLUListElement>(null);
  const status = useRef<HTMLParagraphElement>(null);
  const before = useRef<Flip.FlipState | null>(null);

  const set = (next: Partial<Filters>) => {
    if (
      list.current &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      Flip.killFlipsOf(list.current.children, true);
      before.current = Flip.getState(list.current.children);
    }
    onChange?.(next);
  };
  // The clear button goes once used, so keep keyboard focus on the count.
  const clear = () => {
    set(NO_FILTERS);
    status.current?.focus();
  };

  const shown = (c: ExplorerCompany) =>
    (!filters.industry || c.industry === filters.industry) &&
    (!filters.country || c.country === filters.country);
  const count = data.companies.filter(shown).length;

  // Cards glide to their new places; new ones fade in, others fade out.
  useGSAP(
    () => {
      const state = before.current;
      before.current = null;
      if (!state) return;
      Flip.from(state, {
        duration: 0.8,
        ease: "power3.inOut",
        absoluteOnLeave: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { opacity: 0, scale: 0.96 },
            {
              opacity: 1,
              scale: 1,
              duration: 0.6,
              delay: 0.25,
              ease: "power2.out",
              clearProps: "opacity,transform",
            },
          ),
        onLeave: (els) =>
          gsap.to(els, { opacity: 0, duration: 0.3, ease: "power1.out" }),
        onComplete: () => ScrollTrigger.refresh(),
      });
    },
    { dependencies: [filters.industry, filters.country], scope: list },
  );

  return (
    <div>
      <div
        role="search"
        aria-label={t("filters.label")}
        className="flex flex-col gap-5 border-y border-line py-6"
      >
        <Choices
          legend={t("filters.industry")}
          allLabel={t("filters.all")}
          options={data.industries.map((i) => ({
            value: i.slug,
            label: i.name,
          }))}
          value={filters.industry}
          onSelect={(industry) => set({ industry })}
        />
        <Choices
          legend={t("filters.country")}
          allLabel={t("filters.all")}
          options={data.countries.map((c) => ({
            value: c.slug,
            label: c.short,
          }))}
          value={filters.country}
          onSelect={(country) => set({ country })}
        />
      </div>

      <div className="flex min-h-16 flex-wrap items-center justify-between gap-4 py-4">
        <p
          ref={status}
          role="status"
          tabIndex={-1}
          className="text-small outline-none"
        >
          {count === 0 ? t("empty") : t("results", { count })}
        </p>
        {(filters.industry || filters.country) && (
          <button
            type="button"
            onClick={clear}
            className="link-underline text-small"
          >
            {t("filters.clear")}
          </button>
        )}
      </div>

      <ul
        ref={list}
        className="relative grid gap-x-5 gap-y-8 sm:grid-cols-2 lg:grid-cols-3"
      >
        {data.companies.map((c) => (
          <li
            key={c.slug}
            data-flip-id={c.slug}
            className={cn(!shown(c) && "hidden")}
          >
            <CompanyPhotoCard
              slug={c.slug}
              name={c.name}
              meta={c.meta}
              image={c.image}
            />
          </li>
        ))}
      </ul>
    </div>
  );
}

function Choices({
  legend,
  options,
  value,
  onSelect,
  allLabel,
}: {
  legend: string;
  options: { value: string; label: string }[];
  value: string | null;
  onSelect: (value: string | null) => void;
  allLabel: string;
}) {
  return (
    <fieldset className="grid gap-x-8 gap-y-2 md:grid-cols-[6rem_1fr]">
      <legend className="float-start pt-1.5 text-small opacity-75 md:w-24">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-x-6 gap-y-1 md:col-start-2">
        {[{ value: null, label: allLabel }, ...options].map((o) => {
          const on = value === o.value;
          return (
            <button
              key={o.value ?? "all"}
              type="button"
              aria-pressed={on}
              onClick={() => !on && onSelect(o.value)}
              className={cn(
                "group/choice relative py-1.5 transition-opacity duration-300",
                on ? "opacity-100" : "opacity-75 hover:opacity-100",
              )}
            >
              {o.label}
              <span
                aria-hidden
                className={cn(
                  "absolute inset-x-0 bottom-0.5 h-0.5 origin-left bg-gold transition-transform duration-500 ease-out-expo rtl:origin-right",
                  on
                    ? "scale-x-100"
                    : "scale-x-0 group-hover/choice:scale-x-100",
                )}
              />
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}
