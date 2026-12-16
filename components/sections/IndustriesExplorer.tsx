"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { type ReactNode, useRef } from "react";
import { ListRow, Tag } from "@/components/ui";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";

export type ExplorerCompany = {
  slug: string;
  name: string;
  summary: string;
  industry: string;
  industryName: string;
  country: string | null;
  countryShort?: string;
  city?: string;
};

type ExplorerData = {
  industries: { slug: string; name: string }[];
  countries: { slug: string; short: string }[];
  companies: ExplorerCompany[];
};

type View = "industries" | "companies";
type Filters = { view: View; industry: string | null; country: string | null };

const DEFAULT_FILTERS: Filters = {
  view: "industries",
  industry: null,
  country: null,
};

function parseFilters(params: URLSearchParams, data: ExplorerData): Filters {
  const industry = params.get("industry");
  const country = params.get("country");
  return {
    view: params.get("view") === "companies" ? "companies" : "industries",
    industry: data.industries.some((i) => i.slug === industry)
      ? industry
      : null,
    country: data.countries.some((c) => c.slug === country) ? country : null,
  };
}

/**
 * Filterable list of companies. The filters live in the URL
 * (?view=companies&industry=real-estate&country=libya) so views can be shared;
 * history.replaceState keeps useSearchParams in sync without a navigation.
 */
export function IndustriesExplorer(data: ExplorerData) {
  const params = useSearchParams();
  const filters = parseFilters(new URLSearchParams(params.toString()), data);

  const update = (next: Partial<Filters>) => {
    const merged = { ...filters, ...next };
    const sp = new URLSearchParams();
    if (merged.view === "companies") sp.set("view", "companies");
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
  return <ExplorerView data={data} filters={DEFAULT_FILTERS} />;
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
  const statusRef = useRef<HTMLParagraphElement>(null);
  const set = (next: Partial<Filters>) => onChange?.(next);
  // The clear buttons disappear once used, so keep keyboard focus on the result count.
  const clear = () => {
    set({ industry: null, country: null });
    statusRef.current?.focus();
  };

  const matches = data.companies.filter(
    (c) =>
      (!filters.industry || c.industry === filters.industry) &&
      (!filters.country || c.country === filters.country),
  );
  const hasFilters = Boolean(filters.industry || filters.country);

  const row = (c: ExplorerCompany, showIndustry: boolean) => (
    <ListRow
      key={c.slug}
      href={`/companies/${c.slug}`}
      title={c.name}
      label={showIndustry ? c.industryName : c.city}
      description={c.summary}
      meta={c.countryShort ? <Tag>{c.countryShort}</Tag> : undefined}
    />
  );

  return (
    <div>
      <div className="flex flex-col gap-8 border-y border-line py-8">
        <div
          role="group"
          aria-label={t("view.label")}
          className="inline-flex self-start rounded-xs border border-line p-1"
        >
          {(["industries", "companies"] as const).map((view) => (
            <button
              key={view}
              type="button"
              aria-pressed={filters.view === view}
              onClick={() => set({ view })}
              className={cn(
                "rounded-xs px-4 py-2.5 font-label text-label uppercase transition-[color,background-color,transform] duration-200 active:scale-95",
                filters.view === view ? "bg-ink text-paper" : "hover:bg-cream",
              )}
            >
              {t(`view.${view}`)}
            </button>
          ))}
        </div>

        <div
          role="search"
          aria-label={t("filters.label")}
          className="grid gap-6 lg:grid-cols-12"
        >
          <ChipGroup
            legend={t("filters.industry")}
            className="lg:col-span-8"
            allLabel={t("filters.all")}
            options={data.industries.map((i) => ({
              value: i.slug,
              label: i.name,
            }))}
            value={filters.industry}
            onSelect={(industry) => set({ industry })}
          />
          <ChipGroup
            legend={t("filters.country")}
            className="lg:col-span-4"
            allLabel={t("filters.all")}
            options={data.countries.map((c) => ({
              value: c.slug,
              label: c.short,
            }))}
            value={filters.country}
            onSelect={(country) => set({ country })}
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4">
          <p
            ref={statusRef}
            role="status"
            tabIndex={-1}
            className="font-label text-label uppercase outline-none"
          >
            {t("results", { count: matches.length })}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={clear}
              className="link-underline font-label text-label uppercase"
            >
              {t("filters.clear")}
            </button>
          )}
        </div>
      </div>

      {matches.length === 0 ? (
        <div className="flex flex-col items-start gap-4 py-16">
          <p className="text-body-lg">{t("empty")}</p>
          <button
            type="button"
            onClick={clear}
            className="rounded-xs bg-ink px-5 py-3 font-label text-label text-paper uppercase"
          >
            {t("filters.clear")}
          </button>
        </div>
      ) : filters.view === "companies" ? (
        <ul className="mt-4 border-b border-line">
          {[...matches]
            .sort((a, b) => a.name.localeCompare(b.name))
            .map((c) => row(c, true))}
        </ul>
      ) : (
        data.industries
          .map((industry) => ({
            industry,
            list: matches.filter((c) => c.industry === industry.slug),
          }))
          .filter((g) => g.list.length > 0)
          .map(({ industry, list }) => (
            <section
              key={industry.slug}
              aria-labelledby={`group-${industry.slug}`}
              className="mt-14 first:mt-10"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-3 pb-4">
                <h2
                  id={`group-${industry.slug}`}
                  className="font-display text-h3 uppercase"
                >
                  {industry.name}
                </h2>
                <Link
                  href={`/industries/${industry.slug}`}
                  className="link-underline font-label text-label uppercase"
                >
                  {t("viewIndustry")}
                  <span className="sr-only">: {industry.name}</span>
                </Link>
              </div>
              <ul className="border-b border-line">
                {list.map((c) => row(c, false))}
              </ul>
            </section>
          ))
      )}
    </div>
  );
}

function ChipGroup({
  legend,
  options,
  value,
  onSelect,
  allLabel,
  className,
}: {
  legend: string;
  options: { value: string; label: string }[];
  value: string | null;
  onSelect: (value: string | null) => void;
  allLabel: string;
  className?: string;
}) {
  const chip = (
    key: string,
    label: ReactNode,
    pressed: boolean,
    next: string | null,
  ) => (
    <button
      key={key}
      type="button"
      aria-pressed={pressed}
      onClick={() => onSelect(next)}
      className={cn(
        "rounded-xs border px-3 py-2 font-label text-label uppercase transition-[color,background-color,border-color,transform] duration-200 active:scale-95",
        pressed
          ? "border-navy bg-navy text-paper"
          : "border-line hover:border-navy",
      )}
    >
      {label}
    </button>
  );
  return (
    <fieldset className={className}>
      <legend className="mb-3 font-label text-label uppercase opacity-60">
        {legend}
      </legend>
      <div className="flex flex-wrap gap-2">
        {chip("all", allLabel, value === null, null)}
        {options.map((o) => chip(o.value, o.label, value === o.value, o.value))}
      </div>
    </fieldset>
  );
}
