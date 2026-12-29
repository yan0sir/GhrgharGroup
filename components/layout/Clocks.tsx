"use client";

import { useTranslations } from "next-intl";
import { clocks } from "@/lib/site";
import { cn } from "@/lib/cn";
import { useNow } from "@/lib/use-now";

const timeFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
  });

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: clocks[0].timeZone,
});

// Fixed 11px (smaller than other labels on desktop), like Varsity's topbar,
// so all five cities fit beside the centred logo.
const labelClasses =
  "font-label text-[0.6875rem] leading-[1.35] whitespace-nowrap tabular-nums";

/** Live times for the group's cities (Varsity-style topbar). */
export function Clocks({ className }: { className?: string }) {
  const t = useTranslations("Header");
  const now = useNow();

  return (
    <ul
      aria-label={t("clocksLabel")}
      className={cn("flex items-center gap-x-3", labelClasses, className)}
    >
      {clocks.map((clock, i) => (
        <li
          key={clock.city}
          className={cn(
            "gap-x-1.5",
            i === 0 && "flex",
            i > 0 && i < 3 && "hidden lg:flex",
            i >= 3 && "hidden 2xl:flex",
          )}
        >
          <span className="opacity-55">{clock.city}</span>
          <span className="inline-block w-[5ch]">
            {now ? timeFormat(clock.timeZone).format(now) : "--:--"}
          </span>
        </li>
      ))}
    </ul>
  );
}

/** Today's date in Dubai (HQ) time. */
export function TodayDate({ className }: { className?: string }) {
  const now = useNow();
  return (
    <span className={cn("min-w-[11ch] text-end", labelClasses, className)}>
      {now ? (
        <time dateTime={now.toISOString().slice(0, 10)}>
          {dateFormat.format(now)}
        </time>
      ) : (
        <span aria-hidden>&nbsp;</span>
      )}
    </span>
  );
}
