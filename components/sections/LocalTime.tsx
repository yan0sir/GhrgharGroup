"use client";

import { useNow } from "@/lib/use-now";

/** The time in a city right now, updated every minute. */
export function LocalTime({ timeZone }: { timeZone: string }) {
  const now = useNow();
  return (
    <span className="tabular-nums">
      {now
        ? new Intl.DateTimeFormat("en-US", {
            hour: "numeric",
            minute: "2-digit",
            timeZone,
          }).format(now)
        : "\u00a0"}
    </span>
  );
}
