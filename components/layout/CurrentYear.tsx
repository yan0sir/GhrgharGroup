"use client";

import { useSyncExternalStore } from "react";
import { BUILD_YEAR } from "@/lib/site";

const subscribe = () => () => {};

/**
 * The current year can't be prerendered: the server renders BUILD_YEAR and
 * the browser swaps in the real year after hydration.
 */
export function CurrentYear() {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => BUILD_YEAR,
  );
  return <>{year}</>;
}
