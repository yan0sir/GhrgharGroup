"use client";

import { useState } from "react";
import { cn } from "@/lib/cn";
import { motion } from "@/lib/motion/attrs";
import { Globe, type GlobeCountry } from "./Globe";
import { LocalTime } from "./LocalTime";

type Item = GlobeCountry & { name: string; timeZone: string };

/**
 * Opening of the global presence page: the spinning globe, and the group's
 * countries with their local time. Pointing at one turns the globe to it;
 * a click keeps it there.
 */
export function GlobeHero({
  title,
  intro,
  globeLabel,
  listLabel,
  countries,
}: {
  title: string;
  intro: string;
  globeLabel: string;
  listLabel: string;
  countries: Item[];
}) {
  const [picked, setPicked] = useState<string | null>(null);
  const [pointed, setPointed] = useState<string | null>(null);
  const active = pointed ?? picked;

  return (
    <section
      {...motion.hero}
      className="relative isolate grid grid-cols-[minmax(0,1fr)] overflow-hidden bg-midnight text-paper lg:min-h-[calc(100svh-var(--header-h))] lg:grid-cols-[5fr_7fr]"
    >
      <div className="relative z-10 flex flex-col justify-between gap-10 px-(--gutter) pt-12 lg:pt-[clamp(2rem,7svh,5rem)] lg:pb-10">
        <div>
          <h1
            {...motion.lines}
            className="font-display text-[clamp(2.75rem,1.7rem+3.6vw,5.25rem)] leading-[0.95] uppercase"
          >
            {title}
          </h1>
          <p
            {...motion.reveal}
            className="mt-7 max-w-[36ch] text-body-lg text-pretty"
          >
            {intro}
          </p>
        </div>
        <ul
          {...motion.reveal}
          aria-label={listLabel}
          className="max-lg:hidden"
          onPointerLeave={() => setPointed(null)}
        >
          {countries.map((c) => (
            <CountryButton
              key={c.slug}
              country={c}
              on={active === c.slug}
              pressed={picked === c.slug}
              onPoint={setPointed}
              onPick={() => setPicked(picked === c.slug ? null : c.slug)}
            />
          ))}
        </ul>
      </div>

      <div className="max-lg:-my-4 lg:relative">
        {/* Out of the flow, so the globe never makes the section taller. */}
        <div className="flex items-center justify-center lg:absolute lg:inset-0">
          <Globe
            countries={countries}
            active={active}
            label={globeLabel}
            className="globe-in aspect-square w-[min(112vw,40rem)] max-w-none shrink-0 cursor-grab touch-pan-y active:cursor-grabbing lg:w-[min(60vw,106svh)]"
          />
        </div>
      </div>

      <ul
        aria-label={listLabel}
        className="relative z-10 px-(--gutter) pb-10 lg:hidden"
      >
        {countries.map((c) => (
          <CountryButton
            key={c.slug}
            country={c}
            on={active === c.slug}
            pressed={picked === c.slug}
            onPick={() => setPicked(picked === c.slug ? null : c.slug)}
          />
        ))}
      </ul>
    </section>
  );
}

function CountryButton({
  country,
  on,
  pressed,
  onPoint,
  onPick,
}: {
  country: Item;
  on: boolean;
  pressed: boolean;
  onPoint?: (slug: string | null) => void;
  onPick: () => void;
}) {
  return (
    <li>
      <button
        type="button"
        aria-pressed={pressed}
        onPointerEnter={(e) =>
          e.pointerType === "mouse" && onPoint?.(country.slug)
        }
        onFocus={() => onPoint?.(country.slug)}
        onBlur={() => onPoint?.(null)}
        onClick={onPick}
        className="relative flex w-full items-baseline justify-between gap-6 border-t border-paper/20 py-3.5 text-start focus-visible:-outline-offset-2"
      >
        <span
          aria-hidden
          className={cn(
            "absolute inset-x-0 -top-px h-px origin-left bg-gold transition-transform duration-700 ease-out-expo rtl:origin-right",
            on ? "scale-x-100" : "scale-x-0",
          )}
        />
        <span
          className={cn(
            "font-display text-[1.5rem] leading-tight transition-[translate,color] duration-700 ease-out-expo",
            on && "translate-x-3 text-gold rtl:-translate-x-3",
          )}
        >
          {country.name}
        </span>
        <LocalTime timeZone={country.timeZone} />
      </button>
    </li>
  );
}
