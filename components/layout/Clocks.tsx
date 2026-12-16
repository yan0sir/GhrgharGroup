"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import { clocks } from "@/lib/site";
import { cn } from "@/lib/cn";

const timeFormat = (timeZone: string) =>
  new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
    timeZone,
  });

const dateFormat = new Intl.DateTimeFormat("en-GB", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: clocks[0].timeZone,
});

/**
 * The current time, updated on each minute boundary. It can't be part of the
 * prerendered HTML, so it is null on the first render (show a fixed-width
 * placeholder) and filled in after mount.
 */
function useNow() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    const tick = () => setNow(new Date());
    tick();
    const timeout = setTimeout(
      () => {
        tick();
        interval = setInterval(tick, 60_000);
      },
      60_000 - (Date.now() % 60_000),
    );
    return () => {
      clearTimeout(timeout);
      if (interval) clearInterval(interval);
    };
  }, []);

  return now;
}

// Fixed 11px (smaller than other labels on desktop), like Varsity's topbar,
// so all five cities fit beside the centred logo.
const labelClasses =
  "font-label text-[0.6875rem] leading-[1.3] font-medium tracking-[0.07em] whitespace-nowrap uppercase tabular-nums";

/** Live times for the group's cities (Varsity-style topbar). */
export function Clocks({ className }: { className?: string }) {
  const t = useTranslations("Header");
  const now = useNow();

  return (
    <ul
      aria-label={t("clocksLabel")}
      className={cn("flex items-center gap-x-4", labelClasses, className)}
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
          <span className="opacity-60">{clock.city}</span>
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
