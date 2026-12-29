"use client";

import { useEffect, useState } from "react";

/**
 * The current time, updated on each minute boundary. It can't be part of the
 * prerendered HTML, so it is null on the first render (show a fixed-width
 * placeholder) and filled in after mount.
 */
export function useNow() {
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
