import type { ComponentPropsWithoutRef } from "react";
import { cn } from "@/lib/cn";

/** Small filled uppercase chip for industry, country or article type. */
export function Tag({
  className,
  active = false,
  ...props
}: ComponentPropsWithoutRef<"span"> & { active?: boolean }) {
  return (
    <span
      className={cn(
        "inline-flex items-center px-2 py-1 font-label text-[0.6875rem] leading-none tracking-[0.06em] uppercase",
        active ? "bg-navy text-paper" : "bg-mist text-ink",
        className,
      )}
      {...props}
    />
  );
}
